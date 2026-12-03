import { defineConfig } from 'astro/config';

// Static output only: Cloudflare serves dist/ as plain files.
export default defineConfig({
  site: 'https://kthree.xyz',
  // One page, small CSS: inline it all so the first paint needs one request.
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
