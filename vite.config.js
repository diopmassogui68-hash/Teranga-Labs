import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const pages = [
  ['expertises', 'Expertises'],
  ['studio', 'Studio'],
  ['contact', 'Parlons projet'],
];

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'static-page-entries',
      enforce: 'post',
      generateBundle(_, bundle) {
        const home = bundle['index.html'].source;
        for (const [path, title] of pages) {
          this.emitFile({
            type: 'asset',
            fileName: path + '/index.html',
            source: home.replace(/<title>.*?<\/title>/, '<title>' + title + ' — Téranga Labs</title>'),
          });
        }
      },
    },
  ],
  server: { port: 5173, strictPort: false, allowedHosts: true },
});
