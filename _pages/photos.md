---
layout: archive
title: 'Photography'
description: "Some of my favorite photos that I ever made."
permalink: /photos/
author_profile: true
photo_viewer: true
og_image: /images/photos/photos-og.jpg
title_banner:
  text: Photography
  image: /images/photos/petals-banner.jpg
  image_small: /images/photos/petals-banner-1000.jpg
  position: 50% 50%
# The photos under the text, in this order, three in a row. Each is
# /images/photos/<image>.jpg (1600 px, opened in the viewer) and
# /images/photos/<image>-800.jpg (shown on the page).
gallery:
  - { image: belgrade-night, caption: "Belgrade, 2026" }
  - { image: risan, caption: "Risan, 2026" }
  - { image: tomba, caption: "Tomba, 2026" }
  - { image: carthage, caption: "Carthage, 2026" }
  - { image: rome, caption: "Rome, 2026" }
  - { image: rome-notebook, caption: "Rome, 2026" }
  - { image: rome-bernini, caption: "Rome, 2026" }
  - { image: berlin, caption: "Berlin, 2026" }
  - { image: rotterdam, caption: "Rotterdam, 2026" }
  - { image: amsterdam, caption: "Amsterdam, 2026" }
  - { image: vancouver, caption: "Vancouver, 2026" }
  - { image: tofino, caption: "Tofino, 2026" }
  - { image: toronto, caption: "Toronto, 2026" }
  - { image: iqaluit, caption: "Iqaluit, 2026" }
  - { image: ottawa, caption: "Ottawa, 2026" }
  - { image: rio-de-janeiro, caption: "Rio de Janeiro, 2026" }
  - { image: topcider, caption: "Belgrade, 2025" }
  - { image: belgrade-cross, caption: "Belgrade, 2025" }
  - { image: giza, caption: "Giza, 2025" }
  - { image: istanbul, caption: "Istanbul, 2025" }
  - { image: avala, caption: "Avala, 2024" }
  - { image: batajnica, caption: "Batajnica, 2024" }
  - { image: jakovo, caption: "Jakovo, 2024" }
  - { image: meljak, caption: "Meljak, 2024" }
  - { image: cabo-da-roca, caption: "Cabo da Roca, 2024" }
  - { image: slanci, caption: "Slanci, 2024" }
  - { image: belgrade, caption: "Belgrade, 2024" }
---

{% include base_path %}

{% comment %} The text with the framed photo on the right, exactly as tall as the text (cut at the sides as needed; on phones the whole photo, before the text); the photo opens whole in the viewer together with all the others. {% endcomment %}
<div class="text-picture text-picture--picture-first text-picture--fill" style="--picture-wide: 44%; --picture-focus: 60% 50%" data-photo-viewer>
<div class="text-picture__text" markdown="1">

Like all of us, whenever I took photos, I tried to do it as beautifully as I can. However, I never really liked it that much and posted stuff only haphazardly. This started to change after I moved to Serbia and especially after I started to travel — around the world to conferences and around Serbia on a bike. When I finally bought myself a phone with a good camera in Australia in 2023, I started taking this stuff somewhat seriously.

Gradually I understood what I like in photography — and it is surprisingly similar to what I pursue when writing poetry. I want to freeze the world. I do not seek movement or dynamics, on the contrary: I aim for a long time, try to calculate the symmetry with mathematical precision, and get as <i>static</i> and simple a shot as possible.

I post all my photos on <b><a href="https://www.instagram.com/areyde.elvgren/">Instagram</a></b>. Below are some of my favorites, taken from 2024 onwards. I include only a single shot from 2017 — the one I still probably love the most, though the beauty in this case comes not from my skills.

</div>
<figure class="text-picture__figure" style="--painting-ratio: 1">
  <div class="text-picture__inner">
    <div class="poem-painting__frame"><a class="photo-link" href="{{ base_path }}/images/photos/kotlin.jpg"><img src="{{ base_path }}/images/photos/kotlin-1000.jpg" width="1000" height="1000" alt="Kotlin, 2017"></a></div>
    <figcaption>Kotlin, 2017</figcaption>
  </div>
</figure>
</div>

<div class="photo-grid" data-photo-viewer>
{% for photo in page.gallery %}
  <figure class="photo-grid__item"><a class="photo-link" href="{{ base_path }}/images/photos/{{ photo.image }}.jpg"><img src="{{ base_path }}/images/photos/{{ photo.image }}-800.jpg" width="800" height="800" alt="{{ photo.caption }}" loading="lazy"></a><figcaption>{{ photo.caption }}</figcaption></figure>
{% endfor %}
</div>
