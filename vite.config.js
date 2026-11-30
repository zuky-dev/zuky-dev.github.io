import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// https://vite.dev/config/
export default defineConfig({
	// zuky-dev.github.io is a GitHub user site, so it's served from the domain root
	base: '/',
	plugins: [vue()],
	css: {
		preprocessorOptions: {
			scss: {
				// Bootstrap 5.3 still uses Sass @import and older Sass functions.
				// Hide those deprecation warnings (they come from Bootstrap, not from our code).
				quietDeps: true,
				silenceDeprecations: ['import'],
			},
		},
	},
	build: {
		rolldownOptions: {
			checks: {
				// Compiling Bootstrap SCSS dominates this tiny build; the timing hint is just noise
				bundlerTimings: false,
			},
		},
	},
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url)),
		},
	},
});
