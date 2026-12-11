/* Merudha — Trail page: jump links and notes switch the views demo */
(() => {
  'use strict';
  const { $, $$ } = window.Merudha;
  const demo = $('[data-views-demo]');
  if (!demo) return;
  const notes = $$('.vnote');

  const go = (view) => {
    const tab = $(`.tabs button[data-view="${view}"]`, demo);
    if (tab) tab.click();
  };
  const markNotes = () => {
    const on = $('.tabs button.is-on', demo)?.dataset.view;
    notes.forEach((n) => n.classList.toggle('is-on', n.dataset.goto === on));
  };

  $$('[data-goto]').forEach((el) => el.addEventListener('click', () => { go(el.dataset.goto); setTimeout(markNotes, 0); }));
  demo.addEventListener('click', () => setTimeout(markNotes, 0));
  markNotes();
})();
