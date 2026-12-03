import { hrefWith } from '#lib/url.ts';

// Security detail URL state: `?section=` is the open section (plan question 10).
// Only Overview is drawn. Whether these become nested routes is open question 4.

type Url = { pathname: string; search: string };

export const securitySections = [
	{ id: 'overview', label: 'Overview' },
	{ id: 'performance', label: 'Performance' },
	{ id: 'holders', label: 'Holders' },
	{ id: 'capitalization', label: 'Capitalization' },
	{ id: 'distributions', label: 'Distributions' },
	{ id: 'modeling', label: 'Modeling' },
	{ id: 'raises', label: 'Raises' },
	{ id: 'financials', label: 'Financials' },
	{ id: 'notes', label: 'Notes' },
	{ id: 'settings', label: 'Settings' }
] as const;

export type SecuritySection = (typeof securitySections)[number]['id'];

const DEFAULT_SECTION: SecuritySection = 'overview';

export function parseSection(value: string | null): SecuritySection {
	return securitySections.find((s) => s.id === value)?.id ?? DEFAULT_SECTION;
}

export function sectionHref(url: Url, section: SecuritySection): string {
	return hrefWith(url, { section: section === DEFAULT_SECTION ? null : section });
}
