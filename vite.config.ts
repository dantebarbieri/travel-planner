import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	resolve: {
		// The distributed bundle embeds old DOMPurify and jsPDF copies; the source uses the lockfile.
		alias: [{ find: /^html2pdf\.js$/, replacement: 'html2pdf.js/src/index.js' }]
	},
	plugins: [
		sveltekit({
			alias: { $lib: 'src/lib' },
			// PDF export clones the page after client navigation to /trip/[id].
			paths: { relative: false },
			adapter: adapter({ out: 'build', precompress: true, envPrefix: '' })
		})
	]
});
