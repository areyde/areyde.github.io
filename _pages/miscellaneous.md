---
layout: archive
title: 'Everything'
description: "A map of all the pages on the website."
permalink: /everything/
author_profile: true
---

{% include base_path %}

<p><i>Here lies (almost) everything that I consider to be myself.</i></p>

<div class="everything-index" markdown="0">
{% assign heading_index = 0 %}
{% for group in site.data.everything %}
  {% assign left_count = group.items.size | plus: 1 | divided_by: 2 %}
  {% if group.title %}
  {% assign heading_index = heading_index | plus: 1 %}
  <section class="poetry-year" aria-labelledby="everything-group-{{ heading_index }}">
    <h2 class="poetry-year__title" id="everything-group-{{ heading_index }}"{% if group.lang %} lang="{{ group.lang }}"{% endif %}>{{ group.title | escape }}</h2>
  {% endif %}
    <ul class="poem-list" role="list" style="--everything-rows: {{ left_count }}">
    {% for item in group.items %}
      {% assign item_href = item.url %}
      {% unless item.url contains '://' %}{% assign item_href = item.url | prepend: base_path %}{% endunless %}
      <li class="poem-item">
        <span class="poem-item__icon{% if item.chart %} everything-index__chart{% endif %}{% if item.extend_edges %} everything-index__icon--extend-edges{% endif %}"{% if item.crop %} style="--crop-width: {{ item.crop[0] }}%; --crop-left: {{ item.crop[1] }}%; --crop-top: {{ item.crop[2] }}%{% if item.extend_edges %}; --crop-image: url('{{ base_path }}{{ item.image }}'){% endif %}"{% endif %} aria-hidden="true">
          {% if item.image %}
            {% if item.chart %}<span class="everything-index__chart-viewport">{% endif %}
            <img{% if item.crop %} class="everything-index__crop"{% endif %} src="{{ base_path }}{{ item.image }}" alt="" loading="lazy" decoding="async">
            {% if item.chart %}</span>{% endif %}
          {% endif %}
        </span>
        <div class="poem-item__body">
          <a class="poem-item__title" href="{{ item_href | escape }}"{% if item.new_tab %} target="_blank" rel="noopener"{% endif %}{% if item.lang %} lang="{{ item.lang }}"{% endif %}>{{ item.title | escape }}{% if item.title_emphasis %} <em>{{ item.title_emphasis | escape }}</em>{% endif %}</a>
          <span class="poem-item__meta"{% if item.lang == 'ru' %} lang="ru"{% endif %}>{{ item.description | escape }}{% if item.year %} ({{ item.year | escape }}){% endif %}</span>
        </div>
      </li>
    {% endfor %}
    </ul>
  {% if group.title %}
  </section>
  {% endif %}
{% endfor %}
</div>
