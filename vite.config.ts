import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const glmKey = env.VITE_GLM_API_KEY || env.GLM_API_KEY || env.API_KEY;

  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
      proxy: {
        '/api/glm': {
          target: 'https://open.bigmodel.cn',
          changeOrigin: true,
          rewrite: (p) => p.replace(/^\/api\/glm/, '/api/paas/v4/chat/completions'),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              if (glmKey) {
                proxyReq.setHeader('Authorization', `Bearer ${glmKey}`);
              }
              console.log(`[proxy][glm] request -> ${proxyReq.method} ${proxyReq.path}`);
            });
            proxy.on('proxyRes', (proxyRes, req) => {
              console.log(`[proxy][glm] response ${proxyRes.statusCode} <- ${req.method} ${req.url}`);
            });
            proxy.on('error', (err, req) => {
              console.error(`[proxy][glm] error for ${req.method} ${req.url}:`, err.message);
            });
          }
        }
      }
    },
    plugins: [react()],
    define: {
      'process.env.API_KEY': JSON.stringify(env.VITE_GLM_API_KEY || env.GLM_API_KEY || env.API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      }
    }
  };
});
