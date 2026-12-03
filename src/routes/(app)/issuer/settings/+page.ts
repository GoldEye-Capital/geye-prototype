import { getPreferences, getProfile } from '#lib/stubs/settings.ts';
import type { PageLoad } from './$types';
import { parseSection } from '#lib/settings-sections.ts';
import { issuerSettings } from './sections.ts';

// Only the open section's data loads. Preferences sit in the sidebar on every section.
export const load: PageLoad = ({ url }) => {
	const section = parseSection(issuerSettings, url.searchParams.get('section'));
	return {
		section,
		profile: section === 'club-profile' ? getProfile() : null,
		preferences: getPreferences()
	};
};
