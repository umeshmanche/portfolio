// The pictures inside the project pages. Each has a wide and a narrow drawing; the CSS shows the one that fits.
const tip = id => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="${id === 'a' ? 8 : 7}" markerHeight="${id === 'a' ? 8 : 7}" orient="auto"><path class="tip" d="M0 0.5L10 5L0 9.5z"/></marker></defs>`;
const svg = (wide, w, h, inner) => `<svg class="${wide ? 'wide' : 'narrow'}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="cap">${tip(wide ? 'a' : 'b')}${inner}</svg>`;
const lines = (x, y, t, c = '') => t.split('|').map((l, i, a) => `<text x="${x}" y="${y - 17 * (a.length - 1 - i)}"${c}>${l}</text>`).join('');
const figure = (wide, narrow, cap) => `<figure>${wide}${narrow}<figcaption id="cap">${cap}</figcaption></figure>`;

// A sequence: lanes [x, name, from, to], messages [from, to, y, words, middle of the words], pills [x, y, width, words].
const seq = (wide, w, h, { lanes, loop, msgs, pills }) => svg(wide, w, h, [
  `<path class="life" d="${lanes.map(([x, , a, b]) => `M${x} ${a}V${b}`).join('')}"/>`,
  `<rect class="loop" x="${loop[0]}" y="${loop[1]}" width="${loop[2]}" height="${loop[3]}" rx="${wide ? 18 : 14}"/>`,
  `<g class="heads">${lanes.map(([x, n], i) => (wide || (i && i < lanes.length - 1) ? `<text x="${x}" y="${wide ? 18 : 14}">${n}</text>` : `<text x="${i ? w : 0}" y="14" class="${i ? 'e' : 's'}">${n}</text>`)).join('')}</g>`,
  `<text class="lab" x="${loop[4]}" y="${loop[1] + (wide ? 26 : 22)}">${loop[5]}</text>`,
  `<g class="step">${pills.map(([x, y, pw, t]) => `<rect x="${x - pw / 2}" y="${y}" width="${pw}" height="${wide ? 34 : 30}" rx="17"/><text x="${x}" y="${y + (wide ? 22.5 : 19.5)}">${t}</text>`).join('')}</g>`,
  `<g class="msg">${msgs.map(([a, b, y, t, at]) => `<path d="M${a} ${y}H${b + (b > a ? -2 : 2)}"/>${lines(at ?? (a + b) / 2, y - 10, t)}`).join('')}</g>`,
].join(''));

export const signIn = figure(
  seq(true, 960, 486, {
    lanes: [[70, 'Browser', 34, 426], [480, 'API gateway', 34, 474], [880, 'Services', 34, 358]],
    loop: [30, 148, 900, 224, 92, 'Every request after that'],
    pills: [[480, 230, 216, 'Checks session and role'], [480, 428, 184, 'Cancels the session']],
    msgs: [[70, 480, 76, 'Email and password'], [480, 70, 120, 'An HttpOnly cookie'], [70, 480, 214, 'Request, with the cookie'], [480, 880, 304, 'Request, with who it came from'], [880, 480, 346, 'Response'], [480, 70, 346, 'Response'], [70, 480, 412, 'Signs out']],
  }),
  seq(false, 340, 446, {
    lanes: [[26, 'Browser', 28, 396], [170, 'Gateway', 28, 438], [314, 'Services', 28, 340]],
    loop: [6, 128, 328, 220, 40, 'Every request after that'],
    pills: [[170, 216, 92, 'Checks it'], [170, 398, 130, 'Cancels session']],
    msgs: [[26, 170, 68, 'Email and password'], [170, 26, 114, 'HttpOnly|cookie'], [26, 170, 204, 'Request, with|the cookie'], [170, 314, 290, 'Request, with|who it came from'], [314, 170, 330, 'Response'], [170, 26, 330, 'Response'], [26, 170, 384, 'Signs out']],
  }),
  "One session, from signing in to signing out.");

