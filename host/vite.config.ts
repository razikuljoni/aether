import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  const isDev = command === 'serve';
  const defaultNav = isDev ? 'http://localhost:5001/assets/remoteEntry.js' : '/remotes/remote-nav/assets/remoteEntry.js';
  const defaultTelemetry = isDev ? 'http://localhost:5002/assets/remoteEntry.js' : '/remotes/remote-telemetry/assets/remoteEntry.js';
  const defaultStarmap = isDev ? 'http://localhost:5003/assets/remoteEntry.js' : '/remotes/remote-starmap/assets/remoteEntry.js';
  const defaultComms = isDev ? 'http://localhost:5004/assets/remoteEntry.js' : '/remotes/remote-comms/assets/remoteEntry.js';

  return {
    plugins: [
      react(),
      federation({
        name: 'host',
        remotes: {
          remote_nav: env.VITE_REMOTE_NAV_URL || defaultNav,
          remote_telemetry: env.VITE_REMOTE_TELEMETRY_URL || defaultTelemetry,
          remote_starmap: env.VITE_REMOTE_STARMAP_URL || defaultStarmap,
          remote_comms: env.VITE_REMOTE_COMMS_URL || defaultComms,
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
