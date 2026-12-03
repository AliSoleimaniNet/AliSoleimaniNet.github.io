import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import glsl from 'vite-plugin-glsl';

export default defineConfig({
  base: '/',
  plugins: [glsl()],
  build: {
    target: 'es2022',
    sourcemap: false,
    rollupOptions: {
      // two pages: the English site and the Persian page at /fa/ (ignored by the --ssr prerender build)
      input: process.argv.includes('--ssr') ? undefined : { main: resolve(import.meta.dirname, 'index.html'), fa: resolve(import.meta.dirname, 'fa/index.html') },
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three';
          if (id.includes('node_modules/gsap')) return 'gsap';
          return undefined;
        },
      },
    },
  },
});
