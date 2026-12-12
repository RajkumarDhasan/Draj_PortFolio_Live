// Stage 4 portfolio: static Astro site. Built and previewed locally from site/.
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://draj.me',
  base: '/',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'auto' },
});
