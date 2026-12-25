import { writeFileSync } from 'node:fs';
import { hx, runs } from './hx.mjs';
import { iq, network, signIn, steps } from './figures.mjs';
const out = process.argv[2];

/* ---------- The project pictures. Circles are the shared vocabulary. ---------- */
const devArt = () => {
  // A bug traced through a field of services to the one that caused it.
  const at = (c, r) => [56 + 64 * c, 48 + 56 * r], path = [[0, 3], [2, 3], [2, 1], [5, 1], [5, 3], [6, 3]];
  const on = new Set(['0,3', '2,3', '2,1', '5,1', '5,3', '6,3']);
  let s = '';
  for (let c = 0; c < 8; c++) for (let r = 0; r < 5; r++) { const [x, y] = at(c, r); if (!on.has(`${c},${r}`)) s += `<circle cx="${x}" cy="${y}" r="13" fill="#e79d1c"/>`; }
  s += `<path class="trace" pathLength="100" d="M${path.map(([c, r]) => at(c, r).join(' ')).join('L')}" fill="none" stroke="#3a2500" stroke-width="6" stroke-linejoin="round"/>`;
  s += path.slice(0, -1).map(([c, r]) => { const [x, y] = at(c, r); return `<circle cx="${x}" cy="${y}" r="15" fill="#3a2500"/>`; }).join('');
  const [x, y] = at(6, 3);
  s += `<circle cx="${x}" cy="${y}" r="15" fill="#e79d1c"/><circle class="found" cx="${x}" cy="${y}" r="25" fill="#f2452d"/>`;
  return `<svg viewBox="0 0 560 320" aria-hidden="true">${s}</svg>`;
};
const networkArt = () => {
  let s = '<rect x="104" y="40" width="240" height="240" rx="44" fill="#0a3b49" stroke="#8ad3d6" stroke-width="3"/>';
  s += '<path d="M288 160H420M420 160L516 70M420 160H516M420 160L516 250" stroke="#8ad3d6" stroke-width="3" fill="none"/>';
  for (const x of [160, 224, 288]) for (const y of [96, 160, 224]) s += `<circle cx="${x}" cy="${y}" r="17" fill="#c8f0ed"/>`;
  s += [['M288 160H420L516 70', 0], ['M288 160H420H516', 1.3], ['M288 160H420L516 250', 2.6]].map(([d, t]) => `<circle class="pulse" r="6" fill="#fff" style="offset-path:path('${d}');--t:${t}s"/>`).join('');
  s += '<circle cx="420" cy="160" r="27" fill="#f2452d"/>';
  for (const y of [70, 160, 250]) s += `<circle cx="516" cy="${y}" r="17" fill="#0d4a5a" stroke="#c8f0ed" stroke-width="3"/>`;
  s += [[84, 0], [142, 1.7], [196, .8], [244, 2.5]].map(([y, t]) => `<circle class="knock" cx="82" cy="${y}" r="9" fill="#8ad3d6" style="--t:${t}s"/>`).join('');
  return `<svg viewBox="0 0 560 320" aria-hidden="true">${s}</svg>`;
};
const signArt = () => {
  let s = '';
  for (let i = 0; i < 14; i++) { const x = 64 + 72 * (i % 7), y = i < 7 ? 122 : 198;
    s += `<circle class="ring" cx="${x}" cy="${y}" r="23" pathLength="100" style="--i:${i};--a:${(i * 67) % 360}deg"/>`; }
  return `<svg viewBox="0 0 560 320" aria-hidden="true">${s}</svg>`;
};

const work = [
  { id: 'harness', art: hx, title: 'An agent harness that drafts its own tools', line: 'Ask in natural language and get back an answer or a finished file. It loads only the tools a question needs, and can write a missing one for a developer to approve.' },
  { id: 'skilliq', art: iq, title: 'Skill IQ, an AI interviewer and coach', line: 'Refactor Academy\'s main product, an AI interview platform that converses in natural language. Its AI Coach trains employees through role-play.', site: 'skilliq.co' },
  { id: 'dev-agents', art: devArt(), title: 'Agents for bugs and testing', line: 'One traces a bug through 45 repos and plans the fix. The other plans and runs the tests for a new feature.' },
  { id: 'network', art: networkArt(), title: 'A private AWS network', line: 'Services and databases run in private subnets, and calls to key outside services go through a self-hosted VPN with a static IP.' },
  { id: 'sign-in', art: signArt(), title: 'A safer sign-in', line: 'The login token sits in an HttpOnly cookie, out of reach of scripts, and signing out revokes the session on the server.' },
];