// The network: boxes on the wall are the only ways through it.
const box = (x, y, w, h, t, c = '') => `<g class="box ${c}"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 3}"/><text x="${x}" y="${y + 5}">${t}</text></g>`;
const cross = (x, y) => `<path class="stop" d="M${x - 8} ${y - 8}l16 16M${x + 8} ${y - 8}l-16 16"/>`;
export const network = figure(
  svg(true, 960, 380, `<rect class="zone" x="300" y="30" width="390" height="330" rx="28"/><text class="big" x="505" y="66">Private subnets</text>
    <g class="msg"><path d="M130 140H223"/><path d="M375 140H428"/><path d="M582 140H613"/><path d="M507 168V256"/><path d="M765 140L828 82"/><path d="M765 140H828"/><path d="M765 140L828 198"/><path class="cut" d="M130 285H282"/></g>
    ${box(70, 140, 120, 52, 'People')}${box(300, 140, 150, 56, 'Load balancer', 'gate')}${box(505, 140, 150, 56, 'Services')}${box(505, 285, 150, 56, 'Databases')}${box(690, 140, 150, 56, 'VPN, one IP', 'gate')}${box(70, 285, 120, 52, 'Direct access')}
    ${cross(300, 285)}<text class="s" x="838" y="87">MongoDB Atlas</text><text class="s" x="838" y="145">Redis</text><text class="s" x="838" y="203">OpenAI</text>`),
  svg(false, 340, 440, `<rect class="zone" x="14" y="100" width="312" height="240" rx="22"/><text class="big" x="244" y="142">Private subnets</text>
    <g class="msg"><path d="M100 44V78"/><path d="M100 120V198"/><path d="M155 220H183"/><path d="M100 242V318"/><path d="M100 360L62 404"/><path d="M100 360L176 404"/><path d="M100 360L262 404"/><path class="cut" d="M256 44V86"/></g>
    ${box(100, 24, 100, 40, 'People')}${box(256, 24, 112, 40, 'Direct access')}${box(100, 100, 130, 40, 'Load balancer', 'gate')}${box(100, 220, 110, 44, 'Services')}${box(240, 220, 110, 44, 'Databases')}${box(100, 340, 130, 40, 'VPN, one IP', 'gate')}
    ${cross(256, 100)}<text class="s" x="0" y="424">MongoDB Atlas</text><text x="180" y="424">Redis</text><text x="270" y="424">OpenAI</text>`),
  'What gets in, what goes out and what is blocked.');

// Steps in a row, or down the page on a phone. A ring is a person, a dot is a machine.
export const steps = list => `<ol class="steps">${list.map(([b, who, t]) => `<li${who === 'Developer' || who === 'Person' ? ' class="p"' : ''}><b>${b}</b><i>${who}</i><span>${t}</span></li>`).join('')}</ol>`;

// Skill IQ's own picture: two products on one engine. The interviewer ends in a report, the coach goes round again.
const wave = `<svg class="wv" viewBox="0 0 108 28" aria-hidden="true">${[10, 20, 14, 24, 12, 26, 16, 22, 8, 18, 24, 12].map((h, i) => `<path class="wave" style="--i:${i}" d="M${5 + 9 * i} ${14 - h / 2}v${h}"/>`).join('')}</svg>`;
const side = (c, name, what, talks, who, result) => `<div class="side ${c}">
  <p class="nm"><b>${name}</b>${what}</p>
  <ul class="kinds">${talks.map(([t], n) => `<li style="--n:${n}">${t}</li>`).join('')}</ul>
  <div class="say">${talks.map(([, s, q], n) => `<p style="--n:${n}"><i>${s}</i>${q}</p>`).join('')}</div>
  <p class="ans">${who}${wave}</p>
  <div class="res">${result}</div></div>`;
export const iq = `<div class="iq">${side('in', 'AI Interviewer', 'Runs any kind of interview', [
  ['Hiring', 'The AI asks', 'Tell me about a service you had to scale.'],
  ['Visa', 'The AI asks', 'Why did you choose this course?'],
  ['Case study', 'The AI asks', 'Sales fell last quarter. Where do you start?'],
], 'Candidate', `<p class="rh"><b>Report</b><svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="14"/><path d="M8 14.500l4 4 8-9"/></svg></p>
    ${[['Communication', 84], ['Reasoning', 66], ['Knowledge', 75]].map(([t, v]) => `<p class="mk"><span>${t}</span><i style="--w:${v}%"></i></p>`).join('')}
    <p class="ft">Then a person decides</p>`)}${side('co', 'AI Coach', 'Trains employees through role-play', [
  ['Sales pitch', 'The AI plays a customer', 'Another company is cheaper. Why choose you?'],
  ['Complaint', 'The AI plays a customer', 'This is the third time I have called.'],
  ['Patient care', 'The AI plays a patient', 'Why do I need another blood test?'],
], 'Employee', `<p class="rh"><b>Progress</b></p>
    <div class="tries"><u>Ready</u>${[['1st try', 34], ['2nd try', 56], ['3rd try', 88]].map(([t, v]) => `<p><i style="--h:${v}%"></i><span>${t}</span></p>`).join('')}</div>
    <p class="ft"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16.500 10a6.500 6.500 0 1 1-2-4.700M15 2v3.800h-3.800"/></svg>Feedback, then another try</p>`)}
  <div class="base"><b>One platform, many possibilities</b><ol><li>Asks</li><li>Listens</li><li>Follows up</li><li>Scores</li></ol></div></div>`.replace(/(\.\d)00/g, '$1');
