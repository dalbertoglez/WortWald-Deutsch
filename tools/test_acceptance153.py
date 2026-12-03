# Audit using Chromium DOM and isolated in-memory storage, not real HTTP/PWA installation.
# Usage: python tools/test_engine152.py . [long] (with Python Playwright and /usr/bin/chromium).
import json,re,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(sys.argv[1]);
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']); page=b.new_page(); page.on('pageerror',lambda e: print('PAGE ERROR',e,file=sys.stderr));
 html=(root/'index.html').read_text(); html=re.sub(r'<script defer src="[^"]+"></script>','',html)
 page.set_content(html,wait_until='domcontentloaded');page.evaluate('''() => {let m=new Map();Object.defineProperty(window,'localStorage',{value:{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i]??null,get length(){return m.size}}});}''');
 for name in ['profiles.js','session.js','auth.js','cloud.js','pwa.js','wortwald-data.js','lexicon-examples.js']:
  page.add_script_tag(path=str(root/name))
 s=(root/'wortwald-engine.js').read_text(); marker='/* WW92: Firebase identity is bound to a separate local learning profile. */'; assert s.count(marker)==1
 s=s.replace(marker,'''window.__audit151={bank:WW54_GRAM,notes:[...ww137NotesById.values()],chapters:chapters.map(c=>({id:c.id,ids:ww137Ids(c)})),valid:ww137ValidRow,family:ww139Family,select:(cid,id,n,seed,used)=>ww137Select(chapterById(cid),id,n,seed,used),eligible:(cid,id)=>ww137Rows(chapterById(cid),id),question:(cid,id,row,mode)=>ww137Question(chapterById(cid),id,row,2,'audit',mode),scope:ww140Scope,plan:(cid,sub)=>ww37Plan(chapterById(cid),sub),prep:(cid,sub,p)=>ww47Prepare(chapterById(cid),sub,p),progress:()=>progress,chapter:chapterById,full:ww37Full,protected:ww144Protected,refs:ww126Refs,sizes:ww37PlanSizes,oldSizes:ww152Sizes151,reduce:ww152Reduce,coverage:ww152Coverage,partition:ww152Parts,ids:ww137Ids,editorial:WW152_EDITORIAL,editorial153:WW153_EDITORIAL,grade:(q,v)=>ww11Equivalent(q,v,q.answer),examGrade:ww59Grade,examGrammar:ww142Grammar,examScope:ww142Scope,examEligible:ww63ExamRow,booklet:ww142Booklet,release:WW_APP_RELEASE};\n'''+marker)
 page.add_script_tag(content=s); page.wait_for_function('!!window.__audit151',timeout=20000)
 out=page.evaluate(Path(__file__).with_name('test_acceptance153.js').read_text());(root/'PRUEBAS_ACEPTACION_153.json').write_text(json.dumps(out,ensure_ascii=False,indent=2));print(json.dumps({k:v for k,v in out.items() if k not in ('chapterResults','errors')},ensure_ascii=False));print('errors',out['errors'][:30],len(out['errors']));b.close();sys.exit(bool(out['errors']))
