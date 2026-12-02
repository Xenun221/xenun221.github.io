'use strict';

const filters = document.querySelector('#filters');
const search = document.querySelector('#search');
const results = document.querySelector('#results');
const empty = document.querySelector('#empty');
const cards = [...document.querySelectorAll('#cards .card')];
const buttons = [...filters.querySelectorAll('button')];
const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
let category = 'Todos';

function render() {
  const terms = normalize(search.value).split(/\s+/).filter(Boolean);
  let count = 0;
  for (const card of cards) {
    const matches = (category === 'Todos' || card.dataset.cat === category) &&
      terms.every(term => normalize(card.dataset.key).includes(term));
    card.hidden = !matches;
    if (matches) count++;
  }
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.cat === category));
  results.textContent = `${count} ${count === 1 ? 'entrada' : 'entradas'} no catálogo`;
  empty.hidden = count !== 0;
}

filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-cat]');
  if (button) {
    category = button.dataset.cat;
    render();
  }
});
search.addEventListener('input', render);
document.querySelector('#clear').addEventListener('click', () => {
  search.value = '';
  category = 'Todos';
  render();
  search.focus();
});
render();

// Filtro de ferramentas
const toolFilters = document.querySelector('#tool-filters');
if (toolFilters) {
  const toolCards = [...document.querySelectorAll('#tools .tool')];
  toolFilters.addEventListener('click', event => {
    const button = event.target.closest('button[data-tool]');
    if (!button) return;
    const group = button.dataset.tool;
    for (const b of toolFilters.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b === button));
    for (const card of toolCards) card.hidden = !(group === 'Todos' || card.dataset.group === group);
  });
}
// Imprimir só o currículo
const printCv = document.querySelector('#print-cv');
if (printCv) {
  printCv.addEventListener('click', () => {
    document.body.classList.add('cv-print');
    window.print();
  });
  window.addEventListener('afterprint', () => document.body.classList.remove('cv-print'));
}
