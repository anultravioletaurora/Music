// @ts-check
import { defineConfig } from 'astro/config'

export default defineConfig({
	site: 'https://music.violetcaulfield.com',
	server: { port: 3001 },
	// Same URL shape as the blog: /page.html served at /page, so Cloudflare doesn't redirect to a trailing slash
	build: { format: 'file' },
	trailingSlash: 'never',
	// Strudel is loaded on the first press of play; prebundling it keeps that first load quick in dev
	vite: {
		optimizeDeps: {
			include: [
				'@strudel/core',
				'@strudel/mini',
				'@strudel/tonal',
				'@strudel/webaudio',
				'@strudel/transpiler',
				'@strudel/soundfonts',
			],
		},
	},
})
