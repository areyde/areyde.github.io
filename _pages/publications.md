---
layout: archive
title: "Publications"
description: "The full list of publications of Yaroslav Golubev. The list mostly includes SE and AI research from JetBrains Research, but also some early work in physics from ITMO University and theses in humanities."
permalink: /publications/
author_profile: true
---

{% include base_path %}

{% comment %} Numbers for the highlights come from the publications themselves, so they stay current. {% endcomment %}
{% assign count_a_star = 0 %}
{% assign count_a = 0 %}
{% assign count_q1 = 0 %}
{% assign all_publications = site.publications | concat: site.publicationsphilosophy | concat: site.publicationsphysics %}
{% for publication in all_publications %}
  {% assign kind = publication.counter_id | slice: 0 %}
  {% comment %} Journal-first papers presented at conferences are journal papers (J), so they only count as journals. {% endcomment %}
  {% if kind == "C" and publication.level == "A*" %}{% assign count_a_star = count_a_star | plus: 1 %}
  {% elsif kind == "C" and publication.level == "A" %}{% assign count_a = count_a | plus: 1 %}
  {% elsif kind == "J" and publication.level == "Q1" %}{% assign count_q1 = count_q1 | plus: 1 %}{% endif %}
{% endfor %}

<div class="site-highlights site-highlights--three">
  <div class="site-highlight">{% include highlight-icon.html name="papers" %}<span class="site-highlight__label">Papers</span><span class="site-highlight__text">{{ count_a_star | plus: count_a }} papers at A*- and A-level conferences, {{ count_q1 }} papers in Q1 journals</span></div>
  <div class="site-highlight">{% include highlight-icon.html name="awards" %}<span class="site-highlight__label">Awards</span><span class="site-highlight__text">SIGSOFT Distinguished Paper @ MSR, Best Tool Demo @ ICSME</span></div>
  <a class="site-highlight site-highlight--stat" href="https://scholar.google.com/citations?user=qb_dl6AAAAAJ&hl=en">{% include highlight-icon.html name="scholar" %}<span class="site-highlight__label">Google Scholar</span><span class="site-highlight__stat"><span class="site-highlight__number">{{ site.data.citations.total }}</span><span class="site-highlight__text"><span class="site-highlight__line">citations<span class="site-highlight__comma">,</span></span> <span class="site-highlight__line">h-index {{ site.data.citations.h_index }}</span></span></span></a>
  <div class="site-highlight">{% include highlight-icon.html name="impact" %}<span class="site-highlight__label">Impact</span><span class="site-highlight__text">Our 2025 <a href="https://arxiv.org/abs/2406.07765">study about the usage of AI assistants</a> has 250+ citations</span></div>
  <div class="site-highlight">{% include highlight-icon.html name="scale" %}<span class="site-highlight__label">Scale</span><span class="site-highlight__text">Largest <a href="https://arxiv.org/abs/2107.07357">survey on software refactoring</a> in academic literature</span></div>
  <div class="site-highlight">{% include highlight-icon.html name="humanities" %}<span class="site-highlight__label">Humanities</span><span class="site-highlight__text">My <a href="https://areyde.com/files/bachelor2.pdf">thesis about the concept of relativity in the <i>Zhuangzi</i></a> (in Russian)</span></div>
</div>

<p class="publication-note"><i>If you are interested in reusable artifacts from my publications, I have a dedicated list of <a href="https://areyde.com/datasets_and_tools/">datasets, benchmarks, and tools</a>.</i></p>

<nav class="site-chips" aria-label="Fields of study">
  <span class="site-chips__label">Fields of study:</span>
  <a href="#se">Software Engineering & AI</a>
  <a href="#humanities">Humanities</a>
  <a href="#physics">Laser Technologies</a>
</nav>


<h2 id="se">Software Engineering & AI</h2>

{% assign software_publications = site.publications | sort: "date" | reverse %}
{% assign publication_years = software_publications | group_by_exp: "post", "post.date | date: '%Y'" %}
{% comment %} The publications by year. The year stays pinned while its entries are in view: in a column on the right on desktop, with a thin line running along its entries, and as a bar under the header on phones (see .publication-timeline in areyde.css). {% endcomment %}
<div class="publication-timeline">
{% for year in publication_years %}
<section class="publication-year-group">
<h3 class="publication-year"><span>{{ year.name }}</span></h3>
{% for post in year.items %}
  {% include archive-single.html %}
{% endfor %}
</section>
{% endfor %}
</div>

<h2 id="humanities">Humanities</h2>

{% for post in site.publicationsphilosophy reversed %}
{% include archive-single.html %}
{% endfor %}

<h2 id="physics">Laser Technologies</h2>

{% for post in site.publicationsphysics reversed %}
  {% include archive-single.html %}
{% endfor %}