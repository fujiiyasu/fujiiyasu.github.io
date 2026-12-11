import { defineConfig } from 'astro/config';

const filePreview = process.env.PUBLIC_FILE_PREVIEW === '1';

export default defineConfig({
  output: 'static',
  site: filePreview ? undefined : process.env.SITE_URL || undefined,
  base: filePreview ? '/' : process.env.SITE_BASE || '/',
  trailingSlash: filePreview ? 'never' : 'always',
  build: {
    format: filePreview ? 'file' : 'directory',
    inlineStylesheets: filePreview ? 'always' : 'auto',
  },
});
