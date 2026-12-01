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

/* Work packages appear in narration order; the last click returns focus to WP1. */
(() => {
  const apply = (section, step, instant = false) => {
    section.classList.toggle('research-instant', instant);
    section.classList.toggle('research-focus-recursion', step === 5);
    section.classList.toggle('research-recursion-expanded', step >= 1);
    section.querySelectorAll('[data-research-step]').forEach(el => {
      el.classList.toggle('research-shown', Number(el.dataset.researchStep) <= step);
    });
  };
  Deck.demo('research-wps', {
    reset: ctx => apply(ctx.section, 0, true),
    beats: Array.from({ length: 5 }, (_, i) => (ctx, instant) => apply(ctx.section, i + 1, instant)),
  });
})();
