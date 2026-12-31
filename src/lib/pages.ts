/** Docs pages as agents see them: shared by the .md, llms.txt and llms-full routes. */
import { getCollection, type CollectionEntry } from 'astro:content';
import redirectMap from '../redirects.json';
import { toMarkdown } from './markdown';

const redirects: Record<string, string> = redirectMap;

export type Page = CollectionEntry<'docs'>;

export const pagePath = (page: Page) => (page.id === 'index' ? '/' : `/${page.id}`);

/** Every real page, without the 404 and pages that redirect elsewhere. */
export async function getPages(): Promise<Page[]> {
	const pages = await getCollection(
		'docs',
		(page) => page.id !== '404' && !redirects[`/${page.id}`],
	);
	return pages.sort((a, b) => a.id.localeCompare(b.id));
}

export const pageMarkdown = (page: Page) =>
	toMarkdown(page.body ?? '', page.filePath?.endsWith('.mdx') ?? false);
