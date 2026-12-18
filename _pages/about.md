---
permalink: /about/
title: "About me"
description: "The personal website of Yaroslav Golubev, a Research Administrator from JetBrains Research. The website collects everything that I consider important in my life: research work, poetry, travels, and various random things I contributed to."
author_profile: true
redirect_from:
  - /about.html
---

{% include base_path %}

<div class="about-intro">
<div class="about-intro__text" markdown="1">

Hi, nice to meet you! My name is Yaroslav Golubev. Until recently, I worked as a Research Operations Lead and Data Analyst at [JetBrains Research](https://research.jetbrains.org/), where we built something really cool. I am also currently finishing a Master's degree in Religious studies of mystical and esoteric traditions.

I was born and raised in Saint Petersburg, the most beautiful city in the world. After the war started, I left Russia, traveled all the continents thanks to my work, and currently live in the lovely Belgrade, Serbia. I love philosophy, linguistics, history, Chinese language, and writing poetry. 

This page is more of an informal write-up of most things important to me, you can find my work history and CVs on a [separate page](https://areyde.com/career/). And, of course, feel free to drop me a line  on [email](mailto:yarogolubev@gmail.com) or [Telegram](https://t.me/areyde)!

<nav class="site-chips" aria-label="Sections">
  <a href="#background-education">Background &amp; Education</a>
  <a href="#research">Research</a>
  <a href="#other-work">Other work</a>
  <a href="#beyond-work">Beyond work</a>
</nav>

</div>
<figure class="framed-picture about-intro__portrait">
  <img src="{{ base_path }}/images/about/portrait.webp" width="960" height="1200" alt="Yaroslav Golubev outdoors beside a bouquet of dried flowers">
</figure>
</div>

<h2 id="background-education" style="margin-top: -5px;">Background & Education</h2>

Studying is my core passion. For a long time, I tried to answer to myself *why* exactly it is necessary, but at some point I stopped and realized that I simply love learning stuff for the sake of learning it. This, of course, does not make it useless — I think the world is becoming so mixed that knowing both technical sciences and humanities is finally actually valuable.

<ul class="about-education" role="list">
<li class="about-education__entry">
<img class="about-education__logo" src="{{ base_path }}/assets/career/itmo.png" width="192" height="192" alt="" loading="lazy">
<div markdown="1">

In 2018, I obtained a Bachelor's degree in <b>Applied Physics</b> from [ITMO University](https://en.itmo.ru/), with a major in laser technologies, wrote my first papers, and planned to become a researcher. While there, I worked as a lab assistant, a guide in the educational museum of optics, as well as a secretary in the International Students office. As part of that last one, I [represented Russian students](https://areyde.com/brics/) at an educational summit in Johannesburg. Every summer, I also worked with kids as a [camp counselor](https://areyde.com/summer_camps/).

</div>
</li>
<li class="about-education__entry">
<img class="about-education__logo" src="{{ base_path }}/assets/career/itmo.png" width="192" height="192" alt="" loading="lazy">
<div markdown="1">

In 2020, I obtained a Master's degree with honors in <b>Laser Technologies</b> from the same university,
with a major in biological and medical applications. During the first year, I worked as an engineer in the lab and a 
[scientific interviewer](https://areyde.com/interviews/) at the university's news portal, and also led the School of Laser Technologies for high school students. The timing was perfect: when the pandemic was starting, I investigated laser-virus interaction (to no great avail). While studying there, I joined JetBrains and started research in SE & AI.

</div>
</li>
<li class="about-education__entry">
<img class="about-education__logo" src="{{ base_path }}/assets/career/herzen.png" width="192" height="192" alt="" loading="lazy">
<div markdown="1">

In 2025, I obtained a Bachelor's degree with honors in <b>Philosophy</b> from the pedagogical [Herzen University](https://en.hspu.org/), with a major in philosophical anthropology. I personally focused on religious teachings, Eastern, and especially Chinese philosophy. During this time, I studied the [Chinese language](https://areyde.com/chinese/) and [served as an administrator](https://areyde.com/esotericism_and_eastern_studies/) in a research center dedicated to Eastern culture. In 2022, I moved to Belgrade and thus finished my education remotely.

</div>
</li>
<li class="about-education__entry">
<img class="about-education__logo" src="{{ base_path }}/assets/career/rcah.png" width="192" height="192" alt="" loading="lazy">
<div markdown="1">

Since 2025, I have been getting a remote Master's degree in <b>Religious Studies</b> from the [Russian Christian Academy for Humanities](https://rhga.ru/?siteLang=en), with a major in the history and anthropology of mystical and esoteric traditions. We live in a time of crisis, and it does not seem like it's goona end any time soon. Besides, secularization as initially envisioned never really happened, which is why I think this topic is as timely as it gets. I also [help out](https://areyde.com/esotericism_and_eastern_studies/) with running research conferences in the Association for the Study of Esotericism and Mysticism.

</div>
</li>
</ul>

I like teaching too! I gave lectures in a couple of universities and high schools as part of my main job, but I also managed a School of Laser Technologies for high school students and gave classes about Russian literature in the school that I graduated from. I really like public speaking in general and had the pleasure of giving talks on basically all topics mentioned above. Would love to do some more!

<h2 id="research" style="margin-top: -5px;">Research</h2>

<div class="about-research" markdown="1">
<figure class="framed-picture about-research__photo">
  <img src="{{ base_path }}/images/about/research.webp" width="960" height="1201" alt="Yaroslav Golubev in a tuxedo and bow tie" loading="lazy">
</figure>

<h3 style="margin-top: -1px;">Software Engineering & AI</h3>

While I used to carry out research of my own, I realized that I enjoy helping other people more, and became a <b>research administrator</b>, with the goal of supporting other researchers, both administratively and academically.
Nowadays, I mostly assist in different stages of projects: planning the work, conceptualizing research questions, conducting evaluations, analyzing data, and writing up the results. Throughout the years, this enabled me to touch on [all kinds of subjects](https://areyde.com/publications/), including AI in programming, computer science education, stack trace processing, Jupyter notebooks, code completion, code quality, serverless computing, psychology of programming, and others.
It is a great privilege to learn more about these areas from my colleagues. I also do a lot of [academic work](https://areyde.com/academic_work/) like reviewing papers and organizing conferences. The [IDE Workshop](https://ide-workshop.github.io/) is my greatest pride in this regard. 
While I used to teach more, I still occasionally give classes.

The overarching theme of <b>my own studies</b> in software engineering was mining large corpora of existing source code and analyzing them to discover various
patterns, as well as better understand how developers write software. While
I was lucky to participate in a number of [practical collaborations](https://areyde.com/datasets_and_tools/), my personal interest always leaned closer
to the analytical and the descriptive side of things. Specific topics of my research were:

* code clones,
* open-source software licenses,
* code changes (patterns and automatic fixes),
* refactorings,
* code and test smells,
* evolution of software ecosystems,
* AI assistants.

<h3 style="margin-top: -1px;">Laser Technologies</h3>

Before my work in software engineering, I used to [do research](https://areyde.com/physics_conferences/) in the field of laser physics.
While I did not get far, my studies related to laser-matter interaction, specifically, laser irradiation with ultra-short (femtosecond) pulses. 
With a major in laser technologies in biological and medical applications, my last studies were dedicated to combatting viruses, as well as creating colloidal solutions of nanoparticles with antibacterial properties (topical in 2020).

<h3 style="margin-top: -3px;">Humanities</h3>

Humanities are an important part of my life that takes place in parallel to my main job. My research in this regard exists mostly
as part of my education. In my philosophical degree, I studied Taoism a lot, especially Zhuangzi,
and conducted research about the concept of relativity in ancient Taoist texts. Now, as part of my religious studies,
I am exploring esoteric practices within Russian emigration in Yugoslavia a hundred years ago.

<a href="https://scholar.google.com/citations?user=qb_dl6AAAAAJ&hl=en">Google Scholar</a> says I have <b>{{ site.data.citations.total }}</b> citations and an h-index of <b>{{ site.data.citations.h_index }}</b>. Cool! (I wrote this auto-scraper, I am very proud of it, and I want to use it to the fullest!)

</div>

<h2 id="other-work" style="margin-top: -5px;">Other work</h2>

Above, I mentioned the research, academic, and educational aspects of my work as the **research administrator**, but they are not the only ones.
JetBrains Research is a fully fledged R&D department and reached ~100 people, so there is a lot of work for it to function properly.
I serve as a secretary in the department leadership, organize internal events and facilitate them, maintain documentation, and prepare reports for the company's management.
Most importantly, I try to improve the people's overall well-being.

Additionally, I work part-time as a **data analyst**, analyzing open-source repositories to help with various product decisions.
I studied the structure, features, dependencies, and prevalence of projects in Kotlin, Java, Python, C#, Go, JavaScript, PHP, Rust, and many other languages.
Through this research, I helped Kotlin itself, nearly all JetBrains IDEs, and some AI Products make concrete decisions: e.g., sunset Kotlin features, define the project structure in our build system, and prioritize AI libraries to support.
For the last two years, I have maintained the entire analytical pipeline by myself: finding tasks, operationalizing them, coming up with metrics, communicating the results, and following up to make sure they are useful.

<h2 id="beyond-work" style="margin-top: -5px;">Beyond work</h2>

**Writing**. I am, and always was, a very text-based person. I think in text, perceive the world in text, and that's how I started writing papers in the first place.
If I had to choose the most important thing I do in my life, that would be [writing poetry](https://areyde.com/poetry/). 
For inspiration, I draw on my favorite literature, namely, the Russian classics of the second half of the 19th century.
Sometimes I put random thoughts into [essays](https://areyde.com/notes/) and in my _days of yore_ I wrote and recorded a couple of [songs](https://areyde.com/music/).

**Even more humanities**. In addition to my philosophical and religious studies, more recently I also fell in love with history, from the dawn of time to ≈1929 (I really do not get along with the 20th century).
I particularly like Chinese history, the history of West Asia in the first centuries CE, Early Medieval times (Islam and the Tang dynasty), and the steppe history of Central Asia.
A narrow period from ≈1860s to the end of the First World War is my main inspiration and passion in everything — history, poetry, prose, paintings, classical music, and overall aesthetics.

**Chinese language**. Another major love of mine is the Chinese language. 
I learned it for my studies, but I also love analyzing its content, history, and evolution.
I created and maintain the [Chinese language database](https://areyde.com/chinese/), which includes character and word frequency lists, HSK 2.0 and HSK 3.0 levels, pinyin, meanings, radicals, and stroke counts.
It can be used to both analyze the language and learn it.

**Travel**. I like physical sports, in particular, [walking and biking](https://areyde.com/srbija/) a lot (and putting it on a map, of course).
I also wrote down and visualized [all the places where I have ever been](https://areyde.com/travels/): more than 350 cities and towns in 28 countries. Luckily, their number can only go up!
