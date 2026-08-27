import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      federation({
        name: 'host',
        remotes: {
          remote_nav: env.VITE_REMOTE_NAV_URL || 'http://localhost:5001/assets/remoteEntry.js',
          remote_telemetry: env.VITE_REMOTE_TELEMETRY_URL || 'http://localhost:5002/assets/remoteEntry.js',
          remote_starmap: env.VITE_REMOTE_STARMAP_URL || 'http://localhost:5003/assets/remoteEntry.js',
          remote_comms: env.VITE_REMOTE_COMMS_URL || 'http://localhost:5004/assets/remoteEntry.js',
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
  };
});
