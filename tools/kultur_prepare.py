#!/usr/bin/env python3
"""Prepare a reviewed batch of culture images; never modifies the deployed PWA.
Requires Python 3 and Pillow. Local input is the default. --download only for
verified Commons candidates; each output still requires visual approval.
"""
import argparse, hashlib, io, json, re, time
from pathlib import Path
from urllib.parse import urlparse, unquote, quote
from urllib.request import Request, urlopen
from PIL import Image, ImageOps, ImageDraw

MAX_BYTES = 35 * 1024 * 1024

def digest(data): return hashlib.sha256(data).hexdigest()

def fetch_commons(record):
    source = urlparse(record['url'])
    if source.scheme != 'https' or source.hostname != 'commons.wikimedia.org' or not source.path.startswith('/wiki/File:'):
        raise ValueError('Se requiere una página File: de Wikimedia Commons')
    name = unquote(source.path[len('/wiki/File:'):])
    # Request a thumbnail using the official Commons redirect endpoint.
    url = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + quote(name, safe='') + '?width=960'
    req = Request(url, headers={'User-Agent':'WortWald-KulturPrepare/1.0 (educational image batch; local operator)', 'Accept':'image/*'})
    with urlopen(req, timeout=30) as response:
        final = urlparse(response.geturl())
        if final.scheme != 'https' or final.hostname not in ('upload.wikimedia.org','thumb.wikimedia.org','commons.wikimedia.org'):
            raise ValueError('Redirección inesperada')
        data = response.read(MAX_BYTES+1)
    if len(data)>MAX_BYTES: raise ValueError('Imagen demasiado grande')
    return data

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--manifest',type=Path,required=True,help='JSON KULTUR_118.json (documentaryLinks)')
    p.add_argument('--input',type=Path,required=True,help='Directorio de archivos locales ID.jpg, ID.png o ID.webp')
    p.add_argument('--output',type=Path,required=True,help='Directorio de preparación nuevo, fuera del PWA')
    p.add_argument('--download',action='store_true',help='Descarga solo fuentes documentales registradas que no estén en el directorio de entrada')
    args=p.parse_args();records=json.loads(args.manifest.read_text(encoding='utf-8'))['documentaryLinks'];args.input.mkdir(parents=True,exist_ok=True);args.output.mkdir(parents=True,exist_ok=True)
    if any(args.output.iterdir()):p.error('El directorio de salida debe estar vacío')
    rows=[];fail=[]
    for cid,m in sorted(records.items()):
        try:
            if not re.fullmatch(r'(?:A1|A2|B1|B2|C1|C2)-\d{2}',cid) or not all(m.get(x) for x in ('author','license','licenseUrl','url','de','es','verified')):raise ValueError('Metadatos incompletos')
            candidates=[x for x in args.input.glob(cid+'.*') if x.is_file() and x.suffix.lower() in ('.jpg','.jpeg','.png','.webp')]
            if len(candidates)>1:raise ValueError('Más de un archivo para el mismo ID')
            if candidates:
                if candidates[0].stat().st_size>MAX_BYTES:raise ValueError('Imagen demasiado grande')
                raw=candidates[0].read_bytes();origin=str(candidates[0])
            elif args.download:
                raw=fetch_commons(m);origin='Wikimedia Commons';time.sleep(1)
            else:raise ValueError('No se encuentra imagen local')
            with Image.open(io.BytesIO(raw)) as im:
                im=ImageOps.exif_transpose(im).convert('RGB');im.thumbnail((960,960),Image.Resampling.LANCZOS)
                if min(im.size)<200:raise ValueError('Resolución insuficiente')
                target=args.output/f'kultur-{cid}.webp';im.save(target,'WEBP',quality=84,method=6)
            data=target.read_bytes();rows.append({'id':cid,**m,'src':target.name,'input':origin,'inputSha256':digest(raw),'sha256':digest(data),'width':im.width,'height':im.height,'modifications':'Redimensionado sin recorte y convertido a WebP; licencia original conservada.','approved':False,'status':'pendiente de revisión visual y de correspondencia'})
        except Exception as e:fail.append({'id':cid,'error':str(e)})
    (args.output/'revision.json').write_text(json.dumps({'images':rows,'errors':fail},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    if rows:
        w=300;h=235;canvas=Image.new('RGB',(3*w,((len(rows)+2)//3)*h),'white');draw=ImageDraw.Draw(canvas)
        for i,r in enumerate(rows):
            with Image.open(args.output/r['src']) as im:
                im.thumbnail((w-12,h-32));x=i%3*w;y=i//3*h;canvas.paste(im,(x+(w-im.width)//2,y+5));draw.text((x+8,y+h-22),r['id']+' - '+r['license'],fill='black')
        canvas.save(args.output/'revision.jpg',quality=88)
    print(f'{len(rows)} preparados para revisión; {len(fail)} pendientes o con error. No se ha modificado el PWA.')
    return 0 if rows else 1
if __name__=='__main__':raise SystemExit(main())
