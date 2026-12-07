---
layout: archive
title: 'Схема героев романа «Война и мир»'
title_en: 'Character map of Leo Tolstoy’s War and Peace'
seo_title: 'Схема героев «Войны и мира» · War and Peace character map'
description: 'Схема (карта) героев романа Л. Н. Толстого «Война и мир»: все персонажи и связи между ними на одной большой схеме.'
seo_description: 'Схема (карта) героев романа Л. Н. Толстого «Война и мир»: все персонажи и связи между ними на одной большой схеме. An interactive map of all the characters in Leo Tolstoy’s War and Peace and how they are connected.'
locale_alternates: [en_US]
og_image: /images/war_and_peace_og.jpg
permalink: /war_and_peace/
language: ru
author_profile: true
---

{% include base_path %}

<div class="war-page-controls">
  <p class="war-copy-stack"><i data-lang-copy="ru">Внимание: на схеме есть спойлеры!</i><i data-lang-copy="en" lang="en" hidden>Warning: the map contains spoilers!</i></p>
  <div class="war-language-switch" role="group" aria-label="Язык страницы / Page language">
    <button type="button" data-war-language="ru" lang="ru" aria-pressed="true">Русский</button>
    <button type="button" data-war-language="en" lang="en" aria-pressed="false">English</button>
  </div>
</div>

<div class="war-copy-stack">
<p data-lang-copy="ru">Двигайте и приближайте карту, нажмите на персонажа, чтобы увидеть его связи, а кнопка «<em>Подробные описания связей</em>» объяснит каждую. <span class="war-wide-only">Удобнее смотреть на весь экран.</span><span class="war-narrow-only">На телефоне карта тоже работает и разворачивается на весь экран, но удобнее всего смотреть её на компьютере.</span></p>
<p data-lang-copy="en" lang="en" hidden>Drag and zoom the map, select a character to see their connections, and use <em>Relationship details</em> for an explanation of each one. <span class="war-wide-only">The map is easiest to explore in the expanded view.</span><span class="war-narrow-only">It works on phones too and can be expanded to full screen, but the map is best explored on a computer.</span></p>
</div>

