import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const mediaDir = path.join(rootDir, 'public', 'media');
const ambientFile = fs.existsSync(path.join(mediaDir, 'ambient.mp3'))
  ? 'ambient.mp3'
  : fs.existsSync(path.join(mediaDir, 'ambient.aac'))
    ? 'ambient.aac'
    : '';

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/mandalorian-empire/' : '/',
  plugins: [react()],
  define: {
    __HAS_PORTRAIT_VIDEO__: JSON.stringify(fs.existsSync(path.join(mediaDir, 'portrait.mp4'))),
    __HAS_AMBIENT_AUDIO__: JSON.stringify(Boolean(ambientFile)),
    __AMBIENT_AUDIO_FILE__: JSON.stringify(ambientFile),
    __HAS_INTRO_VIDEO__: JSON.stringify(fs.existsSync(path.join(mediaDir, 'intro.mp4'))),
    __HAS_TELEMETRY_VIDEO__: JSON.stringify(fs.existsSync(path.join(mediaDir, 'telemetry-bg.mp4')))
  }
}));
