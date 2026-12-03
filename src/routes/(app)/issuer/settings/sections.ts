import type { SettingsGroup } from '#lib/settings-sections.ts';

// Issuer settings sections (Figma `Navigation - Settings sections`, 85:215).
// The frame shows Club profile selected but draws the investor's personal
// profile panels under it (open question 28).
export const issuerSettings: SettingsGroup[] = [
	{
		heading: 'Club settings',
		sections: [
			{ id: 'club-profile', label: 'Club profile' },
			{ id: 'verification', label: 'Business verification' },
			{ id: 'team', label: 'Team and permissions' },
			{ id: 'notifications', label: 'Notifications' }
		]
	}
];
