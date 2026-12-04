(() => {
  const tabs = [...document.querySelectorAll('[data-code-tab]')];
  const panels = [...document.querySelectorAll('[data-code-panel]')];
  if (!tabs.length || !panels.length) return;

  function activate(tab) {
    const id = tab.dataset.codeTab;
    tabs.forEach(item => {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
    });
    panels.forEach(panel => {
      const active = panel.dataset.codePanel === id;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
      tabs[next].focus();
      activate(tabs[next]);
    });
  });
  activate(tabs.find(tab => tab.classList.contains('is-active')) || tabs[0]);
})();
