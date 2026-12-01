import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// SPA: portals are client-rendered via the fallback page; landing and login get prerendered.
			// Fallback is 200.html, not index.html, so it can't clash with the prerendered landing page.
			adapter: adapter({ fallback: '200.html' })
		})
	]
});