// The resume lives in a Google Doc. Put its ID here (the part between /d/ and /edit) and the buttons hand out its latest version as a PDF.
const resumeDoc = '1xhFKeJL1auXqKUXaZb0eqELoz7cimj9gbU0e627fjP8';
const resumeLink = c => resumeDoc && `<a${c ? ` class="${c}"` : ''} href="https://docs.google.com/document/d/${resumeDoc}/export?format=pdf">Download resume</a>`;

const page = ({ title, desc, body, home }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<link rel="icon" href="favicon.ico" sizes="32x32">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mona+Sans:wght@400..700&display=swap">
<link rel="stylesheet" href="styles.css">
<link rel="stylesheet" href="harness.css">
<script src="harness.js" defer></script>
</head>
<body>
<header class="bar">
  <a class="me" href="${home ? '#top' : 'index.html'}">Manche Umesh</a>
  <nav aria-label="Main">
    <a href="${home ? '' : 'index.html'}#work">Work</a>
    <a href="${home ? '' : 'index.html'}#experience">Experience</a>
    <a href="#contact">Contact</a>
  </nav>
</header>
${body.replaceAll('Skill IQ', 'Skill\u00a0IQ')}
<footer id="contact">
  <a class="mail" href="mailto:umesh.manche07@gmail.com">umesh.manche07@gmail.com</a>
  <p><span class="ways"><a href="https://www.linkedin.com/in/manche-umesh">LinkedIn</a>${resumeLink()}</span><span>Hyderabad, India. Open to remote work.</span></p>
</footer>
</body>
</html>
`.replace(/(\w)'(\w)/g, '$1\u2019$2');

/* A project on the homepage. The title's link covers the whole tile, so the button is part of it. */
const tile = w => { const { about, points = [] } = home[w.id]; return `<div class="tile" id="${w.id}">
    <div class="art ${w.id}" aria-hidden="true">${w.art}</div>
    <div class="cap">
      <h2><a href="${w.id}.html">${w.title}</a></h2>
      <p>${about}</p>
      ${points.length ? `<ul>${points.map(([k, v]) => `<li><b>${k}</b>${v}</li>`).join('')}</ul>` : ''}
      <span class="btn cue" aria-hidden="true">How it works</span>
    </div>
  </div>`; };

/* The text under each picture on the homepage. */
const home = {
  harness: {
    about: `I designed and built this harness, the system that connects an AI model to live data and tools. Ask in natural language and it replies with an answer, slides, a PDF or a spreadsheet. Ask for a change and it edits the file rather than starting over.`,
    points: [['Loads only the tools it needs', 'Tools live in their own repo. The model starts with a few and searches for the rest, so its context stays small.'],
      ['Drafts the ones it\'s missing', 'A developer describes a tool. The harness writes it with a test and opens a pull request for review.'],
      ['Stays within its limits', 'Every project is kept separate, queries are <span style="white-space: nowrap">read-only</span>, and a change to data waits for approval.'],
      ['Improves from feedback', 'People rate its replies and say what they expected. Each rating is saved with the full run, so a developer can trace the cause.']] },
  skilliq: {
    about: `I'm a core developer on Skill IQ, Refactor Academy's main product. It's an AI interview platform that converses in natural language, in over 10 languages including Indian regional ones. The same platform also trains employees, through the AI Coach.`,
    points: [['AI Interviewer', 'Runs hiring, visa and case study interviews. It asks follow-up questions, scores every answer and writes the report.'],
      ['AI Coach', 'Plays a customer or a patient so employees can practise first. It scores every attempt, gives feedback and shows managers who is ready.']] },
  'dev-agents': {
    about: `I designed and built these two agents, which run inside the harness. One finds the root cause of a bug, and the other tests new features. They work on cloned repos and the staging environment, never production.`,
    points: [['The bug agent', 'Traces a bug through 45 repos, from one service to the next. It gives the root cause, the evidence and a plan for the fix.'],
      ['The testing agent', 'Reads a pull request and plans the tests. Once the developer approves the plan, it runs them in a browser, through the API or as unit tests.']] },
  network: {
    about: `I led the move to a private AWS network. Services and databases run in private subnets, and web traffic comes in only through a load balancer. Calls to MongoDB Atlas, Redis and OpenAI go out through a self-hosted VPN with a static IP. Those services accept only that IP, so a leaked key fails anywhere else.` },
  'sign-in': {
    about: `I redesigned how people sign in to Skill IQ after a penetration test. The JWT sits in an HttpOnly cookie, which scripts on the page can't read, and signing out revokes the session on the server.` },
};

