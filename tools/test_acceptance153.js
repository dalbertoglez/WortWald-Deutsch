() => {
const a=__audit151,pr=a.progress(),errors=[],chapterResults=[];let activities=0,plans=0,parts=0,booklets=0;const ids=['A1-01','A1-02','A2-01','B1-01','B2-01','C1-01','C2-01'];
for(const id of ids){const c=a.chapter(id);let record={id,stages:[],booklet:null};
 pr.completed=[];pr.ww24Introduced={};pr.cards={};pr.ww37Plans={};pr.ww37HistorySizes={};for(const cid of id==='A1-01'?[id]:['A1-01',id]){const ch=a.chapter(cid);for(let j=0;j<(cid===id?7:9);j++)pr.completed.push(cid+':'+j);for(let i=0;i<ch.words.length;i++){pr.ww24Introduced[cid+':'+i]=true;pr.cards[cid+':'+i]={seen:1};}}
 for(let sub=0;sub<7;sub++){
  // Mark the current stage as not yet completed; earlier stages and prior chapter remain known.
  pr.completed=pr.completed.filter(k=>k!==id+':'+sub);let p=a.plan(id,sub);plans++;let count=0,bad=0,sizes=[];
  for(let j=0;j<p.parts.length;j++){p.index=j;a.prep(id,sub,p);parts++;sizes.push(p.parts[j].length);for(const q of p.parts[j]){count++;if(!a.scope(c,sub,q))bad++;}}
  pr.completed.push(id+':'+sub);activities+=count;if(bad)errors.push([id,sub,'scope',bad]);record.stages.push({sub,sizes,count,bad});
 }
 try{const b=a.booklet(c);const counts={};for(const q of b)counts[q.skill]=(counts[q.skill]||0)+1;const invalid=b.filter(q=>!a.examScope(c,q)||!a.examGrade(q,q.answer)).length;const missing=a.ids(c).filter(id=>!b.some(q=>q.ww137Objective===id));if(b.length!==100||Object.values(counts).length!==4||Object.values(counts).some(n=>n!==25)||invalid||missing.length)errors.push([id,'booklet',counts,invalid,missing]);record.booklet={total:b.length,counts,invalid,missing};booklets++;}catch(e){errors.push([id,'booklet',e.message]);}
 chapterResults.push(record);
}
if(a.release!=='153')errors.push(['release',a.release]);return {release:a.release,plans,parts,activities,booklets,chapterResults,errors};}
