(() => {
const form = document.querySelector('form');
const out = form.querySelector('output');
const state = document.querySelector('#state');
const query = document.querySelector('#query');
const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const rows = Array.from(document.querySelectorAll('[data-doc]'));
function update() {
  const words = fold(query.value.trim()).split(/\s+/);
  let hits = 0;
  for (const row of rows) {
    const text = fold(Array.from(row.children, node => node.textContent).join(' '));
    row.hidden = (state.value !== 'all' && state.value !== row.dataset.doc)
      || !words.every(word => text.includes(word));
    if (!row.hidden) hits++;
  }
  out.textContent = hits ? out.dataset.hit + ' · ' + hits : out.dataset.none;
}
form.addEventListener('input', update);
form.addEventListener('submit', event => { event.preventDefault(); update(); });
form.addEventListener('reset', () => requestAnimationFrame(update));
update();
form.hidden = false;
})();