/* The project pages: an introduction, what it can do (only what "How it works" doesn't already say) and what it's built with. */
const detail = {
  harness: { head: 'What it can do',
    sum: `<p>An agent harness is everything around the model: the loop, the tools, the access rules and the memory. This one works with a project's live data. It can answer a question from that data, or turn it into a presentation, a document or a spreadsheet.</p><p>I designed and built it. Refactor Academy uses it internally, and the plan is to offer it to clients as an add-on.</p>`,
    can: [['Answers questions from live data', 'Queries are read-only, and PII and keys are masked before they reach the model.'],
      ['Reads, makes and edits files', 'Attach a PDF, an image or an Office file. Get back slides, a PDF, a document, a spreadsheet or a CSV, then ask for changes to it.'],
      ['Asks before changing data', 'It shows the exact change and waits for approval.'],
      ['Follows access rules', 'Policies set who can change data, build tools or manage people. An explicit deny always overrides an allow.']],
    used: [['The loop', 'Python, LangGraph, LiteLLM, FastAPI'], ['The tools', 'Model Context Protocol'], ['The app', 'React, TypeScript, Server-Sent Events'], ['Testing', 'Inspect AI']] },
  skilliq: { head: 'What it can do',
    sum: `<p>Skill IQ is an AI interview platform that converses in natural language. It supports over 10 languages, including Indian regional languages such as Hindi, Telugu and Tamil. The same platform has a second product, the AI Coach, which trains employees through role-play.</p><p>I'm a core developer on it, mostly on the backend.</p>`,
    can: { 'AI Interviewer': [['Runs any kind of interview', 'Hiring, visa, case study and more, in over 10 languages.'],
      ['Follows up on answers', 'The next question depends on what was just said.'],
      ['Tests skills too', 'Coding tests, multiple-choice assessments and resume scoring.'],
      ['Scores and reports', 'Sessions are proctored, every answer is scored, and the team gets one report.']],
      'AI Coach': [['Plays the other person', 'A customer or a patient, so employees practise the conversation before they have it.'],
      ['Gives feedback every time', 'Each attempt gets a score and feedback by skill.'],
      ['Shows progress', 'Every attempt is kept, so improvement is easy to see.'],
      ['Tells managers who is ready', 'A report shows which skills each person still needs to work on.']] },
    used: [['Backend', 'TypeScript, NestJS, OpenAI API'], ['Data', 'PostgreSQL, MongoDB, Redis'], ['Messaging', 'RabbitMQ, Bull, WebSockets, Server-Sent Events'], ['Running it', 'Docker, Kubernetes, AWS, GitHub Actions']] },
  'dev-agents': {
    sum: `<p>Two agents for developers, built into the harness. One traces a bug across 45 repos to its root cause and plans the fix. The other plans and runs the tests for a new feature. They work on cloned repos and the staging environment, never production.</p><p>I designed and built both.</p>`,
    used: [['Agents', 'Python, OpenHands, Model Context Protocol'], ['Testing', 'Playwright, Jest, pytest, Inspect AI']] },
  network: {
    sum: `<p>An AWS network where services and databases run in private subnets, and calls to key outside services go through a self-hosted VPN. That keeps the attack surface small.</p><p>I led the work, starting with a review of the full infrastructure.</p>`,
    used: [['AWS', 'VPC, EC2, RDS, Application Load Balancer, security groups'], ['Access', 'Self-hosted VPN with a static IP'], ['Services', 'Kubernetes']] },
  'sign-in': {
    sum: `<p>Cookie-based sign-in for Skill IQ, designed after a penetration test.</p><p>I redesigned the authentication.</p>`,
    used: [['Sign-in', 'JWT, HttpOnly cookies, API gateway, Redis'], ['Security', 'VAPT remediation, XSS and CSRF protection']] },
};
const items = list => list.map(([k, v]) => `<li><b>${k}</b><span>${v}</span></li>`).join('');
const visit = w => w.site ? `<p class="visit"><a href="https://${w.site}">${w.site}</a></p>` : '';

