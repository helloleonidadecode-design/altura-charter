# Altura Studio testing mirror — refinement

Testing-only variant drawn from the previously created Altura Studio Offline artifact. Do not deploy or merge into main until the owner approves.

The root index now references studio.css, studio-app.js and studio-flight.js. The original v9 app.js, style.css, flight.js and src files are intentionally retained for comparison. The Studio bundle is an existing compiled artifact; it retains the Three.js/GSAP flight and cabin experience and reads the identical media/cabins.bin data via HTTP. The studio stylesheet and UI script are editable; rebuilding with the original v9 build command does not regenerate studio-flight.js.

Changes: a navigation and booking hierarchy pass; aircraft-led Studio hero tone, spacing and statistics; clearer sample charter disclosure; better responsive planner, fleet, route, gallery, form and modal controls; keyboard skip and calendar focus improvements; pause ornamental CSS animation when offscreen; distinguish sample fleet capacity and range errors. Unslop (Damir Sokolovsky, CC BY 4.0) and Impeccable (Apache-2.0) informed the design-review methodology; no third-party UI source was copied. Existing bundled GSAP 3.13 and Three.js are retained.

Verification: all 12 sections, unique markup IDs, static anchor and asset references, and JavaScript syntax verified; 19 image, font and cabin asset Git hashes matched the testing branch. Browser rendering and WebGL runtime validation still need to be completed in an environment with a working browser. Before live promotion, review desktop and mobile tour, search/round-trip/date/guest selection, sample itinerary download, keyboard focus, routes and cabin controls, and local enquiry preview. No booking or payment is sent.
