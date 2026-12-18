---
layout: archive
title: '(Almost) everything'
description: "A map of all the pages on the website."
permalink: /everything/
author_profile: true

# A crop lists the image width and its left and top offsets as percentages
# of the circular thumbnail. The source image keeps its proportions.
groups:
  - items:
      - title: 'About me'
        description: 'everything that you should know about me (if you care)'
        url: /about/
        image: /images/everything/about.webp
      - title: 'Professional experience'
        description: 'my career history and CVs'
        url: /career/
        image: /assets/career/jetbrains.png
  - title: 'Research'
    items:
      - title: 'Publications'
        description: 'all my papers — AI & SE, lasers, and a bit of humanities'
        url: /publications/
        chart: true
        image: /images/everything/publications.webp
        crop: [103.808, -1.325, -96.543]
      - title: 'Academic work'
        description: 'conferences, service, review, and teaching'
        url: /academic_work/
        image: /images/everything/academic-work.webp
        crop: [174.957, -37.179, -9.487]
      - title: 'Datasets, benchmarks, & tools'
        description: 'reusable artifacts from my research'
        url: /datasets_and_tools/
        image: /images/everything/datasets-and-tools.webp
        crop: [155.507, -10.87, -14.493]
      - title: 'Abstracts without proceedings'
        description: 'on laser physics at various local conferences in Russia'
        url: /physics_conferences/
        image: /images/everything/physics-conferences.webp
        crop: [308.434, -164.458, -22.892]
  - title: 'Data & Visualizations'
    items:
      - title: 'Chinese language database'
        description: 'character and word frequencies, HSK levels, learning, and more'
        url: /chinese/
        image: /images/everything/chinese.webp
        crop: [216.598, -58.402, -52.049]
      - title: 'Timeline of Western thought'
        description: 'philosophers, religious, and esoteric thinkers on one timeline'
        url: /western_thought/
        image: /images/everything/western-thought.webp
        crop: [109.408, -6.794, -45.122]
      - title: 'Character map of'
        title_emphasis: 'War and Peace'
        description: 'all named characters and all connections between them'
        url: /war_and_peace/?lang=en
        image: /images/everything/war-and-peace.webp
        crop: [170.946, -31.486, -26.486]
      - title: 'Rockin'' All Over the World'
        description: 'every place where I have ever been, with real plane trails'
        url: /travels/
        image: /images/everything/travels.webp
        crop: [142.157, -18.039, -5.686]
      - title: 'Istraživanje mesta u Srbiji'
        description: 'biking around Belgrade and Novi Sad'
        url: /srbija/
        lang: sr-Latn
        image: /images/everything/srbija.webp
        crop: [139.862, -15.517, -23.103]
  - title: 'Творчество'
    lang: ru
    items:
      - title: '«О природе»'
        description: 'бесконечно обновляемый сборник стихов'
        url: /poetry/
        lang: ru
        image: /images/everything/poetry.webp
        crop: [322.581, -130.645, -79.839]
      - title: 'Записки'
        description: 'эссе на случайные темы'
        url: /notes/
        lang: ru
        image: /images/everything/notes.webp
        crop: [814.595, -152.568, -141.216]
      - title: 'Photography'
        description: 'some of my favorite photos that I ever made'
        url: /photos/
        image: /images/everything/photos.webp
        crop: [153.651, -13.175, -5.556]
      - title: '«Дети»'
        description: 'музыкальный альбом, записанный с друзьями в 2017–2019'
        url: /music/
        lang: ru
        image: /images/everything/music.webp
        crop: [110.345, -5.31, -3.655]
  - title: 'Humanities'
    items:
      - title: 'Эзотериология и востоковедение'
        description: 'семинары и научные конференции, с которыми я помогаю'
        url: /esotericism_and_eastern_studies/
        lang: ru
        image: /images/esotericism/aiem.jpg
      - title: 'Library of humanities'
        description: 'my virtual library of finished books on humanities'
        url: /library/
        image: /images/everything/library.webp
        crop: [109.915, -5.949, -21.671]
      - title: 'Favorite philosophers'
        description: 'a completely unnecessary list of my favorite thinkers'
        url: /favorite_philosophers/
        image: /images/everything/favorite-philosophers.webp
        crop: [184.466, -29.903, -2.718]
  - title: 'Older & miscellaneous'
    items:
      - title: 'Interviews with researchers'
        description: 'my brief work at ITMO University (2019)'
        url: /interviews/
        image: /images/everything/interviews.webp
        crop: [190.476, -87.143, -10.476]
      - title: 'Редактура книг'
        description: 'для одного анонимного подполковника (2017–2020)'
        url: /editorship/
        lang: ru
        image: /images/everything/editorship.webp
        crop: [157.143, -28.571, -40.286]
      - title: 'WorldSkills'
        description: 'I participated in the Laser Technologies trade (2017)'
        url: /worldskills/
        image: /images/everything/worldskills.webp
        crop: [281.69, -99.296, -6.69]
      - title: 'Summer camps'
        description: 'my summer work with kids (2016–2018)'
        url: /summer_camps/
        image: /images/everything/summer-camps.webp
        crop: [196.923, -70.769, -6.769]
      - title: 'THE BRICS & EE Universities Summit'
        description: 'where I was a representative of Russian students (2016)'
        url: /brics/
        image: /images/everything/brics.webp
        crop: [154.301, -26.882, -24.194]
      - title: '"Pathologic"'
        description: 'translation of a cult classic video game I took part in (2015)'
        url: /pathologic/
        image: /images/everything/pathologic.webp
        crop: [393.571, -278.333, -6.429]
      - title: '"Areyde"'
        description: 'where the name comes from (2008)'
        url: /areyde/
        image: /images/everything/areyde.webp
        crop: [198.947, -43.86, -19.825]
