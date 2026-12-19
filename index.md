---
permalink: /
title: "Yaroslav Golubev"
description: "The personal website of Yaroslav Golubev."
author_profile: true
hide_title: true
visualization_cards:
  - url: /chinese/
    image: /images/chinese/unlocked-characters.png
    featured: true
  - url: /western_thought/
    image: /images/home/western-thought.webp
  - url: /war_and_peace/?lang=en
    image: /images/home/war-and-peace.webp
  - url: /travels/
    image: /images/home/travels.webp
humanities_cards:
  - url: /esotericism_and_eastern_studies/
    image: /images/home/esotericism-engraving.jpg
    mobile_image: /images/home/esotericism-engraving-mobile.jpg
  - url: /library/
    image: /images/home/library-interior.jpg
    brighten_image: true
  - url: /favorite_philosophers/
    image: /images/home/philosophers-painting.jpg
    brighten_image: true
    mobile_image: /images/home/philosophers-painting-mobile.jpg
---

{% include base_path %}

<div class="home-intro">
  <p class="home-intro__text">Hi, nice to meet you! My name is Yaroslav Golubev. I am a researcher and educator in the areas of software engineering and AI, having spent the last eight years at JetBrains Research, most recently as the Research Operations Lead. I am also in love with humanities: poetry, philosophy, linguistics, history, and everything in between. On the right, you can find write-ups about me in more personal and more professional style. Below, I briefly list all the various things that I am proud of and that you might find interesting.</p>

  <nav class="home-intro__links" aria-label="About and career">
    <a class="home-card home-card--about" href="{{ base_path }}/about/">
      <img class="home-card__photo" src="{{ base_path }}/images/about/portrait.webp" alt="" width="960" height="1200">
      <span class="home-card__copy">
        <strong class="home-card__title">About me</strong>
        <span class="home-card__description">Everything important in one short text</span>
      </span>
    </a>
    <a class="home-card home-card--career" href="{{ base_path }}/career/">
      <img class="home-card__photo" src="{{ base_path }}/assets/career/jetbrains.png" alt="" width="192" height="192">
      <span class="home-card__copy">
        <strong class="home-card__title">Professional experience</strong>
        <span class="home-card__description">My work history &amp; CVs</span>
      </span>
    </a>
  </nav>
</div>

<h2 class="home-section-heading" id="research">Research</h2>

{% assign everything = site.pages | where: "url", "/everything/" | first %}
{% assign home_research_group = everything.groups | where: "title", "Research" | first %}
{% assign home_publications_link = home_research_group.items | where: "url", "/publications/" | first %}
{% assign home_papers = site.publications | concat: site.publicationsphilosophy | concat: site.publicationsphysics | where_exp: "paper", "paper.status != 'thesis'" %}
{% assign home_latest_papers = home_papers | sort: "date" | reverse %}

<div class="home-research" markdown="0">
  <section class="home-research__publications" aria-labelledby="home-publications">
    <h3 class="home-research__publications-title" id="home-publications">
      <a class="home-research__link" href="{{ base_path }}{{ home_publications_link.url }}">
        {% include highlight-icon.html name="papers" %}
        <span>
          <strong>{{ home_publications_link.title | escape }}</strong>
          <span class="home-research__link-description">{{ home_publications_link.description | escape }}</span>
        </span>
      </a>
    </h3>

    <div>
      <div class="home-research__summary">
        <p>In total, I published <strong>{{ home_papers.size }} papers and preprints</strong>, including all the main software engineering venues like ICSE, FSE, and ASE. Some papers even received awards!</p>
        <a class="home-research__scholar" href="{{ site.author.googlescholar }}">
          <span class="site-highlight__label">Google Scholar</span>
          <span class="home-research__scholar-metrics">
            <span><strong>{{ site.data.citations.total }}</strong> citations</span>
            <span>h-index <strong>{{ site.data.citations.h_index }}</strong></span>
          </span>
        </a>
      </div>

      <section class="home-research__papers" aria-labelledby="home-latest-papers">
        <p class="home-research__papers-label" id="home-latest-papers">Three latest papers:</p>
        {% for post in home_latest_papers limit: 3 %}
          {% include archive-single.html date=true %}
        {% endfor %}
      </section>
    </div>
  </section>

  <nav class="home-research__links" aria-label="More research">
    <a class="home-research__link" href="{{ base_path }}/academic_work/">
      {% include highlight-icon.html name="teaching" %}
      <span>
        <strong>Academic work</strong>
        <span class="home-research__link-description">conferences, service, review, and teaching</span>
      </span>
    </a>
    <a class="home-research__link" href="{{ base_path }}/datasets_and_tools/">
      {% include highlight-icon.html name="scale" %}
      <span>
        <strong>Datasets, benchmarks, &amp; tools</strong>
        <span class="home-research__link-description">reusable artifacts from my research</span>
      </span>
    </a>
  </nav>