writeFileSync(`${out}/index.html`, page({
  home: true,
  title: 'Manche Umesh, Lead Engineer',
  desc: 'Manche Umesh is a Lead Engineer building AI agents and the systems behind them. Based in Hyderabad, open to remote work.',
  body: `
<main id="top">
<section class="hero">
  <h1>I'm Manche Umesh, a Lead Engineer building AI agents and the systems behind them.</h1>
  <div>
    <p>At Refactor Academy I built an agent harness that works with live data. Ask a question and it answers from that data. It can build presentations, documents and spreadsheets, and edit them when you want changes. I'm also a core developer on Skill IQ, our AI interview platform.</p>
    <p class="go"><a class="btn" href="mailto:umesh.manche07@gmail.com">Email me</a>${resumeLink("btn ghost")}<a class="btn ghost" href="https://www.linkedin.com/in/manche-umesh">LinkedIn</a></p>
  </div>
</section>

<section class="work" id="work" aria-label="Selected work">
  ${work.map(tile).join('\n  ')}
</section>

<section class="exp" id="experience">
  <h2>Experience</h2>
  <ol>
    <li><h3>Lead Engineer</h3><p>AI agents, AWS infrastructure and critical production issues with clients. Also built a Server-Sent Events gateway that delivers backend updates in real time.</p><time>May 2026 to now</time></li>
    <li><h3>Senior Software Engineer</h3><p>Scaled microservices that were failing under load, so the platform runs reliably at much higher traffic. Ran the self-hosted Kubernetes cluster, with autoscaling, server hardening and CI/CD.</p><time>Aug 2025 to Apr 2026</time></li>
    <li><h3>Associate Software Engineer</h3><p>Built multi-tenant backend services with role-based access, payments, notifications and real-time features. Fixed a database connection issue across all microservices that caused recurring failures.</p><time>Jul 2023 to Jul 2025</time></li>
  </ol>
  <p class="foot">All at Refactor Academy, Bangalore, with two promotions in three years. B.Tech in Information Technology, Aurora's Technological and Research Institute, 2022.</p>
</section>

<section class="tools">
  <h2>Tech stack</h2>
  <dl>
    <div><dt>AI and agents</dt><dd>Python, FastAPI, LangGraph, Model Context Protocol, OpenAI API, LiteLLM, OpenHands, Inspect AI</dd></div>
    <div><dt>Backend and cloud</dt><dd>TypeScript, Node.js, NestJS, PostgreSQL, MongoDB, Redis, RabbitMQ, Docker, Kubernetes, AWS, GitHub Actions</dd></div>
  </dl>
</section>
</main>`,
}));

