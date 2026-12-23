import { defineConfig } from 'vite';
import { resolve } from 'path';
import fs from 'fs';

const demosDir = resolve(__dirname, 'demos');
const demoEntries = {};

if (fs.existsSync(demosDir)) {
  fs.readdirSync(demosDir).forEach((folder) => {
    const htmlPath = resolve(demosDir, folder, 'index.html');
    if (fs.existsSync(htmlPath)) {
      demoEntries[folder] = htmlPath;
    }
  });
}

export default defineConfig({
  base: '/Canvas-exercises/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        ...demoEntries,
      },
    },
  },
});