</div>

<h2 class="home-section-heading" id="data-visualizations">Data &amp; Visualizations</h2>

{% assign visualization_group = everything.groups | where: "title", "Data & Visualizations" | first %}
<nav class="home-visualizations" aria-labelledby="data-visualizations" markdown="0">
  {% for card in page.visualization_cards %}
    {% assign item = visualization_group.items | where: "url", card.url | first %}
    <a class="home-card{% if card.featured %} home-visualization--featured{% endif %}" href="{{ base_path }}{{ item.url }}">
      <img class="home-card__photo" src="{{ base_path }}{{ card.image }}" alt="" loading="lazy" decoding="async">
      <span class="home-card__copy">
        <strong class="home-card__title">{{ item.title | escape }}{% if item.title_emphasis %} <em>{{ item.title_emphasis | escape }}</em>{% endif %}</strong>
        <span class="home-card__description">{{ item.description | escape }}</span>
      </span>
    </a>
  {% endfor %}
</nav>

<h2 class="home-section-heading" id="creativity" lang="ru">Творчество</h2>

{% assign home_creativity_group = everything.groups | where: "title", "Творчество" | first %}
{% assign home_poetry_card = home_creativity_group.items | where: "url", "/poetry/" | first %}
{% assign home_poetry = site.pages | where: "url", "/poetry/" | first %}
{% assign home_poems = site.pages | where: "layout", "poem" | sort: "date" | reverse %}
{% assign home_favorites = home_poems | where: "favorite", true %}
{% assign home_favorite_sample = home_favorites | sample: 3 | sort: "date" | reverse %}
{% assign home_creative_links = "/notes/|/music/|/photos/" | split: "|" %}

<div class="home-creativity" lang="ru" markdown="0">
  <section class="home-creativity__poetry" aria-labelledby="home-poetry-title">
    <h3 class="home-creativity__poetry-heading" id="home-poetry-title">
      <a class="page__banner home-image-banner" href="{{ base_path }}{{ home_poetry.url }}">
        <img class="page__banner-image" src="{{ base_path }}{{ home_poetry.title_banner.image_small | default: home_poetry.title_banner.image }}" style="object-position: {{ home_poetry.title_banner.position }}" alt="" loading="lazy">
        <span class="page__banner-title">{{ home_poetry.title_banner.text | escape }}</span>
        <span class="home-image-banner__caption">{{ home_poetry_card.description | escape }}</span>
      </a>
    </h3>

    <section class="home-creativity__poems" aria-labelledby="home-new-poems-title">
      <h4 id="home-new-poems-title">Последние три стиха</h4>
      <ul class="poem-list" role="list">
        {% for poem in home_poems limit: 3 %}
          {% include poetry-item.html poem=poem %}
        {% endfor %}
      </ul>
    </section>

    <section class="home-creativity__poems" aria-labelledby="home-favorite-poems-title">
      <h4 id="home-favorite-poems-title">Три случайных любимых стиха</h4>
      <ul class="poem-list" id="home-favorite-poems" role="list">
        {% for poem in home_favorite_sample %}
          {% include poetry-item.html poem=poem %}
        {% endfor %}
      </ul>
      <template id="home-favorite-poem-pool">
        {% for poem in home_favorites %}
          {% include poetry-item.html poem=poem %}
        {% endfor %}
      </template>
    </section>
  </section>

  <nav class="home-creativity__links" aria-label="Другие творческие проекты">
    {% for url in home_creative_links %}
      {% assign project = site.pages | where: "url", url | first %}
      {% assign project_card = home_creativity_group.items | where: "url", url | first %}
      {% assign banner = project.title_banner %}
      {% assign banner_image = banner.image_small | default: banner.image %}
      {% if url == "/music/" %}
        <a class="page__banner home-image-banner home-creativity__album" href="{{ base_path }}{{ project.url }}" aria-label="{{ banner.text | escape }} — {{ project_card.description | escape }}">
          <picture>
            <source media="(max-width: 740px)" srcset="{{ base_path }}{{ banner_image }}">
            <img class="page__banner-image" src="{{ base_path }}/images/home/children-album.webp" alt="" loading="lazy">
          </picture>
          <span class="page__banner-title">{{ banner.text | escape }}</span>
          <span class="home-image-banner__caption">{{ project_card.description | escape }}</span>
        </a>
      {% else %}
        <a class="page__banner home-image-banner" href="{{ base_path }}{{ project.url }}"{% if url == "/photos/" %} lang="en"{% endif %}>
          <img class="page__banner-image" src="{{ base_path }}{{ banner_image }}" style="object-position: {{ banner.position }}" alt="" loading="lazy">
          <span class="page__banner-title">{{ banner.text | escape }}</span>
          <span class="home-image-banner__caption">{{ project_card.description | escape }}</span>
        </a>
      {% endif %}
    {% endfor %}
  </nav>
