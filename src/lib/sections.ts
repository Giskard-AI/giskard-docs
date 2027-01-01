/** The three top-level parts of the site, told apart by URL prefix. */
export const sectionLabels = {
	overview: 'Overview',
	hub: 'Hub',
	oss: 'Open Source',
} as const;

export type Section = keyof typeof sectionLabels;

export function getSection(pathname: string): Section | null {
	if (pathname === '/' || pathname.startsWith('/start')) return 'overview';
	if (pathname.startsWith('/hub')) return 'hub';
	if (pathname.startsWith('/oss')) return 'oss';
	return null;
}
