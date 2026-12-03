import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function localApiDevPlugin(): Plugin {
  return {
    name: 'local-api-dev-middleware',
    async configureServer(server) {
      await import('dotenv/config');
      server.middlewares.use('/api/contact', async (req, res, next) => {
        try {
          const mod = await server.ssrLoadModule('/api/contact.ts');
          await mod.default(req, res);
        } catch (err) {
          next(err);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localApiDevPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three-vendor': ['three'],
          'motion-vendor': ['framer-motion'],
          'icons-vendor': ['lucide-react'],
        },
      },
    },
  },
});
