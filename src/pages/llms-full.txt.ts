import type { APIRoute } from 'astro';
import { getPages, pageMarkdown, pagePath } from '../lib/pages';

export const prerender = true;

export const GET: APIRoute = async () => {
	const parts: string[] = [
		'# Giskard Documentation — Full Content',
		'',
		'> This file contains the full text of every Giskard documentation page,',
		'> concatenated for LLM consumption. For the page index, see /llms.txt.',
		'> For individual pages as Markdown, append .md to any docs URL.',
		'',
	];

	for (const entry of await getPages()) {
		parts.push(`${'='.repeat(72)}`);
		parts.push(`# ${entry.data.title}`);
		parts.push(`URL: https://docs.giskard.ai${pagePath(entry)}`);
		if (entry.data.description) {
			parts.push(`Description: ${entry.data.description}`);
		}
		parts.push(`${'='.repeat(72)}`);
		parts.push('');
		parts.push(pageMarkdown(entry));
		parts.push('');
	}

	return new Response(parts.join('\n'), {
		status: 200,
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
		},
	});
};
