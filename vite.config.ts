import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'rss-proxy',
      configureServer(server) {
        server.middlewares.use('/api/rss', async (req, res) => {
          const url = new URL(req.url!, `http://${req.headers.host}`).searchParams.get('url');
          if (!url) {
            res.statusCode = 400;
            return res.end('Missing url parameter');
          }
          try {
            const response = await fetch(url);
            const text = await response.text();
            res.setHeader('Content-Type', 'text/xml; charset=utf-8');
            res.end(text);
          } catch (err) {
            res.statusCode = 500;
            res.end('Failed to fetch RSS');
          }
        });
      },
    },
  ],
    server: {
    proxy: { "/api": "http://localhost:3001" },
  },
})