---
layout: archive
title: "Chinese Character & Word Database"
description: "A free Mandarin Chinese database with character and word frequency lists, HSK 2.0 and HSK 3.0 levels, pinyin, meanings, radicals, and stroke counts."
permalink: /chinese/
author_profile: true
photo_viewer: true
---

{% include base_path %}

<style>
  .chinese-intro {
    display: grid;
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
    align-items: center;
    gap: 1.2rem 1.75rem;
    margin-bottom: 1.75rem;
  }

  .chinese-intro p {
    margin: 0;
  }

  .archive .chinese-intro__link {
    display: grid;
    align-self: stretch;
    align-content: center;
    gap: 0.3rem;
    padding: 1.15rem 1rem;
    border: 1px solid var(--site-line);
    border-radius: var(--site-radius);
    background: var(--site-sand);
    color: var(--site-link);
    font-weight: 700;
    line-height: 1.3;
    text-align: center;
    text-decoration: none;
  }

  .archive .chinese-intro__link:hover {
    background: var(--site-sand-strong);
    text-decoration: none;
  }

  .chinese-intro__link span {
    color: var(--site-ink-soft);
    font-size: 0.84rem;
    font-weight: 400;
  }

  .chinese-intro__link:focus-visible,
  .chinese-figures .photo-link:focus-visible {
    outline: 2px solid var(--site-accent);
    outline-offset: 3px;
  }

  .chinese-figures {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1.35rem;
    margin: 1.2rem 0 2rem;
  }

  .archive .chinese-figures figure {
    display: block;
    margin: 0;
  }

  .chinese-figures__pair {
    display: flex;
    gap: 1rem;
  }

  .chinese-figures__pair > figure {
    flex: var(--ratio) 1 0;
    min-width: 0;
  }

  .chinese-figures .photo-link,
  .archive .chinese-figures img {
    display: block;
    width: 100%;
    margin: 0;
  }

  .chinese-figures .photo-link {
    cursor: zoom-in;
  }

  .archive .chinese-figures img {
    height: auto;
    border-radius: 0;
  }

  .chinese-figures figcaption {
    margin: 0.45rem 0 0;
    color: var(--site-muted);
    font-size: 0.82rem;
    line-height: 1.35;
    text-align: center;
  }

  .chinese-history > p:first-of-type {
    margin-top: 1rem;
  }

  @media (max-width: 679px) {
    .chinese-intro {
      grid-template-columns: minmax(0, 1fr);
    }

    .chinese-figures__pair {
      flex-direction: column;
      gap: 1.35rem;
    }

    .chinese-figures__pair > figure {
      flex: none;
    }
  }

  @media (max-width: 600px) {
    .chinese-figures .photo-link {
      cursor: default;
    }
  }
</style>

<div class="chinese-intro">
  <p>I am very passionate about the Chinese language, and in my studies, compiled a database of everything needed for researching and learning it. I posted it on Reddit in 2019 (<a href="https://www.reddit.com/r/languagelearning/comments/d9m29t/even_more_chinese_characters_statistics_from_a/">1</a>, <a href="https://www.reddit.com/r/duolingo/comments/d9lso9/even_more_chinese_characters_statistics_from_a/">2</a>, <a href="https://www.reddit.com/r/datasets/comments/d9mxiy/i_have_compiled_a_dataset_of_11062_chinese/">3</a>), but it is now updated with 2025 syllabus. Below, I explain what the database contains, and sources are listed in the expandable section. Feel free to use to your heart's desire!</p>
  <a class="chinese-intro__link" target="_blank" rel="noopener" href="https://docs.google.com/spreadsheets/d/1SxoqHYYJOBF0TBHHkFJfwIR6RuQzfbr5c4wXn8cR54M/edit?gid=1640890650#gid=1640890650">
    Google Sheet with the Chinese database
    <span>Better viewed on computer!</span>
  </a>
</div>

## Character & word frequency, HSK, etc.

The first part contains extensive lists of Chinese characters and words with statistics for them. This includes the lists of characters and words by frequency, characters in General Standard, HSK levels, etc. For all the characters in the lists, the database provides pronunciation, meaning, dictionary keys, and stroke count. For most of the words, pronunciations and meanings are also available. This general information can be used for various analyses or just for exploration: I attach some fun statistics below.

<div class="chinese-figures" data-photo-viewer>
  <figure>
    <a class="photo-link" href="{{ base_path }}/images/chinese/character-frequency-table.png">
      <img src="{{ base_path }}/images/chinese/character-frequency-table.png" width="1357" height="692" alt="The ten most frequent Chinese characters, with their frequency, radicals, HSK levels, stroke counts, pronunciation and meaning." loading="lazy" decoding="async">
    </a>
    <figcaption>List of the most frequent characters</figcaption>
  </figure>
  <div class="chinese-figures__pair">
    <figure style="--ratio: calc(1200 / 832)">
      <a class="photo-link" href="{{ base_path }}/images/chinese/character-coverage.png">
        <img src="{{ base_path }}/images/chinese/character-coverage.png" width="1200" height="832" alt="A line chart showing cumulative language coverage as more characters are included in frequency order." loading="lazy" decoding="async">
      </a>
      <figcaption>Language coverage by character frequency</figcaption>
    </figure>
    <figure style="--ratio: calc(1193 / 819)">
      <a class="photo-link" href="{{ base_path }}/images/chinese/characters-by-stroke-count.png">
        <img src="{{ base_path }}/images/chinese/characters-by-stroke-count.png" width="1193" height="819" alt="A bar chart showing how many characters have each stroke count, with a peak at 11 strokes." loading="lazy" decoding="async">
      </a>
      <figcaption>Characters by stroke count</figcaption>
    </figure>
  </div>
