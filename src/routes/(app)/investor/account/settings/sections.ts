import type { SettingsGroup } from '#lib/settings-sections.ts';

// Investor settings sections (Figma `Navigation - Settings sections`, 61:181).
// Only Profile & identity is drawn.
export const investorSettings: SettingsGroup[] = [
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
];
