import * as globeletjs from "https://unpkg.com/globeletjs@0.1.6/dist/globelet.js";

const container = document.getElementById("globe");

if (!container) {
  console.error("Globe container #globe was not found.");
} else {
  // Prevent multiple initializations
  let globeStarted = false;

  // Wait until the globe container has a usable size
  function waitForContainer() {
    if (globeStarted) return;

    if (container.clientWidth > 0 && container.clientHeight > 0) {
      globeStarted = true;
      initializeGlobe();
    } else {
      requestAnimationFrame(waitForContainer);
    }
  }

  async function initializeGlobe() {
    try {
      const styleURL = new URL(
        "../klokantech-basic-style-geojson-fixed.json",
        import.meta.url,
      ).href;

      const markerURL = new URL("../markers.xml", import.meta.url).href;

      // Initialize GlobeletJS
      const globeAPI = await globeletjs.initGlobe({
        container,
        style: styleURL,
        center: [-100, 38.5],
        altitude: 6280,

        // Limit the map's internal rendering dimensions
        width: 2048,
        height: 1024,
      });

      console.log("Globelet initialized", globeAPI);

      console.log("Globe container size:", {
        width: container.clientWidth,
        height: container.clientHeight,
      });

      globeAPI.startAnimation();

      // Load XML markers
      const response = await fetch(markerURL);

      if (!response.ok) {
        throw new Error(`Could not load markers.xml: ${response.status}`);
      }

      const xmlString = await response.text();
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlString, "application/xml");

      if (xmlDoc.querySelector("parsererror")) {
        throw new Error("markers.xml contains invalid XML.");
      }

      const xmlMarkers = xmlDoc.getElementsByTagName("marker");

      Array.from(xmlMarkers).forEach((xmlMarker) => {
        const name = xmlMarker.getElementsByTagName("name")[0]?.textContent;

        const lng = parseFloat(
          xmlMarker.getElementsByTagName("lng")[0]?.textContent,
        );

        const lat = parseFloat(
          xmlMarker.getElementsByTagName("lat")[0]?.textContent,
        );

        if (!Number.isFinite(lng) || !Number.isFinite(lat)) {
          console.warn("Skipping invalid marker:", name);
          return;
        }

        const markerElement = document.createElement("div");

        markerElement.className = "custom-map-pin";
        markerElement.title = name || "Map marker";
        markerElement.style.width = "12px";
        markerElement.style.height = "12px";
        markerElement.style.backgroundColor = "red";
        markerElement.style.borderRadius = "50%";

        globeAPI.addMarker({
          element: markerElement,
          position: [lng, lat],
        });
      });
    } catch (error) {
      console.error("Globe initialization failed:", error);
    }
  }

  waitForContainer();
}