</div>

<script>
(() => {
  const list = document.getElementById('home-favorite-poems');
  const template = document.getElementById('home-favorite-poem-pool');
  const poems = Array.from(template.content.children);
  const remaining = poems.map((_, index) => index);
  const selected = [];
  while (selected.length < 3 && remaining.length) {
    const index = Math.floor(Math.random() * remaining.length);
    selected.push(remaining.splice(index, 1)[0]);
  }
  selected.sort((a, b) => a - b);
  list.replaceChildren(...selected.map(index => poems[index]));
})();
</script>

<h2 class="home-section-heading" id="humanities">Humanities</h2>

{% assign home_humanities = everything.groups | where: "title", "Humanities" | first %}
<nav class="home-humanities" aria-labelledby="humanities" markdown="0">
  {% for card in page.humanities_cards %}
    {% assign item = home_humanities.items | where: "url", card.url | first %}
    <a class="home-card{% if card.brighten_image %} home-card--bright-art{% endif %}" href="{{ base_path }}{{ item.url }}"{% if item.lang %} lang="{{ item.lang }}"{% endif %}>
      <picture class="home-humanities__art">
        {% if card.mobile_image %}<source media="(max-width: 740px)" srcset="{{ base_path }}{{ card.mobile_image }}">{% endif %}
        <img class="home-card__photo" src="{{ base_path }}{{ card.image | default: item.image }}" alt="" loading="lazy" decoding="async">
      </picture>
      <span class="home-card__copy">
        <strong class="home-card__title">{{ item.title | escape }}</strong>
        <span class="home-card__description">{{ item.description | escape }}</span>
      </span>
    </a>
  {% endfor %}
</nav>

<h2 class="home-section-heading" id="beyond">Beyond</h2>

{% comment %}
Night sky photograph by Jeremy Thomas, CC0, cropped to the sky.
https://commons.wikimedia.org/wiki/File:Rocky_Mountain_National_Park,_United_States_(Unsplash_pq2DJBntZW0).jpg
{% endcomment %}
<nav class="home-beyond" aria-labelledby="beyond" markdown="0">
  <a class="page__banner home-image-banner home-beyond__stars" href="{{ base_path }}/everything/">
    <img class="page__banner-image" src="{{ base_path }}/images/home/beyond-stars.webp" alt="" width="1440" height="593" loading="lazy" decoding="async">
    <span class="page__banner-title">Everything else</span>
    <span class="home-image-banner__caption">because even here, everything can't be listed</span>
  </a>
  <a class="page__banner home-image-banner home-beyond__alphyna" href="https://alphyna.org/" target="_blank" rel="noopener">
    <img class="page__banner-image" src="{{ base_path }}/images/home/alphyna.webp" alt="" width="1280" height="846" loading="lazy" decoding="async">
    <span class="page__banner-title">Alphyna</span>
    <span class="home-image-banner__caption">my beloved sister, the most talented person in the world</span>
  </a>
</nav>
