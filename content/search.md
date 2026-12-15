---
layout: search
title: Search
subtitle: "Find a guide, a term or a page."
description: "Search every guide and page on Watcho Time."
url: /search/
sitemap:
  disable: true

---

<div class="search-page">
  <form class="search-page-form" action="/search/" method="get" role="search">
    <label class="sr-only" for="search-input">Search Watcho Time</label>
    <input type="search" id="search-input" name="q" placeholder="Search guides, terms and pages…" autocomplete="off">
    <button type="submit">Search</button>
  </form>

  <p id="search-status" class="search-status" role="status" aria-live="polite">Type a word or phrase to search the site.</p>
  <ul id="search-results" class="search-results"></ul>

  <noscript>
    <p>Search needs JavaScript. You can browse the <a href="/blog/">blog</a> or start with <a href="/basics/">Watch Basics</a>.</p>
  </noscript>
</div>
