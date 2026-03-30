import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,      // your custom port
    strictPort: true, // fails if port is busy
    open: true        // automatically opens browser
  }
});
