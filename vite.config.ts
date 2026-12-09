import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the same build works at dentsun.github.io/iamdenton/,
// at the root of a user page, or behind a custom domain.
export default defineConfig({
  plugins: [react()],
  base: './',
});
