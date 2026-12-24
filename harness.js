// Plays the harness picture. A few core tools sit in the model's context. For anything else the finder searches the
// bucket and only the matches move in; they go back when the answer is done. An attached file brings its reading tool
// with it (`brings`), with no search. The builder adds new tools to the bucket.
const RUNS = [
  { ask: 'Turn this spreadsheet into slides', file: 'numbers.xlsx', brings: ['table'], out: 'slides', end: 'Slides ready', steps: [['table', 'Reading the spreadsheet'], ['find', 'Asking the tool finder', 'slides'], ['slides', 'Making the slides']] },
  { ask: 'Why did this stop working yesterday?', out: 'answer', end: 'Cause found', steps: [['find', 'Asking the tool finder', 'pulse', 'code'], ['pulse', 'Looking at the errors'], ['code', 'Reading the code']] },
  { ask: 'We need a tool that reads our calendar', who: 'A developer asks', build: 'calendar', end: 'Ready in the bucket' },
  { ask: 'What\u2019s on our calendar this week?', out: 'answer', end: 'Here\u2019s your week', steps: [['clock', 'Checking today\u2019s date'], ['find', 'Asking the tool finder', 'calendar'], ['calendar', 'Reading the calendar']] },
  { ask: 'Send me last month\u2019s report as a PDF', out: 'pdf', end: 'PDF ready', steps: [['data', 'Reading the data'], ['find', 'Asking the tool finder', 'doc'], ['doc', 'Writing the PDF']] },
];
const still = matchMedia('(prefers-reduced-motion: reduce)');

