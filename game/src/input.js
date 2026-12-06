'use strict';

function bindKeys({ tile, confirm, clear, showRules, rulesOpen, playing }) {
  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || rulesOpen()) return;
    if (event.repeat) {
      if (event.key === 'Enter' && playing()) event.preventDefault();
      return;
    }

    if (event.key === '?') {
      event.preventDefault();
      showRules();
      return;
    }
    if (event.key === 'Enter') {
      const button = event.target.closest?.('button');
      if (button && !button.hasAttribute('data-index')) return;
      event.preventDefault();
      confirm();
      return;
    }
    if (!playing()) return;
    if (/^[0-9]$/.test(event.key)) {
      event.preventDefault();
      tile(event.key === '0' ? 9 : Number(event.key) - 1);
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      clear();
    }
  });
}
