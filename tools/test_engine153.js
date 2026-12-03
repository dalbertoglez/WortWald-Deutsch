() => {
const a=__audit151,errors=[],chapterResults=[],notes=new Map(a.notes.map(n=>[n.id,n]));let rows=0,invalid=0,duplicates=0,choices=0,wrongAccepted=0,collisionRows=0,links=0,samples=0,examQuestions=0,examBlocks=0,variants=0,corrections=0,listenPairs=0,lexicalRefs=0;const byLevel={};
const fail=(...e)=>{errors.push(e);};
for(const [id,bank] of Object.entries(a.bank)){
 const n=notes.get(id);if(!n||!n.title||!n.intro||!n.paragraphs?.length||!n.examples?.length)fail('note',id);
 byLevel[n.level]=(byLevel[n.level]||0)+bank.length;const owner=a.chapters.find(c=>c.ids.includes(id));if(!owner){fail('unlinked bank',id);continue;}
 duplicates+=bank.length-new Set(bank.map(JSON.stringify)).size;
 for(const [i,r] of bank.entries()){
  rows++;if(!a.valid(r)||!r[0].trim()||!r[1].trim()){invalid++;fail('row',id,i);continue;}
  const q=a.question(owner.id,id,r,0);if(q.ww149Row!==i||!q.choices?.includes(q.answer)||!a.grade(q,q.answer)){fail('correct answer',id,i);continue;}
  const lower=s=>String(s).toLowerCase().trim().replace(/[„“«»"'.,!?;:()\-–—]/g,' ').replace(/\s+/g,' ').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').trim();
  if(r[3].some(x=>lower(x)===lower(r[2])))collisionRows++;
  for(const w of r[3]){choices++;if(a.grade(q,w)){wrongAccepted++;fail('wrong choice accepted',id,i,w);}}
 }
}
for(const p of a.editorial153.corrections){const r=a.bank[p.id][p.i],owner=a.chapters.find(c=>c.ids.includes(p.id));if(JSON.stringify(r)!==JSON.stringify(p.row))fail('correction',p.id,p.i);for(let mode=0;mode<4;mode++){const q=a.question(owner.id,p.id,r,mode);if(!a.grade(q,q.answer)||!a.scope(a.chapter(owner.id),4,q))fail('correction mode',p.id,p.i,mode);corrections++;}}
for(const p of a.editorial153.variants){const r=a.bank[p.id][p.i],owner=a.chapters.find(c=>c.ids.includes(p.id));for(let mode=1;mode<4;mode++){const q=a.question(owner.id,p.id,r,mode);if(q.choices||!a.grade(q,q.answer)||!a.grade(q,p.accepted[0])||a.grade(q,'war')||a.grade(q,'waerstx'))fail('variant',p.id,p.i,mode);variants++;}const closed=a.question(owner.id,p.id,r,0);if(!closed.choices||a.grade(closed,p.accepted[0]))fail('variant closed',p.id,p.i);}
for(const p of a.editorial153.listening)if(a.chapter(p.cid).listen[p.i].es!==p.es)fail('listening patch',p.cid,p.i);
for(const c of a.chapters){const ch=a.chapter(c.id);if(!ch.story?.trim()||!ch.translation?.trim()||!ch.comprehension?.options?.includes(ch.comprehension.answer))fail('chapter source',c.id);
 for(const l of ch.listen){listenPairs++;if(!l.de?.trim()||!l.es?.trim())fail('listen',c.id);}
 for(const w of ch.words){lexicalRefs++;if(!w.de?.trim()||!w.es?.trim())fail('word',c.id);}
 for(const id of c.ids){links++;const eligible=a.eligible(c.id,id);if(!eligible.length)fail('empty link',c.id,id);for(const r of a.select(c.id,id,4,123,new Set())){const q=a.question(c.id,id,r,0);samples++;if(!a.scope(ch,4,q))fail('grammar scope',c.id,id);}}
 const exam=a.examGrammar(ch,25,15300+ch.number,true);examBlocks++;examQuestions+=exam.length;let own=new Set(exam.map(q=>q.ww137Objective)),missing=c.ids.filter(id=>!own.has(id));if(exam.length!==25||missing.length||exam.some(q=>!a.examScope(ch,q)||!a.examGrade(q,q.answer)||q.choices?.some(w=>w!==q.answer&&a.examGrade(q,w))))fail('challenge',c.id,exam.length,missing);chapterResults.push({id:c.id,assigned:c.ids.length,eligible:c.ids.filter(id=>a.eligible(c.id,id).length).length,exam:exam.length,missing});
}
return {rows,byLevel,objectives:notes.size,chapters:a.chapters.length,invalid,duplicates,wrongChoicesTested:choices,wrongAccepted,collisionRows,links,samples,examBlocks,examQuestions,correctionModes:corrections,variantModes:variants,listenPairs,lexicalRefs,chapterResults,errors};}
