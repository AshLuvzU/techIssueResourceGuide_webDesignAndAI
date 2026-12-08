---
title: Interactive Globe
layout: base.njk
permalink: globe.html
---
<div class="globe">
<h1>Interactive Globe</h1>

<p>Explore the interactive globe below.</p>
</div>
<is-land on:visible>
  <div
    id="globe"
    style="width: 100%; height: 500px; min-height: 400px;"
  ></div>

  <template data-island>
    <script type="module" src="js/threeScene.js"></script>
  </template>
</is-land>

<footer>
<is-land on:visible>
  <span id="footer-datetime"></span>
  <template data-island>
    <script type="module">
      const el = document.getElementById("footer-datetime");
      const now = new Date();
      el.textContent = new Intl.DateTimeFormat(undefined, {
        dateStyle: "medium", timeStyle: "short"
      }).format(now);
      el.setAttribute("datetime", now.toISOString());
    </script>
  </template>
</is-land>
</footer>