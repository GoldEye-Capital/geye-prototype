import { hrefWith } from '#lib/url.ts';

// Settings section nav, shared by investor and issuer Settings. Each portal
// defines its own groups; the open section is `?section=` (plan question 10),
// with the portal's first section as the default.

type Url = { pathname: string; search: string };

export type SettingsGroup = {
	heading: string;
	sections: readonly { id: string; label: string }[];
};

function allSections(groups: readonly SettingsGroup[]) {
	return groups.flatMap((group) => group.sections);
}

/** The first section is the default. Unknown values fall back to it. */
export function parseSection(groups: readonly SettingsGroup[], value: string | null): string {
	const sections = allSections(groups);
	return sections.find((s) => s.id === value)?.id ?? sections[0].id;
}

export function sectionHref(url: Url, groups: readonly SettingsGroup[], section: string): string {
	return hrefWith(url, { section: section === allSections(groups)[0].id ? null : section });
}

export function sectionLabel(groups: readonly SettingsGroup[], section: string): string {
	return allSections(groups).find((s) => s.id === section)?.label ?? section;
}
