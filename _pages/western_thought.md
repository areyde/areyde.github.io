---
layout: archive
title: 'Timeline of Western thought'
description: "A visual timeline of Western philosophy, religious, and esoteric thought, with major philosophers and thinkers organized by historical era and school."
permalink: /western_thought/
og_image: /images/og/western-thought.jpg
author_profile: true
photo_viewer: true
redirect_from:
  - /western_philosophy/
---

{% include base_path %}

On this page, you can find a timeline of all the major Western thinkers. The list is partially based on Reale and Antiseri's <i><a href="https://www.amazon.it/pensiero-occidentale-dalle-origini-Magistrali/">"Il pensiero occidentale dalle origini ad oggi"</a></i> in three volumes, with many other additions from various sources and my further religious studies. Some dates are only approximate, and the categorization was mostly done for my own convenience and the ease of learning, not always based on a shared school of thought. The list includes all the people one would encounter in a classical philosophy class, but also major religious, mystical, and esoteric thinkers. <span class="timeline-wide-only">Click on the people and groups to read more about them. The timeline is easiest to explore in full screen.</span><span class="timeline-narrow-only">The timeline works on phones too — tap on people to learn more about them! — and can be expanded to full screen, but it is best explored on a computer.</span>

<style>
  /* The last sentence of the text above: one for computers, one for phones. */
  .timeline-narrow-only { display: none; }
  @media (max-width: 660px) { .timeline-wide-only { display: none; } .timeline-narrow-only { display: inline; } }
  /* The timeline across the whole width of the text column; its button
     "Full screen" spreads it over the whole window, like the map of War and Peace. */
  .timeline-preview { position: relative; height: clamp(480px, 78vh, 820px); margin: 1.4em 0 1.8em; }
  .timeline-surface { position: absolute; inset: 0; }
  .timeline-surface iframe { box-sizing: border-box; display: block; width: 100%; height: 100%; border: 1px solid var(--site-line); border-radius: var(--site-radius); background: var(--site-paper-tint); }
  html:has(.timeline-preview.is-expanded) { overflow: hidden; }
  html:has(.timeline-preview.is-expanded) .masthead { visibility: hidden; }
  .timeline-preview.is-expanded .timeline-surface { position: fixed; inset: 0; z-index: 10000; width: 100%; height: 100dvh; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: hidden; }
  .timeline-preview.is-expanded iframe { border: 0; border-radius: 0; }
</style>
<section class="timeline-preview" aria-label="Timeline of Western thought">
  <div class="timeline-surface">
    <iframe src="/assets/philosophy/timeline.html" title="Interactive timeline of Western thought"></iframe>
  </div>
</section>

<details class="site-story">
  <summary>How the chart was made</summary>

  <p>While studying philosophy, I needed to keep some notes. Writing fully-fledged synopses is time-consuming, and I don't think I ever re-read them even when I tried. Instead, I wanted some sort of a chart, which I could look over with one glance but that would systematize what I've learned. Thus, I decided to put all major philosophers on a timeline. On the one hand, this automatically provides a more-or-less ordered list that can be useful for remembering ideas based on names, and on the other, it creates an important feeling of relativity, puts the dates in context, reminding you that some philosophers from the "same" period were as far away from each other as the French Revolution is from us.</p>

  <p>I wrote out the initial data in 2023, when reading the amazing book <i>"Il pensiero occidentale dalle origini ad oggi"</i> by Reale and Antiseri, a book that is somehow translated into Russian but not English. I also added some names from other <a href="{{ base_path }}/library/#philosophy">books on philosophy</a> that I managed to read. Still, the collection of names was incredibly inconsistent, going far beyond the conservative definitions of "philosopher" but at the same time obviously not going far enough. In any case, having collected the data, I initially visualized it like this:</p>

  <div class="photo-grid photo-grid--charts" data-photo-viewer>
    <figure class="photo-grid__item"><a class="photo-link" href="{{ base_path }}/images/thought_1_ancient.png"><img src="{{ base_path }}/images/thought_1_ancient-800.jpg" width="800" height="734" alt="My old chart of Ancient thought" loading="lazy"></a><figcaption>Ancient thought (71 names)</figcaption></figure>
    <figure class="photo-grid__item"><a class="photo-link" href="{{ base_path }}/images/thought_2_medieval.png"><img src="{{ base_path }}/images/thought_2_medieval-800.jpg" width="800" height="730" alt="My old chart of Medieval thought" loading="lazy"></a><figcaption>Medieval thought (80 names)</figcaption></figure>
    <figure class="photo-grid__item"><a class="photo-link" href="{{ base_path }}/images/thought_3_renaissance.png"><img src="{{ base_path }}/images/thought_3_renaissance-800.jpg" width="800" height="728" alt="My old chart of Renaissance thought" loading="lazy"></a><figcaption>Renaissance thought (52 names)</figcaption></figure>
    <figure class="photo-grid__item"><a class="photo-link" href="{{ base_path }}/images/thought_4_early_modern.png"><img src="{{ base_path }}/images/thought_4_early_modern-800.jpg" width="800" height="728" alt="My old chart of Early Modern thought" loading="lazy"></a><figcaption>Early Modern thought (70 names)</figcaption></figure>
    <figure class="photo-grid__item"><a class="photo-link" href="{{ base_path }}/images/thought_5_late_modern.png"><img src="{{ base_path }}/images/thought_5_late_modern-800.jpg" width="800" height="728" alt="My old chart of Late Modern thought" loading="lazy"></a><figcaption>Late Modern thought (88 names)</figcaption></figure>
    <figure class="photo-grid__item"><a class="photo-link" href="{{ base_path }}/images/thought_6_contemporary.png"><img src="{{ base_path }}/images/thought_6_contemporary-800.jpg" width="800" height="728" alt="My old chart of Contemporary thought" loading="lazy"></a><figcaption>Contemporary thought (104 names)</figcaption></figure>
  </div>

  <p>The charts of Ancient and Medieval thought look nice, but they get progressively less useful as time moves forward, culminating in the absolute mess of Contemporary thought. In 2026, when revamping the whole website with agents, I returned to the chart and turned it into a somewhat more convenient visualization using Claude Code. I significantly expanded the list of philosophers, adding missing links, spiritual and esoteric thinkers, and fixing some errors in the process. While the choice of people is still not exactly consistent, I hope the chart can be of use to someone!</p>
</details>
