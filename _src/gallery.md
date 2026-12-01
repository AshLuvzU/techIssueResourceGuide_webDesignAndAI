---
title: Resource Gallery
layout: base.njk
permalink: gallery.html
---
<div class="imgGallery">
<h1>Resource Gallery</h1>

<is-land on:visible>
  <div id="gallery" v-scope="Gallery()">
    <div class="gallery-filters">
      <button @click="filter = 'all'">All</button>
      <button @click="filter = 'web'">Web Design</button>
      <button @click="filter = 'ai'">Artificial Intelligence</button>
    </div>
    <div class="gallery-items">
  <div v-for="item in filteredItems" class="gallery-item">
    <h3 v-text="item.title"></h3>
    <img
      :src="item.image"
      :alt="item.title"
      class="gallery-image"
    >
    <p v-text="item.description"></p>

  </div>
</div>

  </div>

  <template data-island>
    <script type="module">
      import { createApp } from './js/petite-vue.js'
      function Gallery() {
        return {
          filter: 'all',
          items: [
  {
    title: 'CSS',
    description: 'CSS from this project in VSCodium.',
    category: 'web',
    image: './img/css.png'
  },
  {
    title: 'Markdown',
    description: 'Markdown from this project in VSCodium.', 
    category: 'web',
    image: './img/md.png'
  },
  {
    title: 'JavaScript',
    description: 'JS from this project in VSCodium.',
    category: 'web',
    image: './img/javascript.png'
  },
  {
    title: 'Generative AI',
    description: 'ChatGPT interface in the FireFox browser.',
    category: 'ai',
    image: './img/ai.png'
  }
],
          get filteredItems() {
            if (this.filter === 'all') {
              return this.items
            }
            return this.items.filter(
              item => item.category === this.filter
            )
          }
        }
      }
      createApp({ Gallery }).mount('#gallery')
    </script>
  </template>
</is-land>
</div>