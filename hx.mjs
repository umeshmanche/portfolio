// The harness picture. Dark side: the agent loop, with the model's context in the middle. Light side: the tools repo.
// Most tools stay in the bucket; only the ones a question needs move into the context.
// The markup shows a finished run, so it still makes sense without JavaScript. harness.js plays it.
const icons = {
  data: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
  code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>',
  doc: '<path d="M6 3h8l5 5v13H6zM14 3v5h5"/>',
  chart: '<path d="M5 20v-8M12 20V5M19 20v-6"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  pen: '<path d="M4 20l1-4L16 5l3 3L8 19z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c4 4 4 14 0 18M12 3c-4 4-4 14 0 18"/>',
  mail: '<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>',
  image: '<path d="M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4"/>',
  table: '<path d="M4 5h16v14H4zM4 10h16M4 14.5h16M10 5v14"/>',
  slides: '<path d="M3 5h18v11H3zM12 16v4M8 20h8"/>',
  chat: '<path d="M4 5h16v11h-9l-4 4v-4H4z"/>',
  pulse: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
  calendar: '<path d="M4 6h16v14H4zM4 10.5h16M8 3v4M16 3v4"/>',
  folder: '<path d="M3 6h6l2 2h10v11H3z"/>',
  lock: '<path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>',
  bell: '<path d="M6 17v-6a6 6 0 0 1 12 0v6l1.5 2h-15zM10.5 21.5h3"/>',
  people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.5-6 6-6s6 2.5 6 6M16 5.2a3.2 3.2 0 0 1 0 5.8M18 14.5c2 .8 3 2.8 3 5.5"/>',
  key: '<circle cx="8" cy="15" r="4.5"/><path d="M11.2 11.8L20 3M16 7l3 3"/>',
  pin: '<path d="M12 21c-4.5-5-6.5-8-6.5-11a6.5 6.5 0 0 1 13 0c0 3-2 6-6.5 11z"/><circle cx="12" cy="10" r="2.2"/>',
  card: '<path d="M3 6h18v12H3zM3 10.5h18M6.5 15h4"/>',
  shield: '<path d="M12 3l7.5 3v5.5c0 4.5-3 7.7-7.5 9.5-4.5-1.8-7.5-5-7.5-9.5V6zM8.5 12l2.5 2.5 4.5-5"/>',
  approve: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.8 2.7-6.3 6.5-6.3 1.5 0 2.8.4 3.9 1.1M14.5 18l2.5 2.5 4.5-5"/>',
};
// Where each tool lies in the bucket: x, y and tilt come from a small physics run, so they rest on each other.
// w, m and d are the light, middle and dark tile colours; the last one is the tool the builder adds.
const pile = [
  ['mail', 'm', 267.2, 205, 0], ['card', 'd', 330.6, 205, 0], ['key', 'm', 147.3, 205, 0], ['folder', 'w', 207.3, 190, 0], ['pen', 'd', 83.1, 198.7, -8], ['chat', 'w', 394.1, 205, 0],
  ['pulse', 'm', 73.6, 131, -8], ['chart', 'w', 275.9, 142.7, 0], ['image', 'd', 135.5, 143.7, 0], ['lock', 'm', 402.8, 142.7, 0], ['pin', 'm', 195.4, 128.7, 0], ['people', 'd', 339.3, 142.7, 0],
  ['code', 'w', 348, 80.4, 0], ['web', 'w', 239.5, 79.4, 40], ['table', 'm', 289.7, 42.8, 38], ['bell', 'd', 411.5, 80.3, 0], ['doc', 'w', 129.4, 80.8, 0], ['slides', 'm', 184.8, 44.6, -29],
  ['calendar', 'n', 365.6, 20.5, 3],
];
const loaded = ['table', 'slides'];
const face = k => `<rect x="-31" y="-31" width="62" height="62" rx="16"/><g transform="scale(1.3) translate(-12 -12)">${icons[k]}</g>`;
const tile = (k, c, extra = '') => `<svg class="hx-t ${c}" viewBox="-31 -31 62 62"${extra}>${face(k)}</svg>`;
const lying = ([k, c, x, y, a]) => `<g class="hx-t ${c}${loaded.includes(k) ? ' gone' : ''}" data-t="${k}" data-a="${a}" transform="translate(${x} ${y}) rotate(${a})">${face(k)}</g>`;
const node = (x, y, w, p, label) => `<g class="hx-node" data-p="${p}"><rect x="${x - w / 2}" y="${y - 19}" width="${w}" height="38" rx="19"/><text x="${x}" y="${y + 5.5}">${label}</text></g>`;
const files = [['answer', 'Answer'], ['slides', 'Slides'], ['pdf', 'PDF'], ['doc', 'Document'], ['sheet', 'Spreadsheet'], ['csv', 'CSV']];
const steps = [['chat', 'Describe', 'Developer', 'w'], ['pen', 'Write', 'Harness', 'd'], ['shield', 'Check', 'Harness', 'd'], ['approve', 'Approve', 'Developer', 'w']];

