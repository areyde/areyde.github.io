---
layout: archive
title: 'Summer camps'
description: "My work in summer camps."
permalink: /summer_camps/
og_image: /images/summer_camps/summer-camps-og.jpg
author_profile: true
photo_viewer: true

# The camps, as rows with their emblems (newest first). A camp:
#   title: the name, without quotes
#   url:   the camp's site
#   meta:  the years and my role
#   icon:  /images/summer_camps/<slug>.jpg (the emblem in a circle, 180x180)
camps:
  - title: Pioner summer camp
    url: https://cccpioner.ru/
    meta: 2018, musical director
    icon: /images/summer_camps/pioner.jpg
  - title: Karavella summer camp
    url: https://www.caravel.ru/index.php
    meta: 2016–2017, camp counselor
    icon: /images/summer_camps/karavella.jpg

# Rows of photos (see _includes/photo-gallery.html), in this order.
photos:
  - - src: /images/summer_camps/camp-forest.jpg
      small: /images/summer_camps/camp-forest-800.jpg
      ratio: 1.333
      alt: Me in the forest of a summer camp, in the green shirt of the students' team
    - src: /images/summer_camps/camp-grass.jpg
      small: /images/summer_camps/camp-grass-800.jpg
      ratio: 0.66
      alt: Me sitting on the grass in the team's shirt
    - src: /images/summer_camps/camp-shirts.jpg
      small: /images/summer_camps/camp-shirts-800.jpg
      ratio: 1
      alt: Students' team shirts covered in patches and badges
  - - src: /images/summer_camps/camp-cards.jpg
      small: /images/summer_camps/camp-cards-800.jpg
      ratio: 1.313
      alt: Me as a cowboy playing cards at a students' teams event
    - src: /images/summer_camps/camp-ukulele.jpg
      small: /images/summer_camps/camp-ukulele-800.jpg
      ratio: 1.5
      alt: Me lying on pallets and playing the ukulele
    - src: /images/summer_camps/camp-sailor.jpg
      small: /images/summer_camps/camp-sailor-800.jpg
      ratio: 0.667
      alt: Me dressed as a sailor, with drawn-on tattoos
---

{% include base_path %}

From 2016 to 2018 I was an active member of a university students' team, working at summer camps every summer.
For the first two years, I was a "camp counselor", meaning curating and caring for a group of 20–25 kids of various ages, 
while in the third year, I was the "musical director" of a summer camp (while ironically not being able to sing or play 
anything except for a ukulele). Since this coincided with my most care-free youth and earned me some little money
to travel by myself for the first time, I remember those summers with love!

{% comment %} The camps as rows with their emblems, like the interviews; then the photos. {% endcomment %}
<ul class="poem-list notes-list">
  {% for c in page.camps %}
  <li class="poem-item">
    <a class="poem-item__icon" href="{{ c.url }}" tabindex="-1" aria-hidden="true"><img src="{{ base_path }}{{ c.icon }}" alt="" loading="lazy"></a>
    <div class="poem-item__body">
      <a class="poem-item__title" href="{{ c.url }}">{{ c.title }}</a>
      <span class="poem-item__meta">{{ c.meta }}</span>
    </div>
  </li>
  {% endfor %}
</ul>

{% include photo-gallery.html %}
