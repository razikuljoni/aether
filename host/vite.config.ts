import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: 'host',
      remotes: {
        remote_nav: 'http://localhost:5001/assets/remoteEntry.js',
        remote_telemetry: 'http://localhost:5002/assets/remoteEntry.js',
        remote_starmap: 'http://localhost:5003/assets/remoteEntry.js',
        remote_comms: 'http://localhost:5004/assets/remoteEntry.js',
      },
      shared: ['react', 'react-dom', 'zustand', 'framer-motion', '@aether/shared'],
    }),
  ],
  build: {
    target: 'esnext',
    modulePreload: false,
    minify: false,
    cssCodeSplit: false,
  },
  server: {
    port: 5000,
    strictPort: true,
  },
});
