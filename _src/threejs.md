---
title: Three.js Scene
layout: base.njk
---

<h1>My Three.js Scene</h1>

<p>Here is my interactive Three.js project.</p>

<is-land on:visible>
    <template data-island>
        <div id="scene-container"></div>
        <script type="module" src="js/threeScene.js"></script>
    </template>
</is-land>