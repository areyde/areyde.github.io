---
layout: archive
title: "Datasets, benchmarks, & tools"
description: "Datasets, benchmarks, & tools in software engineering research developed or contributed to by Yaroslav Golubev."
permalink: /datasets_and_tools/
redirect_from:
  - /tools/
  - /tool/
  - /datasets/
  - /dataset/
author_profile: true
---

{% include base_path %}

<h2 class="site-highlights__title">Highlights</h2>

<div class="site-highlights site-highlights--three">
  <div class="site-highlight">{% include highlight-icon.html name="code" %}<span class="site-highlight__label">Benchmark / AI for Coding</span><span class="site-highlight__text"><a href="{{ base_path }}/datasets/long-code-arena">Long Code Arena</a>: six benchmarks for long-context code models</span></div>
  <div class="site-highlight">{% include highlight-icon.html name="visualization" %}<span class="site-highlight__label">Benchmark / Visualization</span><span class="site-highlight__text"><a href="{{ base_path }}/datasets/pandas-plot-bench">PandasPlotBench</a>: 175 human-curated tasks on plotting with LLMs</span></div>
  <div class="site-highlight">{% include highlight-icon.html name="notebook" %}<span class="site-highlight__label">Dataset / Jupyter Notebooks</span><span class="site-highlight__text"><a href="{{ base_path }}/datasets/june">JuNE</a>: 100 hours of fine-grained Jupyter notebook execution logs</span></div>
  <div class="site-highlight">{% include highlight-icon.html name="teaching" %}<span class="site-highlight__label">Dataset / Education</span><span class="site-highlight__text"><a href="{{ base_path }}/datasets/18k-cs-education-survey">18k CS Education Survey</a>: answers of 18,032 learners from 173 countries</span></div>
  <div class="site-highlight">{% include highlight-icon.html name="tokenizer" %}<span class="site-highlight__label">Tool / Tokenizer</span><span class="site-highlight__text"><a href="{{ base_path }}/tools/buckwheat">Buckwheat</a>: my multi-language tokenizer for source code identifiers</span></div>
  <div class="site-highlight">{% include highlight-icon.html name="ide" %}<span class="site-highlight__label">Tool / IDE Data</span><span class="site-highlight__text"><a href="{{ base_path }}/tools/koala">KOALA</a>: a plugin for experiments and data collection in IDEs</span></div>
</div>

<nav class="site-chips" aria-label="Sections">
  <a href="#datasets">Datasets & Benchmarks</a>
  <a href="#tools">Tools</a>
</nav>

<h2 id="datasets">Datasets & Benchmarks</h2>

<p class="site-muted"><i>With the advent of AI, benchmarks left the halls of academia and became mainstream in all conversations about technology.
From the very start, JetBrains Research published everything we were legally allowed to, and because of that, there are quite a few datasets and benchmarks that I had something to do with.</i></p>

{% for post in site.datasets %}
{% include archive-single.html %}
{% endfor %}

<h2 id="tools">Tools</h2>

<p class="site-muted"><i>In my research, I have personally developed and maintained only one tool: 
<a href="https://areyde.com/tools/buckwheat"><b>Buckwheat</b></a>, a multi-language tokenizer for extracting identifiers from source code.
However, I participated in the development of several other tools or applied them for the analysis of large corpora of code.</i></p>

{% for post in site.tools %}
{% include archive-single.html %}
{% endfor %}