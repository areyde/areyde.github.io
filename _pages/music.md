---
layout: archive
title: '«Дети». Музыкальные эксперименты'
description: "Фолк-рок альбом, записанный мною с друзьями в 2017–2019 годах."
language: ru
permalink: /music/
og_image: /images/album_cover.jpg
author_profile: true
title_banner:
  text: Дети
  image: /images/music/lavra-banner.jpg
  image_small: /images/music/lavra-banner-1000.jpg
  position: 15% 50%
---

{% include base_path %}

Плоды музыкальных экспериментов меня и моих друзей в 2017–2019 годах, собранные в один альбом, с обложкой, нарисованной мелками прямо на обоях. Дети!

<p class="site-warning">Внимание: в некоторых песнях достаточно много мата! Как молоды мы были...</p>

<style>
.album-player,
.album-player * {
  box-sizing: border-box;
}

.album-player {
  margin: 1.5rem 0 2rem;
  border: 1px solid var(--site-line);
  border-radius: var(--site-radius);
  overflow: hidden;
  background: var(--site-paper);
  color: var(--site-ink);
}

.album-header {
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr);
  gap: 1.5rem;
  padding: 1.25rem;
  border-bottom: 1px solid var(--site-line);
  background: var(--site-paper-tint);
}

.album-cover {
  display: block;
  width: 100%;
  max-width: 200px;
  height: auto;
  margin: 0;
  border-radius: 5px;
  box-shadow: 0 2px 8px var(--site-shadow);
}

.album-info {
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.album-title {
  margin: 0 0 0.25rem;
  font-size: 1.55rem;
  line-height: 1.2;
}

.album-meta {
  margin-bottom: 1rem;
  color: var(--site-muted);
  font-size: 0.9rem;
}

.album-now-playing {
  min-height: 3.4rem;
  margin: 0.25rem 0 0.8rem;
}

.album-now-label {
  display: block;
  margin-bottom: 0.15rem;
  color: var(--site-muted);
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

#album-now-title {
  display: block;
  font-size: 1rem;
}

#album-now-lineup {
  display: block;
  margin-top: 0.1rem;
  color: var(--site-muted);
  font-size: 0.8rem;
}

.album-transport-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.album-control-button {
  display: inline-grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid var(--site-line);
  border-radius: 50%;
  background: var(--site-sand);
  color: var(--site-accent-strong);
  cursor: pointer;
  font: inherit;
  font-size: 1rem;
  line-height: 1;
}

.album-control-button:hover {
  background: var(--site-sand-strong);
}

.album-player svg {
  display: block;
  width: 18px;
  height: 18px;
  fill: currentColor;
}

.album-play-button {
  width: 46px;
  height: 46px;
  background: var(--site-accent-strong);
  color: var(--site-paper);
  border-color: var(--site-accent-strong);
  font-size: 1.15rem;
}

.album-play-button svg {
  width: 20px;
  height: 20px;
}

.album-play-button:hover {
  /* a shade further from the page: darker in the light theme, lighter in the dark */
  background: color-mix(in srgb, var(--site-accent-strong) 65%, var(--site-ink));
}

.album-volume-control {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin-left: auto;
}

.album-volume-button {
  display: inline-grid;
  place-items: center;
  border: 0;
  padding: 0.3rem;
  background: transparent;
  color: var(--site-accent-strong);
  cursor: pointer;
  font-size: 1rem;
}

#album-volume {
  width: 75px;
  accent-color: var(--site-accent);
}

.album-seek-row {
  display: grid;
  grid-template-columns: 38px minmax(0, 1fr) 38px;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.75rem;
  color: var(--site-muted);
  font-variant-numeric: tabular-nums;
}

.album-seek {
  width: 100%;
  margin: 0;
  cursor: pointer;
  accent-color: var(--site-accent);
}

.album-side + .album-side {
  border-top: 1px solid var(--site-line);
}

.album-side-heading {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding: 0.7rem 1rem;
  background: var(--site-sand);
  border-bottom: 1px solid var(--site-line);
}

.album-side-title {
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 0.03em;
}

.album-side-stats {
  color: var(--site-muted);
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
}

.album-columns,
.album-track {
  display: grid;
  grid-template-columns:
    30px
    minmax(95px, 0.95fr)
    minmax(165px, 1.6fr)
    minmax(130px, 1.2fr)
    50px;
  gap: 0.7rem;
  align-items: center;
}

.album-columns {
  padding: 0.55rem 1rem;
  color: var(--site-muted);
  border-bottom: 1px solid var(--site-line-soft);
  font-size: 0.67rem;
  text-transform: uppercase;
  letter-spacing: 0.025em;
}

.album-track {
  width: 100%;
  padding: 0.65rem 1rem;
  border: 0;
  border-bottom: 1px solid var(--site-line-soft);
  background: var(--site-paper);
  color: inherit;
  text-align: left;
  cursor: pointer;
  font: inherit;
  font-size: 0.84rem;
}

