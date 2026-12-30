import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // GitHub Pages serves from /Security_Analyst_Portfolio/; Netlify sets VITE_BASE_PATH=/.
  base: process.env.VITE_BASE_PATH || '/Security_Analyst_Portfolio/',
  plugins: [react(), tailwindcss()],
});
