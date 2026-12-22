// Night mode switch. Follows the system setting until the visitor picks one.
(() => {
  const root = document.documentElement, btn = document.getElementById('theme');
  const saved = () => { try { return localStorage.getItem('theme'); } catch { return null; } };
  const apply = (t) => { root.dataset.theme = t; btn.setAttribute('aria-pressed', t === 'dark'); };
  btn.addEventListener('click', () => {
    const t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', t); } catch {}
    apply(t);
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!saved()) apply(e.matches ? 'dark' : 'light');
  });
  apply(root.dataset.theme);
  btn.hidden = false;
})();
