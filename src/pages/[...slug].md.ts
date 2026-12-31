import type { APIRoute, GetStaticPaths } from 'astro';
import { getPages, pageMarkdown, type Page } from '../lib/pages';

export const prerender = true;

// Old slugs are redirected by scripts/generate-redirects.mjs
export const getStaticPaths = (async () =>
	(await getPages()).map((page) => ({
		params: { slug: page.id },
		props: { page },
	}))) satisfies GetStaticPaths;

export const GET: APIRoute<{ page: Page }> = ({ props: { page } }) => {
	const lines = ['---', `title: ${JSON.stringify(page.data.title)}`];
	if (page.data.description) {
		lines.push(`description: ${JSON.stringify(page.data.description)}`);
	}
	lines.push('---', '', '');

	return new Response(lines.join('\n') + pageMarkdown(page), {
		headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
	});
};
