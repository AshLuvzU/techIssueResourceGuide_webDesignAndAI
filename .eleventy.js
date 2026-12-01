const esbuild = require("esbuild");

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("_src/_includes/");
  eleventyConfig.addPassthroughCopy("_src/css");
  eleventyConfig.addPassthroughCopy("./_src/img/");
  eleventyConfig.addPassthroughCopy({
    "node_modules/@11ty/is-land/is-land.js": "js/is-land.js",
    "node_modules/petite-vue/dist/petite-vue.es.js": "js/petite-vue.js",
  });
  eleventyConfig.addPassthroughCopy({
    "_src/klokantech-basic-style-geojson-fixed.json":
      "klokantech-basic-style-geojson-fixed.json",

    "_src/markers.xml": "markers.xml",
  });
  eleventyConfig.addPassthroughCopy({
    "_src/us-states.geojson": "us-states.geojson",
  });

  eleventyConfig.on("eleventy.before", async () => {
    await esbuild.build({
      entryPoints: ["_src/threeScene.js"],
      bundle: true,
      minify: true,
      format: "esm",
      outfile: "_site/js/threeScene.js",
      sourcemap: true,

      external: ["https://unpkg.com/*"],
    });

    console.log("Three.js scene bundled successfully!");
  });

  eleventyConfig.addWatchTarget("./_src/threeScene.js");

  return {
    dir: {
      input: "_src",
      output: "_site",
      includes: "_includes",
    },
  };
};
