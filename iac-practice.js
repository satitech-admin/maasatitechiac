import {banks} from './iac-practice-bank.js';
import {tracks,shuffle,grade,secondsLeft,timeText} from './iac-quiz-core.js';
import {languages,questions} from './iac-languages.js';
Object.assign(tracks,languages);
Object.assign(banks,questions);
const ids=Object.keys(languages).sort((a,b)=>languages[a].localeCompare(languages[b],'en'));
const root=document.querySelector('#assessment');
const names=Object.keys(tracks);
let track=new URLSearchParams(location.search).get('track');
if(!names.includes(track))track='web';
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const btn=(action,label,cls='')=>'<button type="button" data-do="'+action+'" class="'+cls+'">'+label+'</button>';
let exam,interval,result,phase='intro';
function read(key,otherwise){try{return JSON.parse(localStorage.getItem('iac-practice-v1-'+key))??otherwise}catch{return otherwise}}
function save(key,value){try{localStorage.setItem('iac-practice-v1-'+key,JSON.stringify(value));return true}catch{return false}}
function top(){root.focus({preventScroll:true});window.scrollTo(0,0)}
function official(){
 const slug={web:'web-development',app:'app-development',ai:'ai-ml',data:'data-science'}[track];
 if(!slug)return '/programs.html?action=quiz-list';
 return '/programs.html?action=quiz-list&amp;program='+slug+'-12-months'
}
const aliases={js:'javascript',ts:'typescript',py:'python','c++':'cpp','c#':'csharp','f#':'fsharp',golang:'go',cs:'csharp',sh:'bash',rb:'ruby',rs:'rust',kt:'kotlin',objc:'objective-c','pl/sql':'plsql','vb.net':'vb',asm:'assembly'};
function options(keys){
 return keys.map(k=>'<option value="'+k+'" '+(track===k?'selected':'')+'>'+esc(tracks[k])+'</option>').join('');
}
function catalogue(){
 return '<div class="picker"><label for="search">Find a language or subject</label><input id="search" type="search" placeholder="Search Python, C++, SQL…" autocomplete="off"><div id="matches" hidden></div><label for="track">Selected test</label><select id="track"><optgroup label="Career tracks">'+options(['web','app','ai','data'])+'</optgroup><optgroup label="Languages and technologies">'+options(ids)+'</optgroup></select></div>';
}
function selectTrack(key){
 if(!names.includes(key))return;
 track=key;history.replaceState(null,'','?track='+encodeURIComponent(key));intro()
}
root.addEventListener('input',e=>{
 if(e.target.id!=='search')return;
 const term=e.target.value.trim().toLowerCase(),box=root.querySelector('#matches');
 box.hidden=!term;
 if(!term)return;
 const found=names.filter(k=>tracks[k].toLowerCase().includes(term)||k.includes(term)||aliases[term]===k);
 found.sort((a,b)=>Number(b===term||b===aliases[term])-Number(a===term||a===aliases[term]));
 box.innerHTML=found.length?found.map(k=>'<button type="button" data-do="choose" data-key="'+k+'">'+esc(tracks[k])+'</button>').join(''):'<p role="status">No matches. Try the full language name.</p>';
});
root.addEventListener('keydown',e=>{
 if(e.target.id==='search'&&e.key==='Enter'&&e.target.value.trim()){
 const match=root.querySelector('#matches button');if(match){e.preventDefault();selectTrack(match.dataset.key)}
 }
});
function intro(){
 phase='intro';clearInterval(interval);
 const history=read(track,[]);
 root.innerHTML='<p class="label">PRACTICE ASSESSMENT · 54 TESTS</p><h1>Test your skills</h1>'+catalogue()+
 '<div class="quick">'+['python','java','c','cpp','javascript','sql','html','css'].map(k=>'<button data-do="choose" data-key="'+k+'" aria-pressed="'+(track===k)+'">'+esc(tracks[k])+'</button>').join('')+'</div>'+
 '<div class="numbers"><div><b>20</b>Questions</div><div><b>10 min</b>Time limit</div><div><b>80%</b>Pass mark</div></div>'+
 '<h2>'+esc(tracks[track])+' · Topics covered</h2><p>'+[...new Set(banks[track].map(q=>q[0]))].join(' · ')+'</p>'+
 (ids.includes(track)?'<p>Assume current language versions, standard imports and declarations, English locale and the context shown. Choose the best answer.</p>':'')+
 '<h2>Before you start</h2><ul><li>Choose one answer per question. You need 16 correct answers to pass.</li><li>Skip questions or flag them to review. Unanswered questions count as incorrect.</li><li>The test submits when time runs out or you leave this tab, minimise it or switch apps.</li><li>Practice is free. Scores stay on this device. Official credentials require the institute assessment and applicable project approval.</li></ul>'+
 btn('start','Start '+esc(tracks[track])+' test →','primary')+' <a href="'+official()+'" >Official quizzes</a>'+
 (history.length?'<h2>Recent practice scores</h2>'+history.slice(0,5).map(h=>'<p class="record">'+new Date(h.date).toLocaleString('en-IN')+' <strong>'+Number(h.score)+'%</strong></p>').join('')+btn('clear','Clear practice history'):'');
 top()
}
function start(){
 if(document.hidden)return;
 const bank=banks[track];
 exam={order:shuffle(bank.map((_,i)=>i)),options:bank.map(q=>shuffle(q.slice(2,6))),answers:{},flags:new Set(),pos:0,deadline:Date.now()+600000};
 phase='test';interval=setInterval(tick,250);question()
}
function tick(){
 if(phase!=='test')return;
 const seconds=secondsLeft(exam.deadline,Date.now());
 if(!seconds){finish('Time expired');return}
 const clock=root.querySelector('#clock');if(clock){clock.textContent=timeText(seconds);clock.classList.toggle('urgent',seconds<=60)}
}
function nav(){
 const marked=exam.flags.size,total=Object.keys(exam.answers).length;
 root.querySelector('#meter').value=total;
 root.querySelector('#counts').textContent=total+' answered · '+(20-total)+' left · '+marked+' flagged';
 root.querySelector('#jump').innerHTML=exam.order.map((id,i)=>'<button data-do="jump" data-i="'+i+'" class="'+(exam.answers[id]!=null?'answered ':'')+(exam.flags.has(id)?'flagged':'')+'" aria-label="Question '+(i+1)+(exam.answers[id]!=null?', answered':', unanswered')+(exam.flags.has(id)?', flagged':'')+'" aria-current="'+(exam.pos===i?'step':'false')+'">'+(i+1)+'</button>').join('');
}
function question(review=false){
 const {order,answers,flags,pos}=exam,id=order[pos],q=banks[track][id];
 root.innerHTML='<div class="line"><strong>'+esc(tracks[track])+'</strong><b id="clock" role="timer"></b></div><progress id="meter" max="20"></progress><p id="counts"></p>'+
 (review?'<h2>Review before submitting</h2><p>Tap any question below to revisit it. Gold dots mark flagged questions.</p>':
 '<p class="label">QUESTION '+(pos+1)+' OF 20 · '+q[0]+'</p><fieldset><legend>'+esc(q[1])+'</legend>'+exam.options[id].map((value,i)=>'<label class="option"><input type="radio" name="answer" value="'+i+'" '+(answers[id]===value?'checked':'')+'><span>'+esc(value)+'</span></label>').join('')+'</fieldset><div class="line">'+(pos?btn('back','Previous'):'')+btn('flag',flags.has(id)?'Unflag':'Flag for review')+btn('next',pos===19?'Review':answers[id]!=null?'Next →':'Skip →','primary')+'</div>')+
 '<div id="jump" aria-label="Question navigation"></div><div class="line">'+(review?btn('return','Back to question')+btn('submit','Submit test','primary'):btn('review','Review & submit'))+'</div>';
 nav();tick();top()
}
function finish(reason){
 if(phase!=='test')return;
 phase='result';clearInterval(interval);
 result=grade(banks[track],exam.answers);
 const stored=save(track,[{date:Date.now(),score:result.score},...read(track,[])].slice(0,5));
 const r=result;
 root.innerHTML='<p class="label">'+reason+' · PRACTICE</p><h1>'+r.score+'% · '+(r.passed?'Passed':'Keep practising')+'</h1><p>'+esc(tracks[track])+' · Pass mark 16/20</p><div class="numbers"><div><b>'+r.correct+'</b>Correct</div><div><b>'+r.wrong+'</b>Incorrect</div><div><b>'+r.skipped+'</b>Skipped</div></div>'+
 '<p>'+(stored?'Saved on this device.':'Device storage unavailable.')+' Practice scores do not issue certificates.</p><div class="line">'+btn('again','Try again','primary')+btn('topics','Change subject')+'<a href="'+official()+'" >Official quizzes →</a></div>'+
 '<h2>Topic breakdown</h2>'+Object.entries(r.topics).sort((a,b)=>a[1].right/a[1].total-b[1].right/b[1].total).map(([k,v])=>'<div class="record"><span>'+k+'</span><strong>'+v.right+' / '+v.total+'</strong></div>').join('')+
 '<h2>Answer review</h2><label><input id="missed" type="checkbox"> Only incorrect and skipped</label>'+exam.order.map((id,i)=>{const v=r.review[id];return '<details class="'+(v.ok?'right':'miss')+'"><summary>'+(i+1)+'. '+(v.ok?'Correct':v.choice==null?'Skipped':'Incorrect')+' · '+esc(v.prompt)+'</summary><p>Your answer: '+esc(v.choice??'Skipped')+'</p><strong>Correct answer: '+esc(v.key)+'</strong><p>'+esc(v.why)+'</p></details>'}).join('');
 top()
}
root.addEventListener('change',e=>{
 if(e.target.id==='track')selectTrack(e.target.value);
 if(e.target.id==='missed')root.querySelectorAll('.right').forEach(x=>x.hidden=e.target.checked);
 if(e.target.name==='answer'&&phase==='test'){
  tick();if(phase!=='test')return;
  const id=exam.order[exam.pos];exam.answers[id]=exam.options[id][Number(e.target.value)];nav();
  if(exam.pos<19)root.querySelector('[data-do="next"]').textContent='Next →'
 }
});
root.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]');if(!b)return;
 const act=b.dataset.do;
 if(act==='choose')return selectTrack(b.dataset.key);
 if(act==='topics')return intro();
 if(act==='clear'){save(track,[]);return intro()}
 if(act==='start'||act==='again')return start();
 if(phase!=='test')return;tick();if(phase!=='test')return;
 if(act==='submit')return finish('Submitted');
 if(act==='review'||act==='next'&&exam.pos===19)return question(true);
 if(act==='jump')exam.pos=Number(b.dataset.i);
 if(act==='back')exam.pos--;
 if(act==='next')exam.pos++;
 if(act==='flag'){const id=exam.order[exam.pos];if(exam.flags.has(id))exam.flags.delete(id);else exam.flags.add(id)}
 question()
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)finish('Tab left')});
window.addEventListener('pagehide',()=>finish('Page left'));
intro();
