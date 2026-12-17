'use strict';

{
  const summary = document.querySelector('[data-career-tabs]');
  const tabList = summary?.querySelector('[role="tablist"]');
  const tabs = tabList ? Array.from(tabList.querySelectorAll('[role="tab"]')) : [];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

  if (tabs.length && panels.every(Boolean)) {
    const select = active => {
      tabs.forEach((tab, index) => {
        const selected = index === active;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[index].hidden = !selected;
      });
    };

    panels.forEach((panel, index) => {
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tabs[index].id);
      panel.querySelector('.career-summary__title').hidden = true;
      panel.tabIndex = 0;
    });

    tabList.addEventListener('click', event => {
      const index = tabs.indexOf(event.target.closest('[role="tab"]'));
      if (index !== -1) select(index);
    });

    tabList.addEventListener('keydown', event => {
      const index = tabs.indexOf(event.target);
      if (index === -1) return;

      let next;
      switch (event.key) {
        case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break;
        case 'ArrowRight': next = (index + 1) % tabs.length; break;
        case 'Home': next = 0; break;
        case 'End': next = tabs.length - 1; break;
        default: return;
      }

      event.preventDefault();
      select(next);
      tabs[next].focus();
    });

    select(0);
    tabList.hidden = false;
  }
}
