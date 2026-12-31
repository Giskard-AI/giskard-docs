/** Builds /llms.txt, /hub/llms.txt and /oss/llms.txt from the docs pages. */
import { getCollection } from 'astro:content';
import intro from '../llms/intro.md?raw';
import { SITE } from './markdown';
import { getPages, type Page } from './pages';

export type Section = 'overview' | 'hub' | 'oss';

// Folders in the order of the sidebar. Others follow, alphabetically.
const ORDER: Record<Section, string[]> = {
	overview: [],
	hub: ['quickstart', 'agents', 'audits', 'scans', 'datasets', 'checks', 'evaluations', 'collaboration', 'administration', 'reference', 'ui', 'sdk'],
	oss: ['solutions', 'scan', 'checks'],
};

const WORDS: Record<string, string> = { ci: 'CI', cd: 'CD', llm: 'LLM', sdk: 'SDK', ui: 'UI' };

const titleCase = (slug: string) =>
	slug
		.split('-')
		.map((word) => WORDS[word] ?? word.charAt(0).toUpperCase() + word.slice(1))
		.join(' ');

const sectionOf = (page: Page): Section =>
	/^(hub|oss)(\/|$)/.test(page.id) ? (page.id.split('/')[0] as Section) : 'overview';

async function pageList(section: Section): Promise<string> {
	const pages = await getPages();
	const metas = new Map(
		(await getCollection('autoSidebar')).map((meta) => [
			meta.id.replace(/\/?_meta$/, ''),
			meta.data as { label?: string; order?: number },
		]),
	);

	// A page with sub-pages heads its own group
	const folderOf = (page: Page) =>
		pages.some((other) => other.id.startsWith(`${page.id}/`))
			? page.id
			: page.id.split('/').slice(0, -1).join('/');

	const groups = new Map<string, Page[]>();
	for (const page of pages.filter((page) => sectionOf(page) === section)) {
		const folder = page.id === 'index' ? 'start' : folderOf(page) || section;
		const key = folder === 'start' || folder === section ? '' : folder;
		groups.set(key, [...(groups.get(key) ?? []), page]);
	}

	// Path segments below the section ("start" stands for the overview section)
	const levels = (folder: string) => folder.split('/').slice(1);
	const rank = (folder: string) =>
		levels(folder)
			.map((segment, i) => {
				const path = folder.split('/').slice(0, i + 2).join('/');
				const listed = i === 0 ? ORDER[section].indexOf(segment) : -1;
				const order = listed >= 0 ? listed : (metas.get(path)?.order ?? 99);
				return `${String(order).padStart(3, '0')} ${segment}`;
			})
			.join('/');
	const heading = (folder: string) =>
		levels(folder)
			.map((segment, i) => {
				const path = folder.split('/').slice(0, i + 2).join('/');
				return metas.get(path)?.label ?? titleCase(segment);
			})
			.join(': ') || 'Overview';

	const position = (page: Page, folder: string) =>
		page.id === folder || page.id === section || page.id === 'index'
			? -1
			: (page.data.sidebar.order ?? 99);

	return [...groups]
		.sort(([a], [b]) => rank(a).localeCompare(rank(b)))
		.map(([folder, list]) => {
			const links = list
				.sort((a, b) => position(a, folder) - position(b, folder) || a.id.localeCompare(b.id))
				.map((page) => {
					const note = page.data.description ? `: ${page.data.description}` : '';
					return `- [${page.data.title}](${SITE}/${page.id}.md)${note}`;
				});
			return `## ${heading(folder)}\n\n${links.join('\n')}`;
		})
		.join('\n\n');
}

export async function llmsTxt(section: Section): Promise<Response> {
	const [overview, hub, oss] = intro
		.replace(/^<!--[\s\S]*?-->\n/, '')
		.split(/^<!-- (?:hub|oss) -->$/m)
		.map((part) => part.trim());
	const head = { overview, hub, oss }[section];

	return new Response(`${head}\n\n${await pageList(section)}\n`, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
}
