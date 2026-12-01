import { resolve } from '$app/paths';

// Stub session. Stands in for the real auth session: who is signed in, and for which club.
// No auth, no persistence: a reload resets it to the defaults below.

export type Role = 'investor' | 'issuer';

export type Tenant = {
	slug: string;
	name: string;
};

export const session = $state<{ role: Role; tenant: Tenant }>({
	role: 'investor',
	tenant: { slug: 'example-fc', name: 'Example FC' }
});

export function homeFor(role: Role) {
	return role === 'investor' ? resolve('investor/portfolio') : resolve('issuer/dashboard');
}

export function otherRole(role: Role): Role {
	return role === 'investor' ? 'issuer' : 'investor';
}