.album-track:last-child {
  border-bottom: 0;
}

.album-track:hover {
  background: var(--site-paper-tint);
}

.album-track.is-active {
  background: var(--site-sand);
}

.album-track.is-active .track-title {
  font-weight: 700;
}

.track-number {
  display: grid;
  justify-items: center;
  color: var(--site-muted);
  font-variant-numeric: tabular-nums;
}

.album-player .track-number svg {
  width: 12px;
  height: 12px;
  color: var(--site-accent);
}

.track-lineup,
.track-original {
  min-width: 0;
  color: var(--site-ink-soft);
  overflow-wrap: anywhere;
}

.track-name-wrap {
  min-width: 0;
}

.track-title {
  display: block;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.track-mobile-meta {
  display: none;
}

.track-duration {
  text-align: right;
  color: var(--site-ink-soft);
  font-variant-numeric: tabular-nums;
}

.album-noscript {
  margin: 1rem 0;
}

@media (max-width: 767px) {
  .album-header {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .album-cover {
    max-width: 280px;
    margin: 0 auto;
  }

  .album-title,
  .album-meta,
  .album-now-playing {
    text-align: center;
  }

  .album-transport-row {
    justify-content: center;
  }

  .album-volume-control {
    display: none;
  }

  .album-columns {
    display: none;
  }

  .album-track {
    grid-template-columns: 28px minmax(0, 1fr) 46px;
    gap: 0.5rem;
    padding: 0.7rem 0.8rem;
  }

  .track-lineup,
  .track-original {
    display: none;
  }

  .track-mobile-meta {
    display: block;
    margin-top: 0.12rem;
    color: var(--site-muted);
    font-size: 0.7rem;
    font-weight: 400;
  }

  .album-side-heading {
    padding-left: 0.8rem;
    padding-right: 0.8rem;
  }
}

.album-history > p:first-of-type {
  margin-top: 1em;
}

.album-cover-standalone {
  display: block;
  width: 65%;
  max-width: 700px;
  height: auto;
  margin: 1rem auto;
}

@media (max-width: 767px) {
  .album-cover-standalone {
    width: 100%;
  }
}
</style>

<div class="album-player" id="music-album">

  <div class="album-header">

    <div>
      <img
        class="album-cover"
        src="/images/album_cover.jpg"
        alt="Обложка музыкального альбома «Дети», нарисованная мелками на обоях."
      >
    </div>

    <div class="album-info">

      <h2 class="album-title">Дети</h2>

      <div class="album-meta">
        Ярослав Голубев <i>et al.</i> · 2019 ·
        <span id="album-total">15 треков · 54:29</span>
      </div>

      <div class="album-now-playing">
        <span class="album-now-label">Сейчас играет</span>
        <strong id="album-now-title">Песня про всё (Песня про Пашу)</strong>
        <span id="album-now-lineup">Ярослав Голубев</span>
      </div>

      <div class="album-transport-row">

        <button
          type="button"
          class="album-control-button"
          id="album-prev"
          aria-label="Предыдущий трек"
          title="Предыдущий трек"
        ><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2.2v14H6zM19 5.6v12.8L9.6 12z"/></svg></button>

        <button
          type="button"
          class="album-control-button album-play-button"
          id="album-play"
          aria-label="Играть"
          title="Играть"
        ><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L18.8 12z"/></svg></button>

        <button
          type="button"
          class="album-control-button"
          id="album-next"
          aria-label="Следующий трек"
          title="Следующий трек"
        ><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.8 5H18v14h-2.2zM5 5.6v12.8L14.4 12z"/></svg></button>

        <div class="album-volume-control">
          <button
            type="button"
            class="album-volume-button"
            id="album-mute"
            aria-label="Выключить звук"
            title="Выключить звук"
          ><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 9h4L13 4.5v15L7.5 15h-4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 5.8a8.8 8.8 0 0 1 0 12.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>

          <input
            type="range"
            id="album-volume"
            min="0"
            max="1"
            step="0.05"
            value="1"
            aria-label="Громкость"
          >
        </div>

      </div>

      <div class="album-seek-row">
        <span id="album-current-time">0:00</span>

        <input
          type="range"
          class="album-seek"
          id="album-seek"
          min="0"
          max="1000"
          value="0"
          aria-label="Движение по треку"
        >

        <span id="album-track-length">5:40</span>
      </div>

    </div>
  </div>

<audio
id="album-audio"
preload="metadata"
src="/music/Дети — полный альбом.mp3">
</audio>

  <section class="album-side">

    <div class="album-side-heading">
      <span class="album-side-title">Сторона 1</span>
      <span class="album-side-stats">9 треков · 27:19</span>
    </div>

    <div class="album-columns" aria-hidden="true">
      <span>#</span>
      <span>Состав</span>
      <span>Название</span>
      <span>Оригинальный исполнитель</span>
      <span>Дл.</span>
    </div>


    <button
      type="button"
      class="album-track"
      data-number="1"
      data-src="/music/01. Ярослав Голубев - Песня про всё (Песня про Пашу).mp3"
    >
      <span class="track-number">1</span>
      <span class="track-lineup">Ярослав Голубев</span>
      <span class="track-name-wrap">
        <span class="track-title">Песня про всё (Песня про Пашу)</span>
        <span class="track-mobile-meta">Ярослав Голубев</span>
      </span>
      <span class="track-original">Ярослав Голубев</span>
      <span class="track-duration">5:40</span>
    </button>


    <button
      type="button"
      class="album-track"
      data-number="2"
      data-src="/music/02. 33-43-31 - And I Love Her.mp3"
    >
      <span class="track-number">2</span>
      <span class="track-lineup">33:43:31</span>
      <span class="track-name-wrap">
        <span class="track-title">And I Love Her</span>
        <span class="track-mobile-meta">The Beatles</span>
      </span>
      <span class="track-original">The Beatles</span>
      <span class="track-duration">2:40</span>
    </button>


    <button
      type="button"
      class="album-track"
      data-number="3"
      data-src="/music/03. Братья Элвгрены - Лето.mp3"
    >
      <span class="track-number">3</span>
      <span class="track-lineup">Братья Элвгрены</span>
      <span class="track-name-wrap">
        <span class="track-title">Лето</span>
        <span class="track-mobile-meta">Майк Науменко</span>
      </span>
      <span class="track-original">Майк Науменко</span>
      <span class="track-duration">2:20</span>
    </button>


    <button
      type="button"
      class="album-track"
      data-number="4"
      data-src="/music/04. 33-43-31 - Give Peace a Chance.mp3"
    >
      <span class="track-number">4</span>
      <span class="track-lineup">33:43:31</span>
      <span class="track-name-wrap">
        <span class="track-title">Give Peace a Chance</span>
        <span class="track-mobile-meta">Plastic Ono Band</span>
      </span>
      <span class="track-original">Plastic Ono Band</span>
      <span class="track-duration">3:43</span>
    </button>


    <button
      type="button"
      class="album-track"
      data-number="5"
      data-src="/music/05. Страница 245 - Папа, твой сын никем не хочет быть.mp3"
    >
      <span class="track-number">5</span>
      <span class="track-lineup">Страница 245</span>
      <span class="track-name-wrap">
        <span class="track-title">Папа, твой сын никем не хочет быть</span>
        <span class="track-mobile-meta">Кино</span>
      </span>
      <span class="track-original">Кино</span>
      <span class="track-duration">2:10</span>
    </button>


    <button
      type="button"
      class="album-track"
      data-number="6"
      data-src="/music/06. 33-43-31 - Across the Universe.mp3"
    >
      <span class="track-number">6</span>
      <span class="track-lineup">33:43:31</span>
      <span class="track-name-wrap">
        <span class="track-title">Across the Universe</span>
        <span class="track-mobile-meta">The Beatles</span>
      </span>
      <span class="track-original">The Beatles</span>
      <span class="track-duration">3:52</span>
    </button>


    <button
      type="button"
      class="album-track"
      data-number="7"
      data-src="/music/07. Братья Элвгрены - Сельва.mp3"
    >
      <span class="track-number">7</span>
      <span class="track-lineup">Братья Элвгрены</span>
      <span class="track-name-wrap">
        <span class="track-title">Сельва</span>
        <span class="track-mobile-meta">Сергей Курёхин</span>
      </span>
      <span class="track-original">Сергей Курёхин</span>
      <span class="track-duration">2:28</span>
    </button>


    <button
      type="button"
      class="album-track"
      data-number="8"
      data-src="/music/08. Ярослав Голубев - Крюкообразность.mp3"
    >
      <span class="track-number">8</span>
      <span class="track-lineup">Ярослав Голубев</span>
      <span class="track-name-wrap">
        <span class="track-title">Крюкообразность</span>
        <span class="track-mobile-meta">Аквариум</span>
      </span>
      <span class="track-original">Аквариум</span>
      <span class="track-duration">1:36</span>
    </button>


    <button
      type="button"
      class="album-track"
      data-number="9"
      data-src="/music/09. Страница 245 - Марш советских танкистов.mp3"
    >
      <span class="track-number">9</span>
      <span class="track-lineup">Страница 245</span>
      <span class="track-name-wrap">
        <span class="track-title">Марш советских танкистов</span>
        <span class="track-mobile-meta">Пётр Киричек</span>
      </span>
      <span class="track-original">Пётр Киричек</span>
      <span class="track-duration">2:50</span>
    </button>

  </section>


  <section class="album-side">

    <div class="album-side-heading">
      <span class="album-side-title">Сторона 2</span>
      <span class="album-side-stats">6 треков · 27:10</span>
    </div>

    <div class="album-columns" aria-hidden="true">
      <span>#</span>
      <span>Состав</span>
      <span>Название</span>
      <span>Оригинальный исполнитель</span>
      <span>Дл.</span>
    </div>


    <button
      type="button"
      class="album-track"
      data-number="10"
      data-src="/music/10. 33-43-31 - Метель.mp3"
    >
      <span class="track-number">10</span>
      <span class="track-lineup">33:43:31</span>
      <span class="track-name-wrap">
        <span class="track-title">Метель</span>
        <span class="track-mobile-meta">ДДТ</span>
      </span>
      <span class="track-original">ДДТ</span>
      <span class="track-duration">5:40</span>
    </button>


    <button
      type="button"
      class="album-track"
      data-number="11"
      data-src="/music/11. Страница 245 - Дети.mp3"
    >
      <span class="track-number">11</span>
      <span class="track-lineup">Страница 245</span>
      <span class="track-name-wrap">
        <span class="track-title">Дети</span>
        <span class="track-mobile-meta">Елена Свирипа</span>
      </span>
      <span class="track-original">Елена Свирипа</span>
      <span class="track-duration">2:07</span>
    </button>


    <button
      type="button"
      class="album-track"
      data-number="12"
      data-src="/music/12. 33-43-31 - Всё идёт по плану.mp3"
    >
      <span class="track-number">12</span>
      <span class="track-lineup">33:43:31</span>
      <span class="track-name-wrap">
        <span class="track-title">Всё идёт по плану</span>
        <span class="track-mobile-meta">Гражданская оборона</span>
      </span>
      <span class="track-original">Гражданская оборона</span>
      <span class="track-duration">3:57</span>
    </button>


    <button
      type="button"
      class="album-track"
      data-number="13"
      data-src="/music/13. Братья Элвгрены - Алюминиевые огурцы.mp3"
    >
      <span class="track-number">13</span>
      <span class="track-lineup">Братья Элвгрены</span>
      <span class="track-name-wrap">
        <span class="track-title">Алюминиевые огурцы</span>
        <span class="track-mobile-meta">Кино</span>
      </span>
      <span class="track-original">Кино</span>
      <span class="track-duration">2:52</span>
    </button>


    <button
      type="button"
      class="album-track"
      data-number="14"
      data-src="/music/14. 33-43-31 - Twist and Shout.mp3"
    >
      <span class="track-number">14</span>
      <span class="track-lineup">33:43:31</span>
      <span class="track-name-wrap">
        <span class="track-title">Twist and Shout</span>
        <span class="track-mobile-meta">The Beatles</span>
      </span>
      <span class="track-original">The Beatles</span>
      <span class="track-duration">2:06</span>
    </button>


    <button
      type="button"
      class="album-track"
      data-number="15"
      data-src="/music/15. Ярослав Голубев - Елизавета.mp3"
    >
      <span class="track-number">15</span>
      <span class="track-lineup">Ярослав Голубев</span>
      <span class="track-name-wrap">
        <span class="track-title">Елизавета</span>
        <span class="track-mobile-meta">Ярослав Голубев</span>
      </span>
      <span class="track-original">Ярослав Голубев</span>
      <span class="track-duration">10:28</span>
    </button>

  </section>

</div>


<noscript>
  <div class="album-noscript">
    <p>JavaScript отключён. Записи также доступны напрямую:</p>

    <ol>
      <li><a href="/music/01. Ярослав Голубев - Песня про всё (Песня про Пашу).mp3">Песня про всё (Песня про Пашу)</a></li>
      <li><a href="/music/02. 33-43-31 - And I Love Her.mp3">And I Love Her</a></li>
      <li><a href="/music/03. Братья Элвгрены - Лето.mp3">Лето</a></li>
      <li><a href="/music/04. 33-43-31 - Give Peace a Chance.mp3">Give Peace a Chance</a></li>
      <li><a href="/music/05. Страница 245 - Папа, твой сын никем не хочет быть.mp3">Папа, твой сын никем не хочет быть</a></li>
      <li><a href="/music/06. 33-43-31 - Across the Universe.mp3">Across the Universe</a></li>
      <li><a href="/music/07. Братья Элвгрены - Сельва.mp3">Сельва</a></li>
      <li><a href="/music/08. Ярослав Голубев - Крюкообразность.mp3">Крюкообразность</a></li>
      <li><a href="/music/09. Страница 245 - Марш советских танкистов.mp3">Марш советских танкистов</a></li>
      <li><a href="/music/10. 33-43-31 - Метель.mp3">Метель</a></li>
      <li><a href="/music/11. Страница 245 - Дети.mp3">Дети</a></li>
      <li><a href="/music/12. 33-43-31 - Всё идёт по плану.mp3">Всё идёт по плану</a></li>
      <li><a href="/music/13. Братья Элвгрены - Алюминиевые огурцы.mp3">Алюминиевые огурцы</a></li>
      <li><a href="/music/14. 33-43-31 - Twist and Shout.mp3">Twist and Shout</a></li>
      <li><a href="/music/15. Ярослав Голубев - Елизавета.mp3">Елизавета</a></li>
    </ol>
  </div>
</noscript>


<script>
(function () {
  const root = document.getElementById("music-album");
  const audio = document.getElementById("album-audio");
  const tracks = Array.from(root.querySelectorAll(".album-track"));

  const playButton = document.getElementById("album-play");
  const prevButton = document.getElementById("album-prev");
  const nextButton = document.getElementById("album-next");
  const seek = document.getElementById("album-seek");
  const currentTime = document.getElementById("album-current-time");
  const trackLength = document.getElementById("album-track-length");
  const nowTitle = document.getElementById("album-now-title");
  const nowLineup = document.getElementById("album-now-lineup");
  const muteButton = document.getElementById("album-mute");
  const volume = document.getElementById("album-volume");
  const albumTotal = document.getElementById("album-total");

  /*
   * REPLACE THIS with the precise array produced by ffprobe.
   */
  const TRACK_STARTS = [
    0, 
    340.011, 
    500.508, 
    640.552, 
    863.612, 
    993.782, 
    1226.194, 
    1374.989, 
    1471.904, 
    1641.936, 
    1982.156, 
    2109.504, 
    2346.697, 
    2519.237, 
    2646.036
  ];

  let currentIndex = 0;

  const ICONS = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L18.8 12z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.8 5h3.6v14H6.8zM13.6 5h3.6v14h-3.6z"/></svg>',
    volume: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 9h4L13 4.5v15L7.5 15h-4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 5.8a8.8 8.8 0 0 1 0 12.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    muted: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 9h4L13 4.5v15L7.5 15h-4z"/><path d="m16.5 9.5 5 5m0-5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
  };

  /*
   * Some browsers (notably Safari on iOS) do not load the file until
   * playback starts, and may ignore a seek made before that. Remember
   * the position and apply it once the metadata is available.
   */
  let pendingSeek = null;

  function seekAudio(time) {
    if (audio.readyState >= 1) {
      audio.currentTime = time;
      return;
    }

    pendingSeek = time;

    try {
      audio.currentTime = time;
    } catch (error) {
    }
  }

  function parseTime(value) {
    const parts = value.trim().split(":").map(Number);

    if (parts.length === 2) {
      return parts[0] * 60 + parts[1];
    }

    if (parts.length === 3) {
      return parts[0] * 3600 + parts[1] * 60 + parts[2];
    }

    return 0;
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) {
      return "0:00";
    }

    const rounded = Math.floor(seconds);
    const hours = Math.floor(rounded / 3600);
    const minutes = Math.floor((rounded % 3600) / 60);
    const secs = rounded % 60;

    if (hours > 0) {
      return (
        hours +
        ":" +
        String(minutes).padStart(2, "0") +
        ":" +
        String(secs).padStart(2, "0")
      );
    }

    return minutes + ":" + String(secs).padStart(2, "0");
  }

  function trackTitle(index) {
    return tracks[index]
      .querySelector(".track-title")
      .textContent
      .trim();
  }

  function trackOriginal(index) {
    return tracks[index]
      .querySelector(".track-original")
      .textContent
      .trim();
  }

  function visibleDuration(index) {
    return tracks[index]
      .querySelector(".track-duration")
      .textContent
      .trim();
  }

  function trackStart(index) {
    return TRACK_STARTS[index];
  }

  function trackEnd(index) {
    if (index < TRACK_STARTS.length - 1) {
      return TRACK_STARTS[index + 1];
    }

    if (Number.isFinite(audio.duration)) {
      return audio.duration;
    }

    return (
      TRACK_STARTS[index] +
      parseTime(visibleDuration(index))
    );
  }

  function trackDuration(index) {
    return Math.max(
      0,
      trackEnd(index) - trackStart(index)
    );
  }

  function localTime() {
    return Math.max(
      0,
      audio.currentTime - trackStart(currentIndex)
    );
  }

  function findTrackAtTime(time) {
    for (let i = TRACK_STARTS.length - 1; i >= 0; i -= 1) {
      if (time >= TRACK_STARTS[i] - 0.05) {
        return i;
      }
    }

    return 0;
  }

  function updateRows() {
    tracks.forEach(function (track, index) {
      const number = track.querySelector(".track-number");

      if (index === currentIndex) {
        track.classList.add("is-active");
        number.innerHTML = ICONS.play;
        track.setAttribute("aria-current", "true");
      } else {
        track.classList.remove("is-active");
        number.textContent = track.dataset.number;
        track.removeAttribute("aria-current");
      }
    });
  }

  function updateMetadata() {
    nowTitle.textContent = trackTitle(currentIndex);

    /*
     * Per your preference, prominent metadata shows
     * the original artist rather than the recording lineup.
     */
    nowLineup.textContent = trackOriginal(currentIndex);

    if (!("mediaSession" in navigator)) {
      return;
    }

    navigator.mediaSession.metadata = new MediaMetadata({
      title: trackTitle(currentIndex),
      artist: trackOriginal(currentIndex),
      album: "Дети",
      artwork: [
        {
          src: new URL(
            "/images/album_cover.jpg",
            window.location.origin
          ).href
        }
      ]
    });
  }

  function updatePlayState() {
    if (audio.paused) {
      playButton.innerHTML = ICONS.play;
      playButton.setAttribute("aria-label", "Играть");
      playButton.setAttribute("title", "Играть");

      if ("mediaSession" in navigator) {
        navigator.mediaSession.playbackState = "paused";
      }
    } else {
      playButton.innerHTML = ICONS.pause;
      playButton.setAttribute("aria-label", "Пауза");
      playButton.setAttribute("title", "Пауза");

      if ("mediaSession" in navigator) {
        navigator.mediaSession.playbackState = "playing";
      }
    }
  }

  function updateMuteState() {
    const muted = audio.muted || audio.volume === 0;

    muteButton.innerHTML = muted ? ICONS.muted : ICONS.volume;

    muteButton.setAttribute(
      "aria-label",
      muted ? "Включить звук" : "Выключить звук"
    );

    muteButton.setAttribute(
      "title",
      muted ? "Включить звук" : "Выключить звук"
    );
  }

  function playAudio() {
    const promise = audio.play();

    if (promise && typeof promise.catch === "function") {
      promise.catch(function (error) {
        console.error(
          "Не удалось начать воспроизведение:",
          error
        );
      });
    }

    return promise;
  }

  function updatePositionState() {
    if (!("mediaSession" in navigator)) {
      return;
    }

    if (!("setPositionState" in navigator.mediaSession)) {
      return;
    }

    const duration = trackDuration(currentIndex);

    if (!Number.isFinite(duration) || duration <= 0) {
      return;
    }

    const position = Math.min(
      Math.max(0, localTime()),
      Math.max(0, duration - 0.001)
    );

    try {
      navigator.mediaSession.setPositionState({
        duration: duration,
        playbackRate: audio.playbackRate,
        position: position
      });
    } catch (error) {
    }
  }

  function commitTrack(index) {
    if (index < 0 || index >= tracks.length) {
      return;
    }

    if (index === currentIndex) {
      return;
    }

    currentIndex = index;

    updateRows();
    updateMetadata();

    trackLength.textContent =
      formatTime(trackDuration(currentIndex));

    updatePositionState();
  }

  function goToTrack(index, autoplay) {
    if (index < 0 || index >= tracks.length) {
      return;
    }

    currentIndex = index;

    /*
     * This is the entire trick:
     * same MP3, same <audio>, only the playback position changes.
     */
    seekAudio(trackStart(index));

    currentTime.textContent = "0:00";
    trackLength.textContent =
      formatTime(trackDuration(index));
    seek.value = 0;

    updateRows();
    updateMetadata();
    updatePositionState();

    if (autoplay) {
      playAudio();
    }
  }

  function nextTrack(autoplay) {
    if (currentIndex < tracks.length - 1) {
      goToTrack(currentIndex + 1, autoplay);
    } else {
      goToTrack(0, autoplay);
    }
  }

  function previousTrack(autoplay) {
    if (localTime() > 3) {
      seekAudio(trackStart(currentIndex));

      if (autoplay) {
        playAudio();
      }

      return;
    }

    if (currentIndex > 0) {
      goToTrack(currentIndex - 1, autoplay);
    } else {
      goToTrack(tracks.length - 1, autoplay);
    }
  }

  function setMediaAction(action, handler) {
    if (!("mediaSession" in navigator)) {
      return;
    }

    try {
      navigator.mediaSession.setActionHandler(
        action,
        handler
      );
    } catch (error) {
    }
  }

  tracks.forEach(function (track, index) {
    track.addEventListener("click", function () {
      if (index === currentIndex) {
        if (audio.paused) {
          playAudio();
        } else {
          audio.pause();
        }

        return;
      }

      goToTrack(index, true);
    });
  });

  playButton.addEventListener("click", function () {
    if (audio.paused) {
      playAudio();
    } else {
      audio.pause();
    }
  });

  prevButton.addEventListener("click", function () {
    previousTrack(true);
  });

  nextButton.addEventListener("click", function () {
    nextTrack(true);
  });

  seek.addEventListener("input", function () {
    const duration = trackDuration(currentIndex);

    if (!Number.isFinite(duration) || duration <= 0) {
      return;
    }

    const wanted =
      (Number(seek.value) / 1000) * duration;

    seekAudio(
      trackStart(currentIndex) + wanted
    );
  });

  volume.addEventListener("input", function () {
    audio.volume = Number(volume.value);
    audio.muted = audio.volume === 0;
    updateMuteState();
  });

  muteButton.addEventListener("click", function () {
    audio.muted = !audio.muted;
    updateMuteState();
  });

  audio.addEventListener("play", updatePlayState);
  audio.addEventListener("pause", updatePlayState);

  audio.addEventListener("loadedmetadata", function () {
    if (pendingSeek !== null) {
      audio.currentTime = pendingSeek;
      pendingSeek = null;
    }

    trackLength.textContent =
      formatTime(trackDuration(currentIndex));

    updatePositionState();
  });

  audio.addEventListener("timeupdate", function () {
    if (pendingSeek !== null) {
      return;
    }

    /*
     * Detect crossing a song boundary.
     *
     * Crucially, we DO NOT pause, change src, or call play().
     * The single album MP3 simply keeps playing.
     */
    const detectedIndex =
      findTrackAtTime(audio.currentTime);

    if (detectedIndex !== currentIndex) {
      commitTrack(detectedIndex);
    }

    const position = localTime();
    const duration = trackDuration(currentIndex);

    currentTime.textContent = formatTime(position);

    if (Number.isFinite(duration) && duration > 0) {
      seek.value = Math.min(
        1000,
        Math.round((position / duration) * 1000)
      );
    }

    updatePositionState();
  });

  audio.addEventListener("ended", function () {
    seek.value = 1000;
    updatePlayState();

    if ("mediaSession" in navigator) {
      navigator.mediaSession.playbackState = "none";
    }
  });

  setMediaAction("play", function () {
    playAudio();
  });

  setMediaAction("pause", function () {
    audio.pause();
  });

  setMediaAction("previoustrack", function () {
    previousTrack(true);
  });

  setMediaAction("nexttrack", function () {
    nextTrack(true);
  });

  setMediaAction("seekbackward", function (details) {
    const amount = details.seekOffset || 10;

    seekAudio(
      trackStart(currentIndex) +
      Math.max(
        0,
        localTime() - amount
      )
    );
  });

  setMediaAction("seekforward", function (details) {
    const amount = details.seekOffset || 10;
    const duration = trackDuration(currentIndex);

    seekAudio(
      trackStart(currentIndex) +
      Math.min(
        duration,
        localTime() + amount
      )
    );
  });

  setMediaAction("seekto", function (details) {
    if (typeof details.seekTime !== "number") {
      return;
    }

    const duration = trackDuration(currentIndex);

    const wanted = Math.max(
      0,
      Math.min(
        duration,
        details.seekTime
      )
    );

    const absolute =
      trackStart(currentIndex) + wanted;

    if (
      details.fastSeek &&
      typeof audio.fastSeek === "function"
    ) {
      audio.fastSeek(absolute);
    } else {
      seekAudio(absolute);
    }
  });

  updateRows();
  updateMetadata();
  updatePlayState();
  updateMuteState();

  currentTime.textContent = "0:00";
  trackLength.textContent =
    visibleDuration(0);
})();
</script>

