'use strict';

{
  const choices = document.querySelector('.war-language-switch');
  const article = choices?.closest('.archive');
  const heading = article?.querySelector('.page__title');
  const map = article?.querySelector('.war-map-preview');
  const frame = map?.querySelector('iframe');
  const original = article?.querySelector('.war-map-history img');
  if (frame && heading && original) {
    const russian = {
      heading: heading.textContent,
      title: document.title,
      frameSource: frame.getAttribute('src'),
      frameTitle: frame.title,
      mapLabel: map.getAttribute('aria-label'),
      imageTitle: original.title,
      imageAlt: original.alt,
    };
    const english = {
      heading: 'Character map of Leo Tolstoy’s War and Peace',
      title: 'War and Peace character map — Yaroslav Golubev',
      frameSource: '/assets/war-and-peace/map-en.html',
      frameTitle: 'Interactive character map of War and Peace',
      mapLabel: 'Character map',
      imageTitle: 'The original War and Peace character map',
      imageAlt: 'The original 2013 character and relationship diagram, in Russian.',
    };
    let language = 'ru';
    article.lang = language;

    // Reserve room for the longer of the two headings, so the map does not move when the language changes.
    const reserveHeadingHeight = () => {
      const current = heading.textContent;
      heading.style.minHeight = '';
      const heights = [russian.heading, english.heading].map(text => {
        heading.textContent = text;
        return heading.getBoundingClientRect().height;
      });
      heading.textContent = current;
      heading.style.minHeight = `${Math.max(...heights)}px`;
    };
    reserveHeadingHeight();
    window.addEventListener('resize', reserveHeadingHeight);
    document.fonts?.ready.then(reserveHeadingHeight);

    choices.addEventListener('click', event => {
      const next = event.target.closest('button[data-war-language]')?.dataset.warLanguage;
      if (!next || next === language) return;
      language = next;
      const copy = next === 'en' ? english : russian;
      heading.textContent = copy.heading;
      article.lang = next;
      document.documentElement.lang = next;
      document.title = copy.title;
      original.title = copy.imageTitle;
      original.alt = copy.imageAlt;
      map.setAttribute('aria-label', copy.mapLabel);
      frame.title = copy.frameTitle;
      for (const part of article.querySelectorAll('[data-war-copy]')) part.hidden = part.dataset.warCopy !== next;
      for (const button of choices.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', String(button.dataset.warLanguage === next));
      }
      const selected = frame.contentWindow?.location.hash || '';
      frame.src = copy.frameSource + selected;
    });
  }
}
