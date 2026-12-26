import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
const blogURL = new URL(env.BLOG_URL || 'http://localhost:4321');

function allowGiscusThemes(server) {
  const base = blogURL.pathname.replace(/\/$/, '');
  const themes = new Set(['dark', 'light', 'material'].map(name => `${base}/giscus/${name}.css`));
  server.middlewares.use((req, res, next) => {
    if (themes.has(req.url?.split('?')[0])) {
      res.setHeader('Access-Control-Allow-Origin', 'https://giscus.app');
    }
    next();
  });
}

export default defineConfig({
  site: blogURL.origin,
  base: blogURL.pathname,
  vite: {
    preview: { cors: { origin: 'https://giscus.app' } },
    plugins: [{ name: 'local-giscus-themes', configureServer: allowGiscusThemes }],
  },
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { theme: 'github-dark' } }
});
