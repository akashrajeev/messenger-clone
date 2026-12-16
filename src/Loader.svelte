<script>
  // Reconstructed from the compiled Loader component in the original bundle.
  import markup from './loader-markup.html?raw';
  import { client$1, createTween } from './lib/chunks/app-core.js';

  let el = $state(null);
  let showing = $state(!client$1.devScene);
  const opacity = { opacity: 0 };

  export function show() {
    showing = true;
  }

  export function hide() {
    if (!showing || !el) return;
    createTween(opacity, {
      to: { opacity: 0 },
      ease: 'power2.inOut',
      duration: 0.5,
      onUpdate: () => {
        el.style.opacity = opacity.opacity;
      },
      onComplete: () => {
        showing = false;
      },
    });
  }

  $effect(() => {
    if (showing)
      createTween(opacity, {
        to: { opacity: 1 },
        ease: 'power2.inOut',
        duration: 0.5,
        onUpdate: () => {
          if (el) el.style.opacity = opacity.opacity;
        },
      });
  });
</script>

{#if showing}
  <div bind:this={el}>{@html markup}</div>
{/if}