</div>

## Learning progress

The second part of the database describes my own learning progress and can be of use to anyone who decides to learn the language. The main sheets list all the characters that I learned, their distribution among the frequency and the HSK levels, as well as the learned words. Additionally, the database tracks the progress in the set out goals — for example, learning all the HSK characters, learning 3,000 most frequent characters, etc. — and visualizes them in a fun manner. You can delete my progress and start tracking your own!

<div class="chinese-figures" data-photo-viewer>
  <figure>
    <a class="photo-link" href="{{ base_path }}/images/chinese/learned-characters.png">
      <img src="{{ base_path }}/images/chinese/learned-characters.png" width="2096" height="865" alt="The learned characters sheet with vocabulary entries, learning goals and a bar chart of progress by frequency." loading="lazy" decoding="async">
    </a>
    <figcaption>Tracking my learned characters</figcaption>
  </figure>
  <div class="chinese-figures__pair">
    <figure style="--ratio: calc(807 / 803)">
      <a class="photo-link" href="{{ base_path }}/images/chinese/words-by-hsk-band.png">
        <img src="{{ base_path }}/images/chinese/words-by-hsk-band.png" width="807" height="803" alt="A stacked bar chart of learned and unlearned words in each HSK 3.0 band." loading="lazy" decoding="async">
      </a>
      <figcaption>The proportion of multi-character words I learned in HSK 3.0 levels (post-2025).</figcaption>
    </figure>
    <figure style="--ratio: calc(1057 / 995)">
      <a class="photo-link" href="{{ base_path }}/images/chinese/unlocked-characters.png">
        <img src="{{ base_path }}/images/chinese/unlocked-characters.png" width="1057" height="995" alt="A grid showing learned Chinese characters by frequency rank, with red crosses for characters yet to be learned." loading="lazy" decoding="async">
      </a>
      <figcaption>You can see which characters you "unlocked" like pokemons.</figcaption>
    </figure>
  </div>
</div>

<details class="site-story chinese-history">
  <summary>History and sources</summary>
  <p>The Chinese language is a great hobby of mine. While I am studying it in general too, I enjoy learning and compiling facts about it even more. Specifically, I love everything that has to do with the Chinese writing system, including learning the characters, studying their history, and practicing calligraphy. The "discrete" nature of the Chinese language appeals to my love of statistics, because without grammatical forms and with a fixed set of used characters, everything in Chinese can be counted and analyzed. This is why I made this database.</p>

  <p>I started it together with learning the language in 2018, and had it in a presentable state in 2019. Back then, I collected everything related to characters with scripts and manually. The source for character frequencies is <a href="https://lingua.mtsu.edu/chinese-computing/statistics/char/list.php?Which=MO">Jun Da's Modern Chinese Character Frequency List</a>, which combined with all characters from the <a href="https://en.wikipedia.org/wiki/List_of_Commonly_Used_Standard_Chinese_Characters">General Standard</a>. The <a href="https://www.chinesetest.cn/">HSK</a> system used back then was <a href="https://en.wikipedia.org/wiki/Zhongwen_Shuiping_Kaoshi#HSK_2.0_(2010%E2%80%932021)">HSK 2.0</a>, which is why it is still present in the database — it's the one I'm used to. Missing information was filled from <a href="https://hanzidb.org/">HanziDB</a>, <a href="https://en.wiktionary.org/">Wiktionary</a>, and the meanings were taken from Unihan.</p>

  <p>Somewhere in 2022, I updated the database. I added a frequency list of multi-character words based on the <a href="https://challenges.hackingchinese.com/resources/stories/451-blcu-balanced-corpus-frequency-lists">BLCU Chinese Corpus</a>, taking approximately the top 100k values. By that moment, <a href="https://en.wikipedia.org/wiki/Zhongwen_Shuiping_Kaoshi#HSK_3.0_(2021%E2%80%932025)">HSK 3.0</a> already came out but didn't really go into effect. I added everything related to it, too.</p>

  <p>Finally, I revamped the database during the great reconstruction of my website in late 2026. HSK 3.0 finally went into effect and <a href="https://en.wikipedia.org/wiki/Zhongwen_Shuiping_Kaoshi#HSK_3.0_(2025-_Present)">updated the syllabus</a> <i>again</i>, so I updated all HSK 3.0 data and made it the primary one. I also used agents to prettify the entire sheet and parse pronunciations and meanings for words from <a href="https://cc-cedict.org/wiki/">CC-CEDICT</a>. The used frequency lists from the original creation are still the major ones used in academic works, so I did not change them. Thus, the current version of the database is well primed for the 2026 syllabus.</p>
</details>
