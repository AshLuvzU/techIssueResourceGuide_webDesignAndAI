---
title: Tech Resource Guide Web Design and AI
layout: base.njk
---

<h1>Tech Resource Guide: Web Design and AI</h1>

<p>Welcome to my resource guide!</p>

<h2>Interactive Counters</h2>

<is-land on:visible>

  <div id="counters">
    <div v-scope="Counter({ initialCount: 5 })">
      <p>First counter: <span v-text="count"></span></p>
      <button @click="increment">+</button>
    </div>
    <div v-scope="Counter({ initialCount: 20 })">
      <p>Second counter: <span v-text="count"></span></p>
      <button @click="increment">+</button>
    </div>

  </div>

  <template data-island>
    <script type="module">
      import { createApp } from './js/petite-vue.js'
      function Counter(props) {
        return {
          count: props.initialCount,
          increment() {
            this.count++
          }
        }
      }
      createApp({ Counter }).mount('#counters')
    </script>
  </template>

</is-land>


<h2>Interactive Globe</h2>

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

<h2>Resource Gallery</h2>

<is-land on:visible>
  <div id="gallery" v-scope="Gallery()">
    <div class="gallery-filters">
      <button @click="filter = 'all'">All</button>
      <button @click="filter = 'web'">Web Design</button>
      <button @click="filter = 'ai'">Artificial Intelligence</button>
    </div>
    <div class="gallery-items">
  <div v-for="item in filteredItems" class="gallery-item">
    <img
      :src="item.image"
      :alt="item.title"
      class="gallery-image"
    >
    <h3 v-text="item.title"></h3>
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
    title: 'HTML and CSS',
    description: 'Learn the foundations of web design.',
    category: 'web',
    image: './img/css.png'
  },
  {
    title: 'JavaScript',
    description: 'Explore interactive web development.',
    category: 'web',
    image: './img/javascript.png'
  },
  {
    title: 'Generative AI',
    description: 'Explore artificial intelligence tools.',
    category: 'ai',
    image: './img/ai.png'
  }
],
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