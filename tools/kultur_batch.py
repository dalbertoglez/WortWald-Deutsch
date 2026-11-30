#!/usr/bin/env python3
"""Prepare local cultural images in parallel, including many crops from one sheet.
Never writes to the PWA. Requires Python 3 and Pillow. JSON input:
{"images":[{"id":"A1-20","file":"sheet.png","crop":[0,0,400,300],
 "type":"recreacion_generada","de":"...","es":"...","origin":"..."}]}
For documentary images, also provide author, license, licenseUrl and url.
Output is a staging directory; visual approval and attribution checks remain mandatory.
"""
import argparse, concurrent.futures, hashlib, json, re, time
from pathlib import Path
from PIL import Image, ImageOps, ImageDraw

def digest(p): return hashlib.sha256(p.read_bytes()).hexdigest()

def prepare(row, root, output):
    cid=row['id']; typ=row['type']; f=(root/row['file']).resolve()
    if not f.is_relative_to(root) or not f.is_file() or f.stat().st_size>35*1024**2: raise ValueError('Archivo local inválido')
    if typ not in ('recreacion_generada','recorte_reutilizado','esquema_didactico','foto_documental'): raise ValueError('Tipo inválido')
    if not all(isinstance(row.get(k),str) and row[k].strip() for k in ('de','es','origin')): raise ValueError('Faltan descripción y procedencia')
    if typ=='foto_documental' and not all(row.get(k) for k in ('author','license','licenseUrl','url')): raise ValueError('Faltan créditos documentales')
    with Image.open(f) as raw:
        im=ImageOps.exif_transpose(raw).convert('RGB')
        if 'crop' in row:
            x,y,x2,y2=row['crop'];
            if not all(isinstance(v,int) for v in (x,y,x2,y2)) or not (0<=x<x2<=im.width and 0<=y<y2<=im.height): raise ValueError('Recorte fuera de la imagen')
            im=im.crop((x,y,x2,y2))
        if min(im.size)<120: raise ValueError('Resolución insuficiente')
        im.thumbnail((1000,1000),Image.Resampling.LANCZOS)
        target=output/f'kultur-{cid}.webp'; im.save(target,'WEBP',quality=84 if typ=='esquema_didactico' else 82,method=4)
        return {**row,'src':target.name,'width':im.width,'height':im.height,'inputSha256':digest(f),'sha256':digest(target),'bytes':target.stat().st_size,'approved':False,'status':'pendiente de comprobación visual'}

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--manifest',type=Path,required=True);p.add_argument('--input',type=Path,required=True);p.add_argument('--output',type=Path,required=True);p.add_argument('--workers',type=int,default=4);a=p.parse_args()
    root=a.input.resolve();out=a.output.resolve();out.mkdir(parents=True,exist_ok=True)
    if out==root or any(out.iterdir()):p.error('Se requiere una carpeta de salida nueva y vacía')
    rows=json.loads(a.manifest.read_text(encoding='utf-8'))['images'];ids=[r.get('id') for r in rows]
    if len(set(ids))!=len(ids) or any(not isinstance(i,str) or not re.fullmatch(r'(?:A1|A2|B1|B2|C1|C2)-\d{2}',i) for i in ids):p.error('IDs duplicados o incorrectos')
    start=time.monotonic();result=[];fail=[]
    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1,min(8,a.workers))) as ex:
        pending={ex.submit(prepare,r,root,out):r['id'] for r in rows}
        for f in concurrent.futures.as_completed(pending):
            try:result.append(f.result())
            except Exception as e:fail.append({'id':pending[f],'error':str(e)})
    result.sort(key=lambda r:r['id']);fail.sort(key=lambda r:r['id']);seen={}
    for r in result:
        if r['sha256'] in seen:r['duplicateOf']=seen[r['sha256']]
        else:seen[r['sha256']]=r['id']
    if result:
        w,h=250,190;cols=4;sheet=Image.new('RGB',(w*cols,h*((len(result)+cols-1)//cols)),'white');d=ImageDraw.Draw(sheet)
        for i,r in enumerate(result):
            with Image.open(out/r['src']) as im:
                im.thumbnail((w-10,h-25));x=(i%cols)*w;y=(i//cols)*h;sheet.paste(im,(x+(w-im.width)//2,y+3));d.text((x+7,y+h-20),r['id']+' '+r['type'][:12],fill='black')
        sheet.save(out/'revision.jpg',quality=88)
    elapsed=round(time.monotonic()-start,3);(out/'revision.json').write_text(json.dumps({'images':result,'errors':fail,'seconds':elapsed},ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(f'{len(result)} preparados, {len(fail)} errores, {elapsed} s. No se ha modificado el PWA.');return 0 if result and not fail else 1
if __name__=='__main__':raise SystemExit(main())
