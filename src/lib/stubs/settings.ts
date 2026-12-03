import { delay } from './delay.ts';

// Account settings (Figma `Account-Settings`, 61:2; issuer `Settings`, 85:2).
// Only the "Profile & identity" section is drawn.

/** Figma: the Personal information, Contact details and Residence sections. */
export type Profile = {
	displayName: string;
	legalName: string;
	/** ISO date. */
	dateOfBirth: string;
	identityVerified: boolean;
	email: string;
	phone: string;
	emailConfirmed: boolean;
	address: string;
	taxCountry: string;
	/** Masked by the API, for example "XX •••••• 0000". */
	taxIdMasked: string;
};

/** Figma: `General preferences` (61:330). */
export type Preferences = {
	language: string;
	currency: string;
	inactivityTimeoutMinutes: number;
	appearance: 'Light' | 'Dark' | 'System';
};

export function getProfile(): Promise<Profile> {
	return delay({
		displayName: 'Avery Example',
		legalName: 'Avery Example',
		dateOfBirth: '1990-01-01',
		identityVerified: true,
		email: 'investor@example.com',
		phone: '+00 000 000 000',
		emailConfirmed: true,
		address: '1 Example Street, 00000 Example City',
		taxCountry: '[Country]',
		taxIdMasked: 'XX •••••• 0000'
	});
}

export function getPreferences(): Promise<Preferences> {
	return delay({
		language: 'English',
		currency: 'Euro',
		inactivityTimeoutMinutes: 30,
		appearance: 'Light'
	});
}
