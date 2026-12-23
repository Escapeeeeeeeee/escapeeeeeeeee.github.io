import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://escapeeeeeeeee.github.io',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  // Route only the approved demo files through our loopback preview during development.
  vite: { server: { proxy: { '/hgpa-od/': 'http://127.0.0.1:4173' } } }
});
