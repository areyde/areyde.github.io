---
layout: archive
title: 'Interviews with researchers at ITMO University'
description: "The results of my work at ITMO University in 2019: interviews with researchers with the goal of promoting popular science."
permalink: /interviews/
author_profile: true

# The interviews, in the order they came out. An interview:
#   title: the title, without quotes
#   url:   the article on the ITMO News Portal
#   date:  when it came out
#   icon:  /images/interviews/<slug>.jpg (the round photo of the researcher, 180x180)
interviews:
  - title: 'Interdisciplinary Innovations at ITMO University: In Conversation With ChemBio Professor Ekaterina Skorb'
    url: https://news.itmo.ru/en/news/8299/
    date: March 1, 2019
    icon: /images/interviews/skorb.jpg
  - title: Quantum Physicist Oleksandr Kyriienko on the Future of Computing and Making a Career in Science
    url: https://news.itmo.ru/en/news/8275/
    date: March 5, 2019
    icon: /images/interviews/kyriienko.jpg
  - title: Materials Scientist Alexandre Nominé on Challenges of his Field, Learning Russian, and Creativity at ITMO University
    url: https://news.itmo.ru/en/news/8316/
    date: March 7, 2019
    icon: /images/interviews/nomine.jpg
  - title: Scientist Evgeny Belyaev on the Challenges of Video Encoding, Limits of Compression, and Future of Streaming
    url: https://news.itmo.ru/en/news/8345/
    date: March 26, 2019
    icon: /images/interviews/belyaev.jpg
  - title: 'At the Intersection of Sciences: Bioinformatics Specialist Nikita Alexeev on Challenges of DNA Research'
    url: https://news.itmo.ru/en/news/8463/
    date: May 2, 2019
    icon: /images/interviews/alexeev.jpg
---

{% include base_path %}

In the early months of 2019, I briefly worked at the <a href="https://news.itmo.ru/en/">ITMO University News Portal</a>, where I conducted five interviews with researchers in very different fields. They then gradually came out after I had already left for JetBrains. It is interesting that this short span of interviews illustrates my own transition very well: from natural science to computer science and interdisciplinary research. In a twist of irony, I later met the last interviewee at the JetBrains offices, because the company was affiliated with the Bioinformatics Institute.

{% comment %}
  The same rows as the essays on /notes/: the researcher's photo in a circle,
  the title, and the date.
{% endcomment %}
<ul class="poem-list notes-list">
  {% for i in page.interviews %}
  <li class="poem-item">
    <a class="poem-item__icon" href="{{ i.url }}" tabindex="-1" aria-hidden="true"><img src="{{ base_path }}{{ i.icon }}" alt="" loading="lazy"></a>
    <div class="poem-item__body">
      <a class="poem-item__title" href="{{ i.url }}">{{ i.title }}</a>
      <span class="poem-item__meta">{{ i.date }}</span>
    </div>
  </li>
  {% endfor %}
</ul>
