export const tracks={web:'Web Development',app:'App Development',ai:'AI & Machine Learning',data:'Data Science'};
export function shuffle(items){
 const out=items.slice();
 for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}
 return out
}
export function grade(bank,answers){
 let correct=0,skipped=0;const topics={};
 const review=bank.map(([topic,prompt,key,b,c,d,why],id)=>{
  const choice=answers[id],ok=choice===key;
  if(ok)correct++;if(choice==null)skipped++;
  const group=topics[topic]??={right:0,total:0};group.total++;if(ok)group.right++;
  return {topic,prompt,key,why,choice,ok}
 });
 const score=Math.round(100*correct/bank.length);
 return {score,passed:correct*5>=bank.length*4,correct,skipped,wrong:bank.length-correct-skipped,topics,review}
}
export const secondsLeft=(deadline,now)=>Math.max(0,Math.ceil((deadline-now)/1000));
export const timeText=sec=>Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