export const hx = `<div class="hx done" data-hx>
  <div class="hx-loop">
    <p class="hx-h"><b>The harness</b><span>Runs the loop and controls access, approvals and cost</span></p>
    <p class="hx-q"><b>Someone asks</b><i class="hx-file"><svg viewBox="0 0 24 24"><path d="M20 11.5l-8 8a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7L9.8 17a1.6 1.6 0 0 1-2.3-2.3l7.5-7.5"/></svg>numbers.xlsx</i><span>Turn this spreadsheet into slides</span></p>
    <div class="hx-ring">
      <svg viewBox="0 0 340 290"><circle class="hx-track" cx="170" cy="152" r="116"/><circle class="hx-arc" cx="170" cy="152" r="116" pathLength="360"/>${node(170, 36, 92, 0, 'Decide')}${node(272, 208, 106, 1, 'Use a tool')}${node(68, 208, 114, 2, 'Read result')}</svg>
      <div class="hx-now">
        <b>Model's context</b>
        <div class="hx-tray">${tile('data', 'm', ' data-core="data"')}${tile('clock', 'm', ' data-core="clock"')}${tile('search', 'm', ' data-core="search"')}${loaded.map(k => `<div class="hx-slot">${tile(k, 'w')}</div>`).join('')}</div>
        <p>Slides ready</p>
      </div>
    </div>
    <div class="hx-out"><b>Hands back</b><ul>${files.map(([k, l]) => `<li data-o="${k}"${k === 'slides' ? ' class="on"' : ''}>${l}</li>`).join('')}</ul></div>
  </div>
  <div class="hx-side">
    <span class="hx-seam">MCP</span>
    <p class="hx-h"><b>The tool builder</b><span>Turns a developer's request into a pull request</span></p>
    <ol class="hx-build">${steps.map(([k, l, who, c]) => `<li><b>${l}</b><span>${who}</span>${tile(k, c)}</li>`).join('')}</ol>
    <p class="hx-h hx-h2"><b>The tool bucket</b><span>A separate repo. The <em>${tile('search', 'm')}tool finder</em> loads only what a question needs</span></p>
    <svg class="hx-bucket" viewBox="0 -16 480 264">
      <path class="hx-back" d="M18 -8L50.5 218Q53 240.5 75 240.5H405Q427 240.5 429.5 218L462 -8Z"/>
      <g class="hx-pile">${pile.map(lying).join('')}</g>
      <path class="hx-line" d="M5 -8H18L50.5 218Q53 240.5 75 240.5H405Q427 240.5 429.5 218L462 -8H475"/>
    </svg>
  </div>
</div>`;
export const runs = [['0', 'Make slides from a file'], ['1', 'Find a fault'], ['2', 'Build a new tool'], ['4', 'Write a PDF report']];
