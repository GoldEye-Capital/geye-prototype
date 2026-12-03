import { hrefWith } from '#lib/url.ts';

// Settings URL state: `?section=` is the open settings section (plan question 10:
// tabs are a search param). Only Profile & identity is drawn.

type Url = { pathname: string; search: string };

export const settingsGroups = [
	{
		heading: 'Account details & options',
		sections: [
			{ id: 'profile', label: 'Profile & identity' },
			{ id: 'security', label: 'Login & security' },
			{ id: 'accounts', label: 'Accounts' },
			{ id: 'privacy', label: 'Privacy & data' }
		]
	},
	{
		heading: 'App preferences',
		sections: [
			{ id: 'investment', label: 'Investment preferences' },
			{ id: 'notifications', label: 'Notifications' }
		]
	}
] as const;

export type SettingsSection = (typeof settingsGroups)[number]['sections'][number]['id'];

const DEFAULT_SECTION: SettingsSection = 'profile';

export function parseSection(value: string | null): SettingsSection {
	for (const group of settingsGroups) {
		const match = group.sections.find((s) => s.id === value);
		if (match) return match.id;
	}
	return DEFAULT_SECTION;
}

export function sectionHref(url: Url, section: SettingsSection): string {
	return hrefWith(url, { section: section === DEFAULT_SECTION ? null : section });
}

export function sectionLabel(section: SettingsSection): string {
	for (const group of settingsGroups) {
		const match = group.sections.find((s) => s.id === section);
		if (match) return match.label;
	}
	return section;
}
