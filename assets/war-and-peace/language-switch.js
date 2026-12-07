'use strict';

{
  const choices = document.querySelector('.war-language-switch');
  const article = choices?.closest('.archive');
  const map = article?.querySelector('.war-map-preview');
  const frame = map?.querySelector('iframe');
  const original = article?.querySelector('.war-map-history img');
  if (frame && original) {
    const russian = {
      title: document.title,
      frameSource: frame.getAttribute('src'),
      frameTitle: frame.title,
      mapLabel: map.getAttribute('aria-label'),
      imageTitle: original.title,
      imageAlt: original.alt,
    };
    const english = {
      title: 'War and Peace character map — Yaroslav Golubev',
      frameSource: '/assets/war-and-peace/map-en.html',
      frameTitle: 'Interactive character map of War and Peace',
      mapLabel: 'Character map',
      imageTitle: 'The original War and Peace character map',
      imageAlt: 'The original 2013 character and relationship diagram, in Russian.',
    };
    let language = 'ru';
    article.lang = language;

    const show = next => {
      language = next;
      const copy = next === 'en' ? english : russian;
      article.lang = next;
      document.documentElement.lang = next;
      document.title = copy.title;
      original.title = copy.imageTitle;
      original.alt = copy.imageAlt;
      map.setAttribute('aria-label', copy.mapLabel);
      frame.title = copy.frameTitle;
      for (const part of article.querySelectorAll('[data-lang-copy]')) part.hidden = part.dataset.langCopy !== next;
      for (const button of choices.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', String(button.dataset.warLanguage === next));
      }
      // Keep the selected character when the map is reloaded in the other language.
      let selected = '';
      try {
        selected = frame.contentWindow?.location.hash || '';
      } catch {}
      frame.src = copy.frameSource + selected;
    };

    // ?lang=en opens the English version, so it can be linked to directly.
    if (new URLSearchParams(location.search).get('lang') === 'en') show('en');

    choices.addEventListener('click', event => {
      const next = event.target.closest('button[data-war-language]')?.dataset.warLanguage;
      if (!next || next === language) return;
      show(next);
      const address = new URL(location.href);
      if (next === 'en') address.searchParams.set('lang', 'en');
      else address.searchParams.delete('lang');
      history.replaceState(history.state, '', address);
    });
  }
}
