// Clicking a project opens its short version here. The address changes too, so the back button closes it and it can be shared.
const sheets = new Map([...document.querySelectorAll('.sheet')].map(d => [d.id.slice(2), d]));
const wanted = () => sheets.get(location.hash.slice(1));
let opened = false; // opened from this page, so closing can go back
const sync = () => {
  const want = wanted();
  sheets.forEach(d => { if (d !== want && d.open) d.close(); });
  if (want && !want.open) { want.showModal(); want.scrollTop = 0; }
};
const leave = () => { if (!wanted()) return; if (opened) { opened = false; history.back(); } else { history.replaceState(null, '', location.pathname); sync(); } };
document.querySelectorAll('[data-open]').forEach(a => a.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; // a new tab still gets the full page
  e.preventDefault(); opened = true; history.pushState(null, '', `#${a.dataset.open}`); sync();
}));
sheets.forEach(d => {
  d.addEventListener('close', leave);
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.querySelector('.x').addEventListener('click', () => d.close());
});
addEventListener('popstate', sync); addEventListener('hashchange', sync); sync();