// The model never touches a tool: it asks, and the harness runs it. The finder is part of the harness and is optional.
// The model's line starts after the question arrives, so the person's arrow doesn't seem to go to the model.
const diagram = `<figure>
    <svg class="wide" viewBox="0 0 960 590" role="img" aria-labelledby="cap">
      <defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path class="tip" d="M0 0.5L10 5L0 9.5z"/></marker></defs>
      <rect class="maybe" x="308" y="258" width="324" height="124" rx="14"/>
      <path class="life" d="M60 34V582M610 34V582M880 34V582M330 100V538"/>
      <rect class="loop" x="190" y="148" width="750" height="344" rx="18"/>
      <g class="heads"><text x="60" y="18">Person</text><text x="330" y="18">Model</text><text x="610" y="18">Harness</text><text x="880" y="18">Tool server</text></g>
      <text class="lab" x="210" y="178">Repeats until the model can answer</text>
      <g class="step"><rect x="243" y="200" width="174" height="36" rx="18"/><text x="330" y="223.5">Decides what to do</text></g>
      <text class="if" x="470" y="282">Only if no loaded tool fits</text>
      <g class="msg">
        <path d="M60 76H608"/><text x="195" y="66">Asks a question</text>
        <path d="M610 124H332"/><text x="470" y="114">Question and core tools</text>
        <path d="M330 320H608"/><text x="470" y="310">Asks the tool finder</text>
        <path d="M610 362H332"/><text x="470" y="352">Best matches, five at most</text>
        <path d="M330 420H608"/><text x="470" y="410">Picks a tool</text>
        <path d="M610 420H878"/><text x="745" y="410">Runs it, if access allows</text>
        <path d="M880 466H612"/><text x="745" y="456">Result, already masked</text>
        <path d="M610 466H332"/><text x="470" y="456">Result</text>
        <path d="M330 528H608"/><text x="470" y="518">Answer</text>
        <path d="M610 568H62"/><text x="195" y="558">Answer or file</text>
      </g>
    </svg>
    <svg class="narrow" viewBox="0 0 340 572" role="img" aria-labelledby="cap">
      <defs><marker id="b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="tip" d="M0 0.5L10 5L0 9.5z"/></marker></defs>
      <rect class="maybe" x="98" y="212" width="138" height="150" rx="12"/>
      <path class="life" d="M22 28V564M222 28V564M318 28V564M112 84V514"/>
      <rect class="loop" x="42" y="132" width="296" height="340" rx="14"/>
      <g class="heads"><text x="0" y="14" class="s">Person</text><text x="112" y="14">Model</text><text x="222" y="14">Harness</text><text x="340" y="14" class="e">Tools</text></g>
      <text class="lab" x="54" y="156">Repeats until it can answer</text>
      <g class="step"><rect x="74" y="171" width="76" height="30" rx="15"/><text x="112" y="190.5">Decides</text></g>
      <text class="if" x="167" y="232">Only if no</text><text class="if" x="167" y="249">loaded tool fits</text>
      <g class="msg">
        <path d="M22 62H220"/><text x="122" y="53">Asks a question</text>
        <path d="M222 118H114"/><text x="167" y="92">Question and</text><text x="167" y="109">core tools</text>
        <path d="M112 300H220"/><text x="167" y="274">Asks the</text><text x="167" y="291">tool finder</text>
        <path d="M222 350H114"/><text x="167" y="324">Best matches,</text><text x="167" y="341">five at most</text>
        <path d="M112 408H220"/><text x="167" y="399">Picks a tool</text>
        <path d="M222 408H316"/><text x="270" y="382">Runs it, if</text><text x="270" y="399">allowed</text>
        <path d="M318 456H224"/><text x="270" y="430">Result,</text><text x="270" y="447">masked</text>
        <path d="M222 456H114"/><text x="167" y="447">Result</text>
        <path d="M112 504H220"/><text x="167" y="495">Answer</text>
        <path d="M222 548H24"/><text x="122" y="539">Answer or file</text>
      </g>
    </svg>
    <figcaption id="cap">One question, from asking to answer. Some need no tool at all.</figcaption>
  </figure>`;

