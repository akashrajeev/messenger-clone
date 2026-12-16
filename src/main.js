/* by abeto - https://abeto.co (clone reconstruction of the webgl.js entry) */
import './app.css';
import { mount } from 'svelte';
import App from './App.svelte';

const VIEWPORT = 'width=device-width, initial-scale=1.0, shrink-to-fit=no, minimal-ui, viewport-fit=cover';
const existing = document.querySelector('meta[viewport]');
existing
  ? existing.setAttribute('content', VIEWPORT)
  : document.head.insertAdjacentHTML('beforeend', `<meta name="viewport" content="${VIEWPORT}">`);

window.__webgl = {
  events: null,
  start(t) {
    let r = null;
    if (t != null && t.cnt) r = t.cnt;
    else {
      r = document.createElement('div');
      r.id = 'app';
      document.body.prepend(r);
    }
    return mount(App, {
      target: r,
      props: {
        interactionNode: t?.interactionNode,
        relativePath: t?.relativePath,
      },
    });
  },
};

// Under a subpath deployment (GitHub Pages /<repo>/) the game resolves every asset
// from window.location.origin + relativePath, so derive the base segment from the page
// URL; stays '' on root-domain deployments and localhost dev.
const relativePath = location.pathname.split('/').filter(Boolean)[0] || '';
window.__webgl.start({ relativePath });