<style>
  .war-page-controls { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: .85em; }
  .war-page-controls p { margin: 0; color: #8a0000; }
  /* Both language versions share one grid cell, so switching never changes the height above the map. */
  .war-copy-stack, .archive > .page__title { display: grid; }
  .war-copy-stack > [data-lang-copy], .archive > .page__title > [data-lang-copy] { grid-area: 1 / 1; }
  .war-copy-stack > [data-lang-copy][hidden], .archive > .page__title > [data-lang-copy][hidden] { display: block; visibility: hidden; }
  .war-copy-stack, .war-copy-stack > [data-lang-copy], .archive > .page__title, .archive > .page__title > [data-lang-copy] { transition: none; }
  div.war-copy-stack { margin: 1em 0 1.3em; }
  div.war-copy-stack > p { margin: 0; }
  .war-language-switch { display: inline-flex; flex: 0 0 auto; padding: 3px; border: 1px solid #d9d5c8; border-radius: 8px; background: #f5efe3; }
  .war-language-switch button { border: 0; border-radius: 5px; padding: .43em .85em; min-height: 36px; background: transparent; color: #38352c; font: inherit; font-size: .82em; cursor: pointer; }
  .war-language-switch button[aria-pressed="true"] { background: #fff; box-shadow: 0 1px 3px #35302024; font-weight: 700; }
  .war-language-switch button:focus-visible { outline: 2px solid #864526; outline-offset: 1px; }
  .war-narrow-only { display: none; }
  @media (max-width: 660px) {
    .war-wide-only { display: none; }
    .war-narrow-only { display: inline; }
    .war-page-controls { flex-direction: column; align-items: stretch; }
    .war-language-switch { order: -1; width: 100%; }
    .war-language-switch button { flex: 1 1 50%; min-height: 42px; }
  }

  .war-map-preview { position: relative; padding-bottom: calc((100% - 2px) * var(--map-ratio, .704) + var(--map-bars, 110px) + 2px); margin: 0 0 1.8em; }
  .war-map-surface { position: absolute; inset: 0; }
  .war-map-surface iframe { box-sizing: border-box; display: block; width: 100%; height: 100%; border: 1px solid #dddcd0; border-radius: 8px; background: #faf8f1; }
  html:has(.war-map-preview.is-expanded) { overflow: hidden; }
  html:has(.war-map-preview.is-expanded) .masthead { visibility: hidden; }
  .war-map-preview.is-expanded .war-map-surface { position: fixed; inset: 0; z-index: 10000; width: 100%; height: 100dvh; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: hidden; }
  .war-map-preview.is-expanded iframe { border: 0; border-radius: 0; }
  .war-map-history { margin: 0 0 1.8em; }
  .war-map-history summary { cursor: pointer; font-weight: 700; padding: .45em 0; border-bottom: 1px solid #dddcd0; }
  .war-map-history p { margin-top: 1em; }
  .war-map-history img { display: block; max-width: 100%; height: auto; }
</style>
<section class="war-map-preview" aria-label="Карта персонажей">
  <div class="war-map-surface">
    <iframe src="/assets/war-and-peace/map.html" title="Интерактивная карта персонажей «Войны и мира»"></iframe>
  </div>
</section>

<details class="war-map-history">
  <summary><span data-lang-copy="ru">История создания</span><span data-lang-copy="en" lang="en" hidden>How the map was made</span></summary>
  <p data-lang-copy="ru">То, что вы видите выше, — плод переработки моего школьного проекта 2013 года. Тогда, в десятом классе, я обожал этот роман — особенно его масштаб — и хотел как-то наглядно его выразить.
  Пока я читал его, я честно выписывал всех новых уникальных именованных персонажей и связи между ними ручкой на форзац книги, испортив таким образом все четыре тома.
  По вечерам дома я наносил новые данные на схему в Microsoft Publisher, а в самом конце перерисовал её всю в один 17-часовой заход (прямо как Толстой!).</p>
<p data-lang-copy="en" lang="en" hidden>What you see above is a reworking of my 2013 school project. I was in tenth grade, I loved the novel, especially its scale, and I wanted to find a way to show that scale visually.
As I read, I dutifully wrote every new named character and every relationship in pen on the endpapers, ruining all four volumes in the process.
In the evenings, I added what I’d found to the diagram in Microsoft Publisher. At the very end, I redrew the whole thing in one seventeen-hour sitting (just like Tolstoy!).</p>
  <p data-lang-copy="ru">К сожалению, чувство системности у меня тогда не было развито, поэтому результат получился очень нагруженным и хаотичным.
  Более того, когда я уже закончил схему и мне надо было её представлять на научных чтениях, я осознал, что нужно ещё придумать, <em>зачем</em> она нужна.
  Тогда я выдумал, что, мол, схема символизирует главную идею Толстого, высказанную во второй части эпилога, — что историю двигают не личности, а массы. О как!</p>
<p data-lang-copy="en" lang="en" hidden>Unfortunately, I didn’t have much of a sense of how to organize the material at the time, and the result was dense and chaotic.
Worse, I had already finished the diagram and was about to present it at a student research conference when I realized that I still had to think of a reason <em>why</em> anyone needed it.
So I made up an explanation. The diagram supposedly embodied Tolstoy’s main idea from the second part of the epilogue, that history is driven by the masses. How about that!</p>
  <img src="/images/war_and_peace.jpg" title="Схема героев романа Л. Н. Толстого «Война и мир»" alt="Схема (карта) героев романа Л. Н. Толстого «Война и мир»: все персонажи и связи между ними на одной большой схеме.">
  <p data-lang-copy="ru">Много лет спустя, уже в агентскую эпоху, я вернулся к схеме и переделал её по-умному.
  С помощью моделей Astra, Sol и Opus я итеративно проверял персонажей, категории и связи.
  Так выяснилось, что Данила Купор — это название танца, а Иверская — это икона, а я и то, и то, считал персонажами. Много чего интересного выяснилось!
  С помощью агентов я сгенерировал и проверил краткие описания персонажей и связей, а также сделал собственно интерактивный навигатор.
  Я очень надеюсь, что схема эта будет полезна всем читателям и сейчас! В наше время коротких текстов и короткого внимания «Война и мир» нужна, как никогда.</p>
<p data-lang-copy="en" lang="en" hidden>Many years later, in the age of AI agents, I came back to the diagram and rebuilt it properly.
I used Astra, Sol, and Opus to check the characters, categories, and relationships in several rounds.
It turned out that Danila Kupor is the name of a dance and that ‘the Iverskaya’ refers to an icon. I had counted both as characters. There were plenty of other surprises!
With the help of the agents, I wrote and checked short descriptions of the characters and their relationships, and built the interactive map itself.
I hope the map proves useful to readers today. In an age of short texts and short attention spans, we need <em>War and Peace</em> more than ever.</p>
</details>

<script defer src="/assets/war-and-peace/language-switch.js"></script>
