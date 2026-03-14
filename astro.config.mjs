// @ts-check
import { defineConfig, envField } from 'astro/config';

import react from '@astrojs/react';

import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  adapter: vercel(),
  output: "server",
  env: {
    schema: {
      PUBLIC_API_URL: envField.string({ access: 'public', context: 'client' }),
    }
  }
});