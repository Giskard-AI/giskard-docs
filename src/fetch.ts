import { astro, FetchState } from 'astro/fetch';

const notFound = `# 404 – Page not found

The requested page could not be found in the Giskard documentation.

Find available pages in the [documentation index](https://docs.giskard.ai/llms.txt).
`;

function prefersMarkdown(accept: string): boolean {
	const weights = new Map<string, number>();
	for (const range of accept.toLowerCase().split(',')) {
		const [type, ...params] = range.split(';').map((part) => part.trim());
		const quality = params.find((param) => param.startsWith('q='));
		weights.set(type, quality ? Number(quality.slice(2)) : 1);
	}

	// Require an explicit Markdown request. Wildcards alone keep the HTML page.
	const markdown = weights.get('text/markdown') ?? 0;
	const html = weights.get('text/html') ?? weights.get('text/*') ?? weights.get('*/*') ?? 0;
	return markdown > 0 && markdown >= html;
}

export default {
	async fetch(request: Request) {
		// Astro serves the prerendered 404 before route middleware runs.
		const response = await astro(new FetchState(request));
		if (response.status !== 404 || (request.method !== 'GET' && request.method !== 'HEAD')) {
			return response;
		}

		const { headers } = response;
		headers.append('Vary', 'Accept');
		if (!prefersMarkdown(request.headers.get('Accept') ?? '')) return response;

		// Preserve the site's links and security headers, but drop the original body's metadata.
		headers.delete('Content-Length');
		headers.delete('Content-Encoding');
		headers.delete('ETag');
		headers.delete('Last-Modified');
		headers.set('Content-Type', 'text/markdown; charset=utf-8');
		headers.set('Cache-Control', 'no-store');
		return new Response(request.method === 'HEAD' ? null : notFound, { status: 404, headers });
	},
};
