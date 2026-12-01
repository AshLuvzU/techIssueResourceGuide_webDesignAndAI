---
title: Tech Resource Guide Web Design and AI
layout: base.njk
---
<div class="home">
<h1>Showcase for 11ty site</h1>

<p>Welcome! This is the home page of my 11ty website made to showcase different ways to use 11ty. Feel free to visit the guide tab for my Tech Issue Resource Guide on Web Design and AI, the gallery tab for a filterable gallery, and the globe tab for an interactive globe made with GlobeletJS.</p>

<h2>Interactive Counters</h2>

<is-land on:visible>

  <div id="counters">
    <div v-scope="Counter({ initialCount: 0 })">
      <p>First counter: <span v-text="count"></span></p>
      <button @click="increment">Add 1</button>
    </div>
    <div v-scope="Counter({ initialCount: 10 })">
      <p>Second counter: <span v-text="count"></span></p>
      <button @click="sincrement">Subtract 1</button>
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
          },
          sincrement() {
            this.count--
          }
        }
      }
      createApp({ Counter }).mount('#counters')
    </script>
  </template>

</is-land>
</div>