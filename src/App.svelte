<script>
  // Reconstructed from the compiled App3D component in the original bundle.
  import { client$1, events$1, miscutils, customEase } from './lib/chunks/app-core.js';
  import { global$1 } from './lib/chunks/app-world.js';
  import { mainController } from './lib/chunks/app-ui.js';
  import { PCFSoftShadowMap } from './lib/chunks/vendor-three-core.js';
  import Loader from './Loader.svelte';

  let { interactionNode = null, relativePath = '' } = $props();

  const ready = miscutils.deferred();
  let loader = $state(null);
  let canvasCnt = $state(null);
  let supported = $state(null);
  let started = false;

  $effect(() => {
    if (!canvasCnt || started) return;
    started = true;
    events$1.on('toggle_loader', (show) => {
      show ? loader.show() : loader.hide();
    });
    customEase('tweaked', 'M0,0 C0.388,0 0.441,0.356 0.496,0.496 0.553,0.641 0.647,1 1,1');
    const dpr =
      window.devicePixelRatio <= 2
        ? Math.min(window.devicePixelRatio, 1.15)
        : Math.min(window.devicePixelRatio, 1.5);
    (async () => {
      await global$1.init({
        canvasCnt: canvasCnt,
        interactionNode: interactionNode,
        relativePath: relativePath,
        fingers: 2,
        audioContext: true,
        contextMenu: false,
        DPR: dpr || 1,
        adaptiveDPR: true,
        shadowMap: true,
        shadowMapType: PCFSoftShadowMap,
      });
      const controller = new mainController();
      window.__ctrl = controller;
      await controller.ready;
      loader.hide();
      controller.start();
      ready.resolve(true);
    })();
  });

  (async () => {
    if (!client$1.capabilities.webgl2) {
      ready.resolve(false);
      supported = false;
    } else {
      supported = true;
    }
  })();
</script>

{#if supported === false}
  <div>Seems like WebGL2 is not supported by your browser 😰 Please update it to access the experience.</div>
{:else}
  <div id="webgl" bind:this={canvasCnt}></div>
  <style>
    /* js */
    div#webgl {
      display: block;
      position: absolute;
      width: 100%;
      height: 100%;
    }
  </style>
{/if}

<Loader bind:this={loader} />