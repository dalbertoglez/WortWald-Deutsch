# DOM + actual final curriculum, isolated Chromium storage, no remote Firebase.
import json,re,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(sys.argv[1]).resolve();errs=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage']); page=b.new_page(); page.on('pageerror',lambda e: errs.append(str(e)))
 html=re.sub(r'<script defer src="[^"]+"></script>','',(root/'index.html').read_text());page.set_content(html,wait_until='domcontentloaded');page.evaluate('''() => {let m=new Map();Object.defineProperty(window,'localStorage',{value:{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i]??null,get length(){return m.size}}});}''')
 for name in ['profiles.js','session.js','auth.js','cloud.js','pwa.js','wortwald-data.js','lexicon-examples.js']:page.add_script_tag(path=str(root/name))
 s=(root/'wortwald-engine.js').read_text();marker='/* WW92: Firebase identity is bound to a separate local learning profile. */';assert s.count(marker)==1
 s=s.replace(marker,'''window.__audit156={read:ww95CloudRead,save:save,scopeExam:ww142Scope,rowsFor:ww137Rows,select:ww137Select,clock:ww52ClockTick,format:ww155FormatTime,normalize:normalizeProgress,combo:ww155CurrentCombo,award:ww48Award,check:ww155Check,replace:ww155Replace,part:ww155PreparePart,known:ww155Known,plan:ww37Plan,prep:ww47Prepare,scope:ww140Scope,rows:WW97_ROWS,progress:()=>progress, state:()=>state, active:(a)=>{progress.active=a;state.view=a?"lesson":"route";ww52ClockTick();},simulateMs:(ms)=>{ww52ClockAnchor=Date.now()-ms;ww52ClockTick();},show:()=>{state.view="progress";progressView();},chapters,goals:ww31ChapterGoals,ids:ww137Ids,notes:ww137NotesById,lex:ww126Lex,first:WW137_FIRST,route:(c)=>{state.level=c.level;state.chapter=c.id;state.view='route';render();},culture:()=>{state.view='culture';cultureView();},objectives:ww31Objectives,release:WW_APP_RELEASE,bank:WW54_GRAM,context:ww156Context,grammar:ww156Grammar,question:ww137Question,ref:ww149Ref,lexRefs:ww126Refs,complete:completed};\n'''+marker)
 page.add_script_tag(content=s);page.wait_for_function('!!window.__audit156',timeout=20000)
 out=page.evaluate(Path(__file__).with_name('test_156.js').read_text());out['pageErrors']=errs;(root/'PRUEBAS_156.json').write_text(json.dumps(out,ensure_ascii=False,indent=2));print(json.dumps(out,ensure_ascii=False,indent=2));b.close();sys.exit(bool(out['errors'] or errs))
