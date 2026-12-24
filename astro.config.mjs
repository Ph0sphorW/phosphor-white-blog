import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
const blogURL = new URL(env.BLOG_URL || 'http://localhost:4321');
export default defineConfig({
  site: blogURL.origin,
  base: blogURL.pathname,
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { theme: 'github-dark' } }
});
