---
permalink: /
title: "Yaroslav Golubev"
description: "The personal website of Yaroslav Golubev."
author_profile: true
hide_title: true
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

{% assign home_papers = site.publications | concat: site.publicationsphilosophy | concat: site.publicationsphysics | where_exp: "paper", "paper.status != 'thesis'" %}
{% assign home_latest_papers = home_papers | sort: "date" | reverse %}

<div class="home-research" markdown="0">
  <section class="home-research__publications" aria-labelledby="home-publications">
    <h3 class="home-research__publications-title" id="home-publications">
      <a class="home-research__link" href="{{ base_path }}/publications/">
        <span>Publications</span>
      </a>
    </h3>

    <div class="home-research__summary">
      <p>The list includes <strong>{{ home_papers.size }} papers and preprints</strong> in software engineering, AI, and laser physics, as well as my theses.</p>
      <a class="home-research__scholar" href="{{ site.author.googlescholar }}">
        <span class="site-highlight__label">Google Scholar</span>
        <span class="home-research__scholar-metrics">
          <span><strong>{{ site.data.citations.total }}</strong> citations</span>
          <span>h-index <strong>{{ site.data.citations.h_index }}</strong></span>
        </span>
      </a>
    </div>

    <section class="home-research__papers" aria-labelledby="home-latest-papers">
      <p class="home-research__papers-label" id="home-latest-papers">Latest three papers</p>
      {% for post in home_latest_papers limit: 3 %}
        {% include archive-single.html date=true %}
      {% endfor %}
    </section>
  </section>

  <nav class="home-research__links" aria-label="More research">
    <a class="home-research__link" href="{{ base_path }}/academic_work/">
      <span>
        <strong>Academic work</strong>
        <span class="home-research__link-description">conferences, service, review, and teaching</span>
      </span>
    </a>
    <a class="home-research__link" href="{{ base_path }}/datasets_and_tools/">
      <span>
        <strong>Datasets, benchmarks, &amp; tools</strong>
        <span class="home-research__link-description">reusable artifacts from my research</span>
      </span>
    </a>
  </nav>
</div>

<h2 class="home-section-heading" id="data-visualizations">Data &amp; Visualizations</h2>