---

{% include base_path %}

<p><i>Here lies (almost) everything that I consider to be myself.</i></p>

<div class="everything-index" markdown="0">
{% assign heading_index = 0 %}
{% for group in page.groups %}
  {% assign left_count = group.items.size | plus: 1 | divided_by: 2 %}
  {% if group.title %}
  {% assign heading_index = heading_index | plus: 1 %}
  <section class="poetry-year" aria-labelledby="everything-group-{{ heading_index }}">
    <h2 class="poetry-year__title" id="everything-group-{{ heading_index }}"{% if group.lang %} lang="{{ group.lang }}"{% endif %}>{{ group.title | escape }}</h2>
  {% endif %}
    <ul class="poem-list" role="list" style="--everything-rows: {{ left_count }}">
    {% for item in group.items %}
      <li class="poem-item">
        <span class="poem-item__icon{% if item.chart %} everything-index__chart{% endif %}" aria-hidden="true">
          {% if item.image %}
            {% if item.chart %}<span class="everything-index__chart-viewport">{% endif %}
            <img{% if item.crop %} class="everything-index__crop" style="--crop-width: {{ item.crop[0] }}%; --crop-left: {{ item.crop[1] }}%; --crop-top: {{ item.crop[2] }}%"{% endif %} src="{{ base_path }}{{ item.image }}" alt="" loading="lazy" decoding="async">
            {% if item.chart %}</span>{% endif %}
          {% endif %}
        </span>
        <div class="poem-item__body">
          <a class="poem-item__title" href="{{ base_path }}{{ item.url }}"{% if item.lang %} lang="{{ item.lang }}"{% endif %}>{{ item.title | escape }}{% if item.title_emphasis %} <em>{{ item.title_emphasis | escape }}</em>{% endif %}</a>
          <span class="poem-item__meta"{% if item.lang == 'ru' %} lang="ru"{% endif %}>{{ item.description | escape }}</span>
        </div>
      </li>
    {% endfor %}
    </ul>
  {% if group.title %}
  </section>
  {% endif %}
{% endfor %}
</div>
