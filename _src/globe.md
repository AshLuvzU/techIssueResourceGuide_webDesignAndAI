---
title: Interactive Globe
layout: base.njk
permalink: globe.html
---

<h1>Interactive Globe</h1>

<p>Explore the interactive globe below.</p>

<is-land on:visible>
  <div
    id="globe"
    style="width: 100%; height: 500px; min-height: 400px;"
  ></div>

  <template data-island>
    <script type="module" src="js/threeScene.js"></script>
  </template>
</is-land>
