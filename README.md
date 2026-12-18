# Altura

A private charter concept built with Three.js and GSAP ScrollTrigger. The aircraft, availability and prices are illustrative. The flight planner runs in the browser and downloads a text itinerary. It sends no booking or payment requests.

[Open the GitHub Pages demo](https://helloleonidadecode-design.github.io/altura-charter/?v=9#charter)

Scroll through the centered title or choose **Scroll to fly** for the opening pass to the flight deck. **Play tour** continues through the rest of the aircraft and landing.

[View the flight deck](https://helloleonidadecode-design.github.io/altura-charter/?v=9#cockpit), [step inside the 3D cabin](https://helloleonidadecode-design.github.io/altura-charter/?v=9#interior), [play the tour](https://helloleonidadecode-design.github.io/altura-charter/?v=9#tour) or [watch the finale](https://helloleonidadecode-design.github.io/altura-charter/?v=9#finale). On the globe, drag to rotate, select a route to recenter, or use the arrow keys and Enter.

[Replay the landing](https://helloleonidadecode-design.github.io/altura-charter/?v=9#arrival) to jump directly to the approach. The last chapter button starts the same short sequence.

[About us](https://helloleonidadecode-design.github.io/altura-charter/?v=9#about) · [Contact us](https://helloleonidadecode-design.github.io/altura-charter/?v=9#contact) · [Footer](https://helloleonidadecode-design.github.io/altura-charter/?v=9#footer)

The demo contact form prepares an enquiry in your browser. You can include your current trip, preview the message and copy it. Nothing is sent to a charter desk.

## Development

Serve the root directory over HTTP, for example with `python -m http.server 8000`, then visit `http://localhost:8000/`. The checked-in build runs without a package install.

- Edit the page in `index.html`, styles in `style.css` and booking, gallery, routes and globe in `app.js`.
- The title effect in `src/vapor.js` uses the existing Three.js renderer and the dimensions of the heading to turn each word into a moving cloud. WebGL 2 is optional. Reduced motion keeps the heading static.
- Edit the aircraft geometry in `src/aircraft.js`, runway and contact effects in `src/airfield.js`, approach physics in `src/motion.js`, 3D interiors and camera in `src/interior.js` and `src/rooms.js` and scroll sequence in `src/flight.js`.
- The cabin geometry in `src/cabin.js` and `src/joinery.js` shares an atlas with `media/cabins.bin`. Run `node bake-light.cjs` after editing geometry and commit the resulting data. `src/materials.js` combines ambient occlusion and sunlight from the atlas with real-time reflections.
- After changing the 3D source, run `npm install` followed by `npm run build` and commit the updated root `flight.js` bundle. GitHub Pages serves the root of `main`.
- The pre-rendered aircraft views under `media` provide a fallback on browsers without WebGL 2. Reduced motion uses discrete chapter views.

The motion bundle includes Three.js and GSAP. The locally hosted fonts are Inter and IBM Plex Mono. See `licenses.txt` and the notices in `flight.js`.
