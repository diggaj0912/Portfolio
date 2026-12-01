import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  if (mode === 'production' && (!env.VITE_SITE_URL || env.VITE_SITE_URL.includes('example.com'))) {
    console.warn('\n⚠  VITE_SITE_URL is not set — LinkedIn/X previews need an absolute URL. See README → Deploy.\n');
  }
  return {
    plugins: [react()],
    build: {
      target: 'es2020',
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks: { motion: ['framer-motion'], react: ['react', 'react-dom'] },
        },
      },
    },
  };
});