function play(root) {
  const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)], tool = n => $(`.hx-pile [data-t="${n}"]`);
  const slots = $$('.hx-slot'), stops = $$('.hx-build li'), pile = $('.hx-pile');
  const buttons = [...(root.closest('.stage')?.querySelectorAll('[data-run]') || [])];
  let token = 0, angle = 38, current = 0, visible = false, held = []; // held: the tools now in the context, by slot
  const wait = (ms, t) => new Promise((ok, no) => setTimeout(() => (t === token ? ok() : no('stopped')), ms));
  const say = s => { $('.hx-now p').textContent = s; };
  const phase = p => {
    $$('.hx-node').forEach(n => n.classList.toggle('on', +n.dataset.p === p));
    if (p < 0) return;
    let to = 38 + 120 * ((p + 1) % 3); // the arc ends at the step it has reached
    while (to <= angle) to += 360;
    angle = to; $('.hx-arc').style.rotate = `${to}deg`;
  };
  // An upright copy of a tool, for travelling and for sitting in the context.
  const copy = name => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '-31 -31 62 62'); s.setAttribute('class', `hx-t ${name === 'calendar' ? 'n' : 'w'}`); s.innerHTML = tool(name).innerHTML;
    return s;
  };
  // Where something is, how big a tool is there, and how far it is tilted.
  const spot = el => { const b = el.getBoundingClientRect(), r = root.getBoundingClientRect(); return { x: b.left + b.width / 2 - r.left, y: b.top + b.height / 2 - r.top, w: el.dataset.a ? $('.hx-bucket').getBoundingClientRect().width / 480 * 62 : b.width, a: +(el.dataset.a || 0) }; };
  const fly = async (name, from, to, ms, lift, t) => {
    const p = spot(from), q = spot(to), el = document.createElement('div'), mix = (a, b, u) => a + (b - a) * u;
    el.className = 'hx-fly'; el.append(copy(name)); el.style.width = el.style.height = `${q.w}px`; root.append(el);
    el.animate(Array.from({ length: 13 }, (_, i) => { const u = i / 12; return { transform: `translate(${mix(p.x, q.x, u)}px, ${mix(p.y, q.y, u) - lift * 4 * u * (1 - u)}px) translate(-50%, -50%) rotate(${mix(p.a, q.a, u)}deg) scale(${mix(p.w / q.w, 1, u)})` }; }), { duration: ms, easing: 'cubic-bezier(.45, .05, .35, 1)', fill: 'forwards' });
    try { await wait(ms, t); } finally { el.remove(); }
  };
  const land = () => pile.animate([{ translate: '0 0' }, { translate: '0 3px' }, { translate: '0 0' }], { duration: 240, easing: 'ease-out' });
  const put = (name, i) => { tool(name).classList.add('gone'); slots[i].replaceChildren(copy(name)); held[i] = name; };
  const load = (names, t) => { const first = held.length; return Promise.all(names.map(async (n, k) => { const i = first + k; await wait(k * 160 + 1, t); tool(n).classList.add('gone'); await fly(n, tool(n), slots[i], 680, 50, t); put(n, i); })); };
  const unload = t => Promise.all(held.map(async (n, i) => { slots[i].replaceChildren(); await fly(n, slots[i], tool(n), 620, 50, t); tool(n).classList.remove('gone'); land(); })).then(() => { held = []; });
  const inContext = n => $(`[data-core="${n}"]`) || slots[held.indexOf(n)]?.firstElementChild;
  const stop = n => stops.forEach((l, i) => { l.classList.toggle('on', i === n); l.classList.toggle('was', i < n); });
  const reset = (run, i) => {
    $$('.hx-fly').forEach(e => e.remove());
    $$('.on').forEach(e => e.classList.remove('on')); $$('.gone, .none').forEach(e => e.classList.remove('gone', 'none'));
    slots.forEach(s => s.replaceChildren()); held = []; stop(-1); pile.classList.remove('searching'); $$('.hit').forEach(e => e.classList.remove('hit')); root.classList.remove('done');
    if (i !== 3) tool('calendar').classList.add('none'); // not built yet
    $('.hx-q b').textContent = run.who || 'Someone asks'; $('.hx-q span').textContent = run.ask; $('.hx-file').hidden = !run.file;
    buttons.forEach(b => b.setAttribute('aria-pressed', +b.dataset.run === i));
  };
  const finish = run => {
    phase(-1); say(run.end); if (run.out) { root.classList.add('done'); $(`[data-o="${run.out}"]`).classList.add('on'); }
  };

  async function start(i, once) {
    const t = ++token, run = RUNS[i]; current = i; reset(run, i);
    if (still.matches) { if (run.build) tool(run.build).classList.remove('none'); else [...(run.brings || []), ...run.steps.flatMap(([s, , ...n]) => (s === 'find' ? n : []))].forEach((n, k) => put(n, k)); return finish(run); }
    try {
      say('Reading the request'); await wait(1000, t);
      if (run.brings) { say('Opening the file'); await load(run.brings, t); await wait(300, t); }
      if (run.build) {
        phase(0); stop(0); say('Agreeing what it should do'); await wait(1500, t);
        phase(1); stop(1); say('Writing the tool and its test'); await wait(1700, t);
        phase(2); stop(2); say('Checking the code'); await wait(1500, t);
        phase(-1); stop(3); say('Waiting for approval'); await wait(1900, t);
        stop(4); await fly(run.build, stops[3].querySelector('svg'), tool(run.build), 700, 0, t);
        tool(run.build).classList.remove('none'); land();
      } else for (const [name, doing, ...names] of run.steps) {
        say('Deciding what to do'); phase(0); await wait(850, t); say(doing);
        const using = inContext(name === 'find' ? 'search' : name);
        phase(1); using.classList.add('on');
        if (name === 'find') {
          pile.classList.add('searching'); await wait(520, t);
          names.forEach(n => tool(n).classList.add('hit')); await wait(520, t);
          await load(names, t); pile.classList.remove('searching'); names.forEach(n => tool(n).classList.remove('hit'));
        } else await wait(1150, t);
        phase(2); await wait(520, t); using.classList.remove('on');
      }
      finish(run); await wait(once ? 4600 : 2400, t);
      if (held.length) { await unload(t); await wait(300, t); }
      start((i + 1) % RUNS.length);
    } catch (e) { if (e !== 'stopped') throw e; /* another run took over, or it scrolled away */ }
  }
  buttons.forEach(b => b.addEventListener('click', () => start(+b.dataset.run, true)));
  if (still.matches) return;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !visible) { visible = true; start(current); }
    else if (!e.isIntersecting && visible) { visible = false; token++; }
  }, { threshold: .25 }).observe(root);
}
document.querySelectorAll('[data-hx]').forEach(play);
