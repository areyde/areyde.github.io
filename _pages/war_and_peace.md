---
layout: archive
title: 'Схема героев романа «Война и мир» 🕊️'
description: 'Схема (карта) героев романа Л. Н. Толстого «Война и мир»: все персонажи и связи между ними на одной большой схеме.'
permalink: /war_and_peace/
language: ru
author_profile: true
---

{% include base_path %}

<p style="color:#8a0000;"><i>Внимание: на схеме есть спойлеры к роману!</i></p>

<p>На данной схеме вы можете изучить всех героев романа Льва Николаевича Толстого «Война и мир», а также связи между ними.
Передвигайтесь по карте, приближайтесь и кликайте на персонажей, чтобы подсветить конкретно их связи, и используйте кнопку «<em>Подробные описания связей</em>» для развёрнутых текстуальных пояснений.
Схемой удобнее пользоваться в режиме на весь экран.</p>

<style>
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
  <summary>История создания</summary>
  <p>То, что вы видите выше, — плод переработки моего школьного проекта 2013 года. Тогда, в десятом классе, я обожал этот роман — особенно его масштаб — и хотел как-то наглядно его выразить.
  Пока я читал его, я честно выписывал всех новых уникальных именованных персонажей и связи между ними ручкой на форзац книги, испортив таким образом все четыре тома.
  По вечерам дома я наносил новые данные на схему в Microsoft Publisher, а в самом конце перерисовал её всю в один 17-часовой заход (прямо как Толстой!).</p>
  <p>К сожалению, чувство системности у меня тогда не было развито, поэтому результат получился очень нагруженным и хаотичным.
  Более того, когда я уже закончил схему и мне надо было её представлять на научных чтениях, я осознал, что нужно ещё придумать, <em>зачем</em> она нужна.
  Тогда я выдумал, что, мол, схема символизирует главную идею Толстого, высказанную во второй части эпилога, — что историю двигают не личности, а массы. О как!</p>
  <img src="/images/war_and_peace.jpg" title="Схема героев романа Л. Н. Толстого «Война и мир»" alt="Схема (карта) героев романа Л. Н. Толстого «Война и мир»: все персонажи и связи между ними на одной большой схеме.">
  <p>Много лет спустя, уже в агентскую эпоху, я вернулся к схеме и переделал её по-умному.
  С помощью моделей Astra, Sol и Opus я итеративно проверял персонажей, категории и связи.
  Так выяснилось, что Данила Купор — это название танца, а Иверская — это икона, а я и то, и то, считал персонажами. Много чего интересного выяснилось!
  С помощью агентов я сгенерировал и проверил краткие описания персонажей и связей, а также сделал собственно интерактивный навигатор.
  Я очень надеюсь, что схема эта будет полезна всем читателям и сейчас! В наше время коротких текстов и короткого внимания «Война и мир» нужна, как никогда.</p>
</details>
