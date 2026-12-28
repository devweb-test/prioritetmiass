(function () {
  'use strict';
  const page = document.querySelector('.ac-page');
  if (!page) return;
  const filters = page.querySelector('#ac-filter-controls');
  if (!filters) return;
  const controls = Array.from(page.querySelectorAll('select[data-filter-attribute]'));
  const cards = Array.from(page.querySelectorAll('.ac-card'));
  const reset = page.querySelector('#ac-reset');
  const empty = page.querySelector('#ac-empty');
  function render() {
    let matches = 0;
    cards.forEach(function (card) {
      const visible = controls.every(function (field) {
        return !field.value || card.dataset[field.dataset.filterAttribute] === field.value;
      });
      card.hidden = !visible;
      if (visible) matches++;
    });
    empty.hidden = matches > 0;
    reset.disabled = controls.every(function (field) { return !field.value; });
  }
  controls.forEach(function (field) { field.addEventListener('change', render); });
  reset.addEventListener('click', function () {
    controls.forEach(function (field) { field.value = ''; });
    render();
  });
  filters.hidden = false;
  render();
})();
