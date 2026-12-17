/* A team card, or a link such as solutions.html#studios, opens that team's tab */
(() => {
  const tab = k => document.getElementById('t-' + k);
  document.querySelectorAll('[data-open]').forEach(a =>
    a.addEventListener('click', () => tab(a.dataset.open)?.click()));
  const fromHash = () => {
    const t = tab(location.hash.slice(1));
    if (!t) return;
    t.click();
    document.getElementById('views').scrollIntoView();
  };
  addEventListener('hashchange', fromHash);
  addEventListener('load', fromHash);
})();
