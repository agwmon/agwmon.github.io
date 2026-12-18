---
permalink: /
title: "Sangwon Jang"
excerpt: "Sangwon Jang"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

<style>
.page__content h2 {
  display: block;
  box-sizing: border-box;
  width: 100%;
  margin: 2.2em 0 1em;
  padding: 0.55em 0.8em;
  border: 1px solid #e5e7eb;
  border-left: 4px solid #b8bec8;
  border-radius: 8px;
  background: linear-gradient(90deg, #f5f6f8, #fbfbfc);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}

/* Reserve enough space for a thumbnail beside each citation on the home page. */
@media (min-width: 57.8125em) {
  .page { padding-right: 7%; }
}
</style>

[[Google Scholar]({{ site.author.googlescholar }})] [[CV](https://drive.google.com/file/d/1wJxxufXnK3LqET7iD8nG28TUXXgGYRni/view?usp=sharing)]

Contact: sangwon.jang [at] kaist.ac.kr

## About

I am a PhD student at KAIST ([MLAI Lab](https://www.mlai-kaist.com/)), working under the supervision of [Sung Ju Hwang](http://www.sungjuhwang.com/).

I am interested in **world models for embodied agents**. In particular, I explore how **generative modeling** can help agents learn multimodal representations that enable them to anticipate physical interactions and guide their actions.

Last updated: Nov. 3, 2026

## Experience

<div style="display: flex; justify-content: space-between; gap: 1.5em; align-items: flex-start; margin-bottom: 0.8em;">
  <div>
    <span>Jul. 2026 - Oct. 2026</span><br>
    <span style="font-size: 1.08em;"><b>NVIDIA</b></span>
  </div>
  <div style="text-align: right;">
    <span>Santa Clara, CA</span><br>
    <span>PhD Intern</span>
  </div>
</div>

<h2 id="preprints">
  Preprints
  <span class="publication-note">* Equal contribution &nbsp; † Equal advising</span>
</h2>

{% include publication-list.html items=site.data.publications.preprints %}

<h2 id="publications">
  <span id="publications--equal-contribution---equal-advising">Publications</span>
  <span class="publication-note">(Full publication list on <a href="{{ site.author.googlescholar | escape }}">Google Scholar</a>)</span>
</h2>

{% include publication-list.html items=site.data.publications.published %}

<script defer src="{{ '/assets/js/publications.js' | relative_url }}"></script>