const how = {
  harness: `<p>The model decides what to do next. The harness checks access, sends the call to the tool server and brings the result back, until there's an answer. The model never touches a tool or a database itself.</p>
  ${diagram}
  <h3>Keeping the model's context small</h3>
  <p>Every tool described to a model takes up room in its context, and too many make it more likely to pick the wrong one. So the model starts with a few core tools and a finder, which brings in up to five more when a question needs them. They're gone again once the answer is done, so the tool bucket can keep growing.</p>
  <h3>Building a missing tool</h3>
  <p>The tools live in their own repo, so adding one doesn't touch the loop. A developer describes the tool, and the harness reads how the existing tools are written and follows the same style. It writes the tool with a test and opens a pull request. The developer agrees up front whether the new tool only reads or also changes data, then reviews and merges it. The harness never merges its own work.</p>
  <h3>Building a skill</h3>
  <p>A skill is procedural memory: the steps for handling one kind of task. A command starts a guided chat, where a person explains the process and its cases. The harness drafts the skill and checks that every tool it needs exists. Once the person confirms, it's saved as a draft under a command they choose, and a developer publishes it for everyone else.</p>
  <h3>Reading long files</h3>
  <p>The model starts with an outline of the file, then reads only the parts it needs. When someone wants a file back, the model decides what goes in it and a tool writes it.</p>
  <h3>Keeping projects apart</h3>
  <p>Every project has its own members, chats and data. Each request carries its project, and the tool server opens only that project's data, even if the model asks for something else. Access policies work the way they do in AWS IAM, and attach to a person or a group.</p>
  <h3>Handling long jobs</h3>
  <p>Work that needs a lot of reading goes to sub-agents. They run in parallel, can't change data, and return only what was asked for. Long chats are summarised before they fill the context, and every answer has a step limit and a cost cap.</p>
  <h2>How it improves</h2>
  <p>People can like or dislike any reply. Feedback never changes the agent by itself. It shows developers what to fix, with the full record of what happened.</p>
  ${steps([['Rate the reply', 'Person', 'A like or a dislike'], ['Explain it', 'Person', 'What went wrong, and what they expected'], ['Save the run', 'Harness', 'The question, reply, model and tools'], ['Find the cause', 'Developer', 'From the trace of that run'], ['Export it', 'Developer', 'As JSON lines, for eval cases']])}
  <h3>Collecting useful feedback</h3>
  <p>A dislike alone doesn't say what to fix. So the person can pick a reason, such as wrong data, the wrong tool or a missed part of the question, and write what they expected instead. The harness saves this with the question, the reply, the model and the tools it called, and links it to a trace of every model and tool call in that run.</p>
  <h3>Finding the pattern</h3>
  <p>Developers see the most common reasons first, and can filter by agent, reason and date. One dislike leads to one trace. Many with the same reason can point to a weak prompt, a missing tool or the wrong data source.</p>
  <h3>Testing a change</h3>
  <p>The harness has its own evals. They run the real model against scripted tools, so they never touch live data. Every run keeps its pass rate, its cost and the cases that failed, so a developer can see what improved and what broke. Feedback exports as JSON lines, so a real mistake can become a new eval case.</p>`,
  skilliq: `<p>Both products run on the same services. Each kind of conversation has its own strategy, which decides what to ask next, so a visa interview doesn't sound like a sales pitch. A new kind of interview needs a new strategy, not a new product.</p>
  <h3>During the conversation</h3>
  <p>When someone answers, the interview service saves it and puts the slow work on a queue. A job picks the next question, which reaches the right person's screen through Redis and a WebSocket.</p>
  <h3>After it ends</h3>
  <p>Separate services score the answers, apply any proctoring penalties and build the report. For the coach, each attempt is scored by topic, so one try can be compared with the next.</p>
  <h3>Keeping it running</h3>
  <p>More than 27 services sit behind one API gateway, which checks the person, their role and their organisation on every request. Busy services scale out automatically as traffic rises. A failed job is retried, and one that keeps failing is moved to a dead-letter queue.</p>
  <h3>Around the conversation</h3>
  <p>The platform also sends WhatsApp and email notifications, takes payments through Razorpay, and has analytics dashboards in Metabase.</p>`,
  'dev-agents': `<h3>Planning a fix</h3>
  ${steps([['Describe the bug', 'Developer', 'A paragraph in natural language'], ['Pull out the clues', 'Small model', 'Who, where and what the error said'], ['Trace the code', 'Agent', 'It can read, but has no tool that writes'], ['Check the plan', 'Code', 'Every quoted line has to be there'], ['Make the fix', 'Developer', 'With the cause and evidence in hand']])}
  <p>The agent starts from what's already known: the code behind the failing endpoint, the clues, and earlier plans for the same service. It writes down a hypothesis, then looks for the lines that confirm it. When the code says otherwise, it drops the idea and forms another. The finished plan gives the root cause, the evidence, the files to change and the risks.</p>
  <p>Models can hallucinate code, so a deterministic check opens every file a plan mentions and compares each line and quote. A plan that fails goes back to the agent with the list of problems. Each run has a cost cap.</p>
  <h3>Testing a feature</h3>
  ${steps([['Share the change', 'Developer', 'Links to the pull requests'], ['Plan the tests', 'Agent', 'The developer corrects it in the chat'], ['Approve the plan', 'Developer', 'Nothing runs before this'], ['Run each case', 'Agent', 'On staging or a cloned repo'], ['Judge the result', 'Second model call', 'From the evidence, not the tester']])}
  <p><b>In a browser,</b> it clicks through the app on staging. The harness signs in first, so the model never sees a password. If the agent goes in circles, the harness searches the code for how to reach the screen and tells it.</p>
  <p><b>Through the API,</b> it sends real requests to staging and checks what comes back.</p>
  <p><b>As unit tests,</b> up to four agents work in parallel, each on its own file. A failing test gets a repair step. If it has found a real bug, it's kept and marked as one.</p>
  <p>A browser or API case passes only if every expected result was seen. Each browser run is saved as a Playwright script that a developer can replay, and a failed check can go straight to the bug agent.</p>`,
  network: `<p>A request from a browser stops at the load balancer, which passes it to a service inside. When a service calls MongoDB Atlas, Redis or OpenAI, the call leaves through a self-hosted VPN with a static IP.</p>
  ${network}
  <h3>Nothing to connect to from outside</h3>
  <p>A private subnet has no route in from the internet. Someone who learns a database's address, or even its password, still can't connect to it from outside.</p>
  <h3>One front door</h3>
  <p>Services don't open ports of their own. They can be reached only from inside the cluster or through a shared load balancer, which turns plain HTTP into HTTPS and runs health checks.</p>
  <h3>Rules between machines</h3>
  <p>Security groups decide which machines can connect to each other, and on which ports.</p>
  <h3>One VPN on the way out</h3>
  <p>MongoDB Atlas, Redis and OpenAI run outside the network, so a leaked key would normally work from anywhere. Here it works only from the VPN's IP.</p>`,
  'sign-in': `<p>The browser holds the cookie and sends it with every request. The gateway checks it, then tells the service inside who is asking.</p>
  ${signIn}
  <h3>Keeping the token out of reach</h3>
  <p>The JWT lives in an HttpOnly cookie. The page's own code never sees it, so a script injected through an XSS hole has nothing to steal. The token never appears in a link either, so it can't end up in a browser's history or a log.</p>
  <h3>Making the cookie safe</h3>
  <p>The cookie is marked SameSite, so a browser sends it only with requests from the product's own site. That blocks CSRF attacks. To make it work, the API gateway runs on the product's own domain. It also refuses any change that comes from an address it doesn't know.</p>
  <h3>Moving between apps</h3>
  <p>Skill IQ is several web apps. When someone moves to another one, that app swaps a short-lived, one-time code for its own cookie. Partner systems sign requests with their own private key, so neither side has to share a secret.</p>
  <h3>Signing out</h3>
  <p>Signing out revokes the session on the server, not just in the browser, so a copied token stops working.</p>
  <h3>Beyond sign-in</h3>
  <p>The API accepts calls only from approved sites, uploaded files are checked by their content and not their name, and the web apps have a content security policy.</p>`,
};
work.forEach((w, i) => {
  const next = work[(i + 1) % work.length], d = detail[w.id];
  const explains = w.id === 'harness' || w.id === 'skilliq'; // these pictures show how it works, so they get the full width
  const can = !d.can ? '' : `<h2>${d.head}</h2>
  ${Array.isArray(d.can) ? `<ul class="can">${items(d.can)}</ul>` : `<div class="pair">${Object.entries(d.can).map(([k, v]) => `<div><h3>${k}</h3><ul class="can">${items(v)}</ul></div>`).join('')}</div>`}`;
  writeFileSync(`${out}/${w.id}.html`, page({
    title: `${w.title}, by Manche Umesh`, desc: w.line,
    body: `
<main class="case${explains ? '' : ' duo'}">
  <div class="lead"><h1>${w.title}</h1>${d.sum}${visit(w)}</div>
  <div class="stage">${w.id === 'harness' ? `<p class="runs">${runs.map(([i, b]) => `<button type="button" data-run="${i}">${b}</button>`).join('')}</p>` : ''}<div class="art ${w.id}"${explains ? '' : ' aria-hidden="true"'}>${w.art}</div></div>
  <article>
  <h2 id="how">How it works</h2>
  ${how[w.id]}
  ${can}
  <p class="with"><b>Built with</b> ${d.used.map(([, v]) => v).join(', ')}</p>
  </article>
  <a class="next" href="${next.id}.html"><span>Next</span><strong>${next.title}</strong></a>
</main>`,
  }));
});
