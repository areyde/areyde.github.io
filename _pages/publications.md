---
layout: archive
title: "Publications"
description: "The full list of publications of Yaroslav Golubev. The list mostly includes SE and AI research from JetBrains Research, but also some early work in physics from ITMO University and theses in humanities."
permalink: /publications/
author_profile: true
---

{% include base_path %}

<p class="publication-note"><i><b>C</b> — Conference papers. <b>J</b> — Journal papers. <b>T</b> — Theses. <b>P</b> — Pre-prints.</i></p>

<nav class="site-chips" aria-label="Fields of study">
  <span class="site-chips__label">Fields of study:</span>
  <a href="#se">Software Engineering & AI</a>
  <a href="#humanities">Humanities</a>
  <a href="#physics">Laser Technologies</a>
</nav>

<p class="publication-note"><i><a href="https://scholar.google.com/citations?user=qb_dl6AAAAAJ&hl=en">Google Scholar</a> says these publications have <b>{{ site.data.citations.total }}</b> citations. Cool!</i></p>

<p class="publication-note"><i>If you are interested in reusable artifacts from my publications, I have a dedicated list of <a href="https://areyde.com/datasets_and_tools/">datasets, benchmarks, and tools</a>.</i></p>


<h2 id="se">Software Engineering & AI</h2>

{% assign software_publications = site.publications | sort: "date" %}
{% assign previous_publication_year = "" %}
{% for post in software_publications reversed %}
  {% assign publication_year = post.date | date: "%Y" %}
  {% if publication_year != previous_publication_year %}
<h3 class="publication-year">{{ publication_year }}</h3>
    {% assign previous_publication_year = publication_year %}
  {% endif %}
  {% include archive-single.html %}
{% endfor %}

<h2 id="humanities">Humanities</h2>

{% for post in site.publicationsphilosophy reversed %}
{% include archive-single.html %}
{% endfor %}

<h2 id="physics">Laser Technologies</h2>

{% for post in site.publicationsphysics reversed %}
  {% include archive-single.html %}
{% endfor %}