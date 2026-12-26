// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://grandeurengineeringworks.in',
	output: 'static',
	adapter: vercel(),
	integrations: [
		sitemap({
			filter: (page) => !page.includes('/api/'),
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
	security: {
		checkOrigin: true,
	},
});