<details class="album-history site-story">
  <summary>История создания</summary>

  <p>Мы с моим другом всегда очень любили побренчать что-нибудь на укулеле и попеть какой-нибудь фолк, благо музыкальные вкусы у нас были очень похожие.
  В 2017 году этот процесс стал чуть более системным после того, как мы целенаправленно провели мой день рождения, записывая всякие песни, а потом смонтировали и выложили это в интернет.
  В течение двух лет после этого мы регулярно так собирались различными составами, играли, пели, веселились и оформляли это в альбомы — в общей сложности, целых четыре штуки.
  Кроме того, в качестве подарков своим самым близким людям я записал пару собственных песен более серьёзно и старательно.</p>

  <p>В 2019 году всё это как-то естественным образом прекратилось. На прощание с этой эпохой я собрал в один финальный альбом все самые лучшие песни, что мы записали, — самые весёлые, бесшабашные, а также те, где мы хоть немного попадаем в ноты.
  Альбом я назвал «Дети» — по одной из песен, но ещё и потому, что именно детьми мы тогда и были. Взрослая жизнь мне кажется намного более интересной, но я совершенно очарован нашим юношеским задором, энергией и уверенностью в себе.</p>

  <h3>Порядок записи</h3>

  <ul>
    <li><strong>Апрель 2017</strong>. На мой день рождения мы записали альбом <strong>«77/78»</strong>. С него взяты <em>«Метель»</em> и <em>«Twist and Shout»</em>.</li>
    <li><strong>Ноябрь 2017</strong>. Я записал <em>«Крюкообразность»</em> (зачем-то).</li>
    <li><strong>Январь 2018</strong>. На Новый год мы записали альбом <strong>«Славься, Отечество!»</strong>. С него взяты <em>«Across the Universe»</em> и <em>«Всё идёт по плану»</em>.</li>
    <li><strong>Март 2018</strong>. В подарок Паше на день рождения я записал <em>«Песню про всё (Песню про Пашу)»</em>. На праздновании самого дня рождения мы записали <em>«And I Love Her»</em> и <em>«Give Peace a Chance»</em>.</li>
    <li><strong>Июль 2018</strong>. На квартире сестры Паши мы записали альбом <strong>«Лиговский, 53»</strong>. С него взяты <em>«Лето»</em>, <em>«Сельва»</em> и <em>«Алюминиевые огурцы»</em>.</li>
    <li><strong>Январь 2019</strong>. В подарок Елизавете я записал, неожиданно, <em>«Елизавету»</em>.</li>
    <li><strong>Апрель 2019</strong>. На мой день рождения мы записали <strong>«Советский альбом»</strong>. С него взяты <em>«Папа, твой сын никем не хочет быть»</em>, <em>«Марш советских танкистов»</em> и <em>«Дети»</em>.</li>
  </ul>

  <h3>Обложка</h3>

  <p>Обложки для всех наших предыдущих альбомов я дизайнил сам, как попало. Но для собрания всего <em>лучшего</em> нужно было что-то <em>особенное</em>. Был всего один человек, который мог мне помочь.
  Замечательная Елизавета (та самая, которой посвящена песня) пришла ко мне домой и нарисовала обложку прямо на моих обоях, мелками.</p>

  <img src="/images/album_cover.jpg" class="album-cover-standalone" title="Обложка альбома «Дети»" alt="Обложка альбома «Дети», которую мы нарисовали на обоях моей квартиры.">

  <p>Жизнь всех нас давно разбросала по самым разным занятиям и странам, но обложка всё так же держится в моём родительском доме, заставленная столом.</p>

  <h3>Участники записи</h3>

  <p>Несмотря на то, что песни записывались в разное время и в разных составах, а на некоторых записях на пьянках, мягко говоря, трудно понять, что вообще происходит, я всегда старался вести точные заметки (хотя бы на утро) и никого не забывать.
  Есть некая юношеская романтика в том, как много всего и как искренне мы туда намешали!</p>

  <ul>
    <li><strong>Ярослав</strong> — вокал (1–4, 6–15), бэк-вокал (5), укулеле (3–7, 9, 10, 12–14), дарбука (1, 2, 7, 13), акустическая гитара (1, 8, 15), художественный свист (7, 13), маракасы (3), студия (1–6, 8–12, 14, 15), запись, монтаж.</li>
    <li><strong>Павел</strong> — вокал (2, 4–6, 9, 10, 12, 14), бэк-вокал (3, 7, 13), укулеле (2, 6, 10, 12, 14), акустическая гитара (3, 5, 7, 9, 13), клаве (3), дарбука (4), бубен (4), студия (7, 13).</li>
    <li><strong>Александр I</strong> — вокал (2, 4, 6, 10, 14), акустическая гитара (2, 4, 6, 10, 12, 14).</li>
    <li><strong>Ася</strong> — бэк-вокал (2, 4, 6, 10, 12, 14), маракасы (4, 6, 12), техническая помощь (6, 10, 12, 14).</li>
    <li><strong>Елизавета</strong> — вокал (9, 11), бэк-вокал (5), орехи (5, 9), дизайн обложки.</li>
    <li><strong>Александр II</strong> — бэк-вокал (5, 9), дарбука (5, 9).</li>
    <li><strong>Елена</strong> — бэк-вокал (5, 9).</li>
    <li><strong>Иван</strong> — вокал (12), бэк-вокал (6), дарбука (6).</li>
    <li><strong>Илья</strong> — вокал (12), бэк-вокал (6), маракасы (6, 12).</li>
    <li><strong>Андрей</strong> — вокал (12), бэк-вокал (6), классическая гитара (12).</li>
    <li><strong>Михаил</strong> — бэк-вокал (6, 12), маракасы (6, 12).</li>
    <li><strong>Александра</strong> — бэк-вокал (6, 12).</li>
    <li><strong>Дарина</strong> — бэк-вокал (6, 12).</li>
    <li><strong>Птицы (жёлтая и зелёная)</strong> — бэк-вокал (7, 13).</li>
    <li><strong><a href="https://www.youtube.com/watch?v=mmBEZ3x-QRo">Камин</a></strong> — бэк-вокал (6, 12).</li>
  </ul>
</details>
