let activeQuiz;

export function showTimedQuiz({db, quiz, host, user, onResult}) {
  activeQuiz?.stop();
  const root = document.createElement('section');
  root.className = 'card';
  const title = document.createElement('h2');
  title.textContent = quiz.title;
  const intro = document.createElement('p');
  intro.textContent = '20 questions · 5 minutes · 18 correct answers to qualify. Unanswered questions count as incorrect.';
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  const timer = document.createElement('p');
  timer.setAttribute('role', 'timer');
  const start = document.createElement('button');
  start.type = 'button';
  start.textContent = 'Start or resume timed quiz';
  start.disabled = !user;
  if (!user) status.textContent = 'Sign in to start a scored attempt.';
  const form = document.createElement('form');
  root.append(title, intro, status, timer, start, form);
  if(!user){
    const login=document.createElement('a');login.href='/platform.html#dashboard';login.textContent='Sign in to take this assessment';root.append(login)
  }
  host.replaceChildren(root);host.scrollIntoView({block:'start'});

  let attempt;
  let interval;
  let finished = false;
  let finishing = false;
  let pending = Promise.resolve();
  let stopped = false;
  let deadline = 0;
  let draft={},submitButton;
  function paginate(){
    const fields=[...form.querySelectorAll('fieldset')];
    let index=0;
    const summary=document.createElement('p'),jump=document.createElement('div'),bar=document.createElement('div');
    jump.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(44px,1fr));gap:6px;margin:16px 0';
    bar.className='actions';
    function make(text,handler){
      const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=handler;b.style.cssText='min-height:44px;padding:9px';return b;
    }
    const previous=make('Previous',()=>move(index-1)),next=make('Next',()=>move(index+1));
    const keys=fields.map((f,i)=>{const b=make(i+1,()=>move(i));jump.append(b);return b});
    function move(i){
      index=Math.max(0,Math.min(fields.length-1,i));
      fields.forEach((f,j)=>{f.style.display=j===index?'block':'none';f.style.minWidth='0';
        const done=!!f.querySelector(':checked');
        keys[j].style.background=done?'#156141':'#164ba0';
        keys[j].style.color='white';
        keys[j].style.outline=j===index?'3px solid #e7a42b':'none';
        keys[j].setAttribute('aria-label','Question '+(j+1)+(done?', answered':', unanswered'));
      });
      previous.disabled=!index;next.disabled=index===fields.length-1;
      summary.textContent='Question '+(index+1)+' of '+fields.length+' · '+Object.keys(draft).length+' answered';
    }
    bar.append(previous,next);form.prepend(summary);form.append(bar,jump);
    form.onchange=()=>{if(!finished&&!finishing)move(index)};
    move(Math.max(0,fields.findIndex(f=>!f.querySelector(':checked'))));
  }
  const controls = () => [...form.querySelectorAll('input,button')];
  const stop = () => {
    stopped = true;
    clearInterval(interval);
    observer.disconnect();
  };
  const observer = new MutationObserver(() => { if (!host.contains(root)) stop(); });
  observer.observe(host, {childList: true});
  activeQuiz = {stop};

  async function request(action, answers = {}) {
    const {data, error} = await db.rpc('iac_timed_quiz_action', {
      p_quiz: quiz.id, p_action: action, p_attempt: attempt?.attempt_id ?? null, p_answers: answers
    });
    if (error) throw error;
    return data;
  }

  function result(data) {
    finished = true;
    clearInterval(interval);
    controls().forEach(control => { control.disabled = true; });
    timer.textContent = 'Attempt complete';
    status.textContent = `${data.correct_count}/${data.question_count} correct · ${data.score}%. ` +
      (data.qualifies ? 'Assessment threshold met.' : 'Assessment threshold not met. 18 correct answers are required.');
    start.hidden = false;
    start.disabled = !user;
    start.textContent = 'Start another attempt';
    form.replaceChildren();form.onchange=null;
    if(onResult)Promise.resolve(onResult(data)).catch(()=>{status.textContent+=' Refresh My Performance for updates.'});
  }

  async function finalize() {
    if (stopped || finished || finishing) return;
    finishing = true;
    controls().forEach(control => { control.disabled = true; });
    status.textContent = 'Submitting saved answers…';
    try {
      await pending;
      const data = await request('submit',draft);
      if (!stopped && !finished) result(data);
    } catch {
      if (!stopped) {
        status.textContent = 'Submission could not be confirmed. Reopen the quiz or retry.';
        const submit = submitButton;
        if (submit) submit.disabled = false;
      }
    } finally {
      finishing = false;
    }
  }

  function tick() {
    const seconds = Math.max(0, Math.ceil((deadline - performance.now()) / 1000));
    timer.textContent = `Time remaining ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
    if (seconds === 0) {
      clearInterval(interval);
      void finalize();
    }
  }

  function render(data) {
    form.replaceChildren();
    if (data.submitted_at) {
      result(data);
      return;
    }
    for (const question of data.questions) {
      const field = document.createElement('fieldset');
      field.className = 'question';
      const caption = document.createElement('legend');
      caption.textContent = `${question.number}. ${question.prompt}`;
      field.append(caption);
      for (const [index, option] of question.options.entries()) {
        const label = document.createElement('label');
        label.className = 'choice';
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = String(question.number);
        input.value = String(index);
        input.checked = data.answers[input.name] === index;
        label.append(input, document.createTextNode(option));
        field.append(label);
      }
      form.append(field);
    }
    draft={...data.answers};paginate();
    const submit = submitButton = document.createElement('button');
    submit.type = 'submit';
    submit.textContent = 'Submit quiz';
    form.append(submit);
    deadline = performance.now() + Math.max(0, Date.parse(data.expires_at) - Date.parse(data.server_time));
    start.hidden = true;
    status.textContent = 'Answers are saved as you choose them.';
    interval = setInterval(tick, 250);
    tick();
  }

  start.addEventListener('click', async () => {
    start.disabled = true;
    status.textContent = 'Opening timed attempt…';
    try {
      const data = await request('start');
      if (stopped) return;
      attempt = data;
      finished = false;
      render(data);
    } catch {
      if (!stopped) {
        status.textContent = 'Timed quiz is unavailable. Try again.';
        start.disabled = false;
      }
    }
  });

  form.addEventListener('change', event => {
    if (finished || finishing || event.target.type !== 'radio') return;
    const answers = {[event.target.name]: Number(event.target.value)};Object.assign(draft,answers);
    pending = pending.then(async () => {
      if (stopped || finished) return;
      const saved = await request('save', answers);
      if (!stopped && saved.submitted_at) result(saved);
      else if (!stopped && !finishing) status.textContent = 'Answer saved.';
    }).catch(() => {
      if (!stopped) status.textContent = 'An answer could not be saved. Select it again before the timer ends.';
    });
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const left=attempt.questions.length-Object.keys(draft).length;
    if(left && performance.now()<deadline && !confirm('Submit with '+left+' unanswered? Those questions will score zero.'))return;
    void finalize();
  });
}
