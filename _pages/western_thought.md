---
layout: archive
title: 'The timeline of Western philosophy'
description: "A visual timeline of Western philosophy, with major philosophers organized by historical era and philosophical school."
permalink: /western_philosophy/
author_profile: true
redirect_from:
  - /western_thought/
---

{% include base_path %}

While studying philosophy, I find it helpful to keep some sort of notes. At the same time, writing fully-fledged
synopses is time-consuming, plus I don't think I will ever re-read them. Instead, I wanted some sort of a chart, which
I could look over with one glance, but that would systemize what I've learned. Thus, I decided to put all major philosophers 
on a timeline. On the one hand, it automatically provides a more-or-less ordered list that can be useful for remembering
ideas based on names, and on the other hand, it creates an important feeling of relativity, puts the dates in context,
reminding you that some philosophers from the "same" period were as far away from each other as the French Revolution is from us.

The list is mostly based on Reale and Antiseri's <i>"Il pensiero occidentale dalle origini ad oggi"</i> in three volumes,
with some additions from various sources. The list is divided into charts as follows:

* <b>Ancient</b> thought (71 names);
* <b>Medieval</b> thought (80 names);
* <b>Renaissance</b> thought (52 names);
* <b>Early Modern</b> thought (70 names);
* <b>Late Modern</b> thought (88 names);
* <b>Contemporary</b> thought (104 names).

<p style="color:#888888;"><i>Note: some dates are only approximate, and the categorization is mostly for my own convenience and the ease of learning, not always based on the shared school of thought. Moreover, while the majority of the presented people are "philosophers" in the default sense of the word, some are not, which is why Reale and Antiseri's book is called "Western thought", not "philosophy".</i></p>

<style>
  /* The timeline across the whole width of the text column; its button
     "Full screen" spreads it over the whole window, like the map of War and Peace. */
  .timeline-preview { position: relative; height: clamp(480px, 78vh, 820px); margin: 1.4em 0 0; }
  .timeline-surface { position: absolute; inset: 0; }
  .timeline-surface iframe { box-sizing: border-box; display: block; width: 100%; height: 100%; border: 1px solid var(--site-line); border-radius: var(--site-radius); background: var(--site-paper-tint); }
  html:has(.timeline-preview.is-expanded) { overflow: hidden; }
  html:has(.timeline-preview.is-expanded) .masthead { visibility: hidden; }
  .timeline-preview.is-expanded .timeline-surface { position: fixed; inset: 0; z-index: 10000; width: 100%; height: 100dvh; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: hidden; }
  .timeline-preview.is-expanded iframe { border: 0; border-radius: 0; }
</style>
<section class="timeline-preview" aria-label="Timeline of Western philosophy">
  <div class="timeline-surface">
    <iframe src="/assets/philosophy/timeline.html" title="Interactive timeline of Western philosophy"></iframe>
  </div>
</section>
