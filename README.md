# Messenger — 1:1 source rebuild of https://messenger.abeto.co

A faithful, readable source rebuild of abeto's WebGL 3D delivery game **Messenger**
(https://messenger.abeto.co), built as **Vite + Svelte 5 + three.js**. No design changes:
same scenes, same dialogue, same UI, same assets, verified by screenshot comparison against
the live original.

## Live deployment

**https://akashrajeev.github.io/messenger-clone/** — free GitHub Pages hosting.

- Delivery: `.github/workflows/deploy.yml` builds `dist/` on every push to `main` and deploys
  it with `actions/upload-pages-artifact` + `actions/deploy-pages` (Pages source = GitHub
  Actions). Redeploy = push to `main`.
- Subpath support: Vite `base: './'` plus `src/main.js` deriving `relativePath` from
  `location.pathname`, so all asset/worker URLs resolve under `/<repo>/` (verified locally by
  serving `dist/` under a fake subfolder and on the live URL). Worker script literals are
  rewritten to `client$1.absolutePath`-prefixed URLs by `tools/split.mjs` phase 3.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production bundle in dist/
npm run preview    # serve dist/
```

The game needs WebGL2. Under headless/software GL (SwiftShader) it runs at ~1.5 FPS once the
3D scene renders — the app clamps its ticker delta to 100 ms/tick (see `vendor-tween.js`), so
tween-time-gated sequences (intro `playInAnimation`, scene transitions) take much longer in
real time than on a GPU. That is original behavior, not a clone bug.

## Architecture

- **Svelte 5 shell** — `src/main.js` mounts `src/App.svelte` (reconstruction of the compiled
  `App3D` component, original bundle lines 76425-76484) plus `src/Loader.svelte`
  (the envelope LOADING overlay). `App.svelte` calls `global$1.init(...)`, constructs
  `mainController` (from `app-ui.js`), exposes it as `window.__ctrl` for debugging, and hides
  the loader when ready. `window.__webgl.start()` mirrors the original `webgl.js` entry.
- **The renderer canvas lives inside a CLOSED shadow root** created by the original code
  (`attachShadow({mode:"closed"})`, `App3D.js:46133`), appended to `#webgl`. Therefore
  `document.querySelectorAll('canvas')` returns 0 on both the original and this clone — DOM
  probes must not expect a canvas element. All 2D UI (dialogue boxes, name tags, buttons) is
  rendered *inside WebGL* by the scene2D composer; the DOM `#global-ui` divs under `#webgl`
  are hit-test proxies with `pointer-events:none`.
- **Game code** is the original bundle, split into ES modules by `tools/split.mjs`
  (acorn-based): each chunk is the exact original statement range, prettier-formatted, with
  computed cross-chunk imports/exports. Chunks stay readable and 1:1 with the original;
  they are not hand-rewritten.
- **Workers** (`public/assets/workers/*.js`) are the original compiled IIFE workers, reused
  verbatim: draco, glyph, msdf, geometry, bitmap, charactergeo, collision, exr. They derive
  their `libs/` paths from the asset URL, so `public/assets/libs/{draco,glyph}` must exist.
- **Assets** (`public/assets/`) mirror the original server tree: `geometries/` (Draco `.drc`
  avatar/NPC/planet models), `images/` (avif/png/ktx2), `audio/` (ogg), `fonts/`, `libs/`,
  `workers/`. Some URLs on the original server return the SPA HTML fallback instead of the
  file (e.g. `avatar-afk.drc`, `avatar-walk.drc`, `heading.json`); those are kept as fetched
  for parity — the game tolerates them.

## Component map

Source of truth: `src-ref/App3D.js` (the original bundle, prettier-formatted) and
`src-ref/webgl.js` (original entry). Line ranges are 1-based inclusive statement ranges in
that file; `src/lib/chunks/*` are generated from them by `tools/split.mjs`.

| Module | Original lines | Responsibility |
| --- | --- | --- |
| `vendor-svelte-runtime.js` | 1-1352 | Svelte 5 runtime (reactivity, `mount`) |
| `vendor-three-core.js` | 1353-30818 | three.js core (renderer, scene graph, loaders, math) |
| `vendor-tween.js` | 31259-31393 | tween/easing engine + global ticker (100 ms delta clamp) |
| `vendor-svgloader.js` | 31517-33052 | SVG path parsing/rasterizing (glyph shapes) |
| `app-core` | 30819-31258, 31394-31516, 33053-34688, 39655-39683 | client config, events bus, asset loaders (texture/geometry/audio/font), worker pool, `global$1` init/interaction wiring |
| `vendor-ktx2-gltf.js` | 34689-36031, 36032-39654 | KTX2/basis transcoder, bitmap/exr loaders, glTF parsing, Draco worker wrappers |
| `vendor-postprocessing.js` | 39684-45912 | composer, render passes, shader effects (outline, paper, grade) |
| `app-world.js` | 45913-56432 | world scene: planets, water, controls UI (`controlsCirlces`), character batched skinned meshes, physics medium |
| `app-characters.js` | 56433-63400 | character/avatar system: `INITIAL_DATA`, accessories, animations, `characterBatchedSkinnedMesh` |
| `app-npcs.js` | 63401-71350 | NPCs, quests (employee/caveman/scientists/temple/musician), dialogue content, multiplayer client |
| `app-ui.js` | 71351-76363 | `mainController`, scene state machine (intro → present), scene2D UI, DOM hit proxies, compiled App component |
| `src/App.svelte`, `src/Loader.svelte` | 76425-76484 (App) | hand-written Svelte 5 bootstrap replacing the compiled components |

Key original line references while debugging: touch events 33656-33686, `touches.init` 33747,
`global$1.init`/`initInteraction` 39895-39930, canvas/interactionNode 46127-46139, intro button
+ `playInAnimation` 65593-65841, `switchToPresent` 76273+, compiled App 76425-76484.

## Tooling (`tools/`)

- `split.mjs` — re-splits `src-ref/App3D.js` into the chunk modules after any bundle edit.
- `mirror-missing.mjs` — sweeps the bundle for asset-path literals and downloads anything
  missing from the original server (handles extension-less `.drc` paths and the
  `assets/geometries/` prefix).
- `fix-html-fallbacks.mjs` — re-fetches mirrored files that are SPA HTML fallbacks (0-byte or
  `<!DOCTYPE…`) from the correct path prefix.
- `clean-junk.mjs` — removes top-level duplicate dirs that duplicate `audio/` + `geometries/`.
- `shot.mjs`, `click.mjs`, `domfacts.mjs`, `probe-click.mjs`, `probe-fps.mjs`,
  `probe-raycast.mjs`, etc. — CDP (Chrome DevTools Protocol) probes: screenshots, synthetic
  clicks on the projected BEGIN button, DOM structure dumps, raycasts, FPS/state sampling.
  `probe-click.mjs <url> <out.png> <waitMs> <postMs> [cdpPort] ["x,y"]` works against both the
  clone and the live original (falls back to fixed screen coords when `window.__ctrl` is
  absent).
- `probe-sequence.mjs <url> <out.png> '[[x,y,waitAfterMs],...]' [cdpPort]` — multi-click
  sequence; each click is gated on real runtime state (button `_enabled`, `state !== "intro"`)
  and mapped through the live canvas rect (4th slot per click = NDC coords).
- `probe-begin-orig.mjs <url> <out.png> [cdpPort] ["x,y"]` — clicks BEGIN (mouse, then touch)
  and polls for the LOADING overlay to prove the transition triggered.
- `probe-webgl-dom.mjs`, `probe-bus.mjs` — DOM-inside-`#webgl` and event-bus diagnostics.

## Verification

- Intro scene matches the original glyph-for-glyph (zoomed title clip comparison:
  `capture-clone/zoom-title.png` vs `capture/zoom-title-orig.png`); BEGIN button present and
  clickable; DOM structure matches (`#app > #webgl > [shadow canvas, #global-ui]`).
- Clicking BEGIN transitions `window.__ctrl.state` from `intro` to `present`; the character,
  name tag, opening dialogue ("LOOKS LIKE I SLEPT IN… I BETTER START TODAY'S DELIVERIES.")
  and next-arrow all render (`capture-clone/present3.png`).
- Clicking the next-arrow advances the dialogue to the following line ("ALRIGHT,",
  `capture-clone/dialog-advance6.png`). The transition itself is ~50% flaky per click under
  SwiftShader on both sites; `probe-sequence.mjs` retries BEGIN until the state flips.
- Production build (`npm run build`) serves correctly via `vite preview`.

## Notes / parity quirks

- Under headless SwiftShader the BEGIN button's interaction enables at ~40 s on the clone and
  ~90-120 s on the live original (tween-time-gated `playInAnimation`, ticker clamped to
  100 ms/tick). Clicks before that are ignored by both sites — use the state gates in
  `tools/probe-sequence.mjs` rather than fixed sleeps.
- The canvas resizes after the intro (adaptive DPR), so the button's *visual* position in a
  late screenshot (~712,787) differs from its raycast hit region at click time (~711,693).
  Probe scripts click the projected hit position; both sites behave identically here.
- The live original was verified end-to-end with `tools/probe-begin-orig.mjs` (mouse click →
  LOADING overlay → present scene with the same dialogue); see `capture/present-orig.png`.

- `https://…/cdn-cgi/rum?` 404s on the clone because the Cloudflare beacon doesn't exist
  locally; the original only serves it on its own host.
- Headless capture runs need `--use-angle=swiftshader --enable-unsafe-swiftshader`.
- Quest progress and save data live in `localStorage` under `App3D_data`; multiplayer uses
  `wss://multiplayer-server-76608060529.us-central1.run.app` (same endpoint as the original).