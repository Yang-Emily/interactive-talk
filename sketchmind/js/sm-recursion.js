/* Load the live prototype on demand; return slide keyboard control on pointer exit. */
(() => {
  const frame = document.querySelector('.rec-demo-frame');
  const iframe = frame?.querySelector('iframe');
  if (!iframe) return;
  const load = () => {
    if (frame.closest('.slide').classList.contains('active') && !iframe.getAttribute('src')) {
      iframe.src = iframe.dataset.src;
    }
  };
  frame.addEventListener('mouseleave', () => {
    if (document.activeElement === iframe) {
      iframe.blur();
      window.focus();
    }
  });
  document.addEventListener('deck:sync', load);
  load();
})();
