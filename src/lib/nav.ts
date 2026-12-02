import { resolve } from '$app/paths';
import type { ResolvedPathname } from '$app/types';
import { homeFor, type Role } from './session.svelte.ts';

// Role → sidebar items. The one place that says what each portal's sidebar shows.
// Source: Figma layers `Navigation - Investor navigation` (40:10) and
// `Navigation - Issuer navigation` (65:10, More group order from 172:4).

export type NavLink = {
	label: string;
	href: ResolvedPathname;
	/** Shows a count badge. Figma: Dashboard shows "19". What it counts is open question 8. */
	count?: boolean;
};

/** A collapsible group of links (Figma: Primary Market, Secondary Market). */
export type NavGroup = {
	id: string;
	label: string;
	links: NavLink[];
};

export type NavItem = NavLink | NavGroup;

export type NavSection = {
	/** Figma shows some sections with a heading (PORTFOLIO, MARKETS, MORE) and some without. */
	heading?: string;
	items: NavItem[];
};

export type Portal = {
	role: Role;
	label: string;
	home: ResolvedPathname;
	sections: NavSection[];
};

export function isGroup(item: NavItem): item is NavGroup {
	return 'links' in item;
}

export function navFor(role: Role): Portal {
	return role === 'investor' ? investorNav() : issuerNav();
}

function investorNav(): Portal {
	return {
		role: 'investor',
		label: 'Investor Portal',
		home: homeFor('investor'),
		sections: [
			{
				heading: 'Portfolio',
				items: [{ label: 'Portfolio', href: resolve('investor/portfolio') }]
			},
			{
				heading: 'Markets',
				items: [
					{
						id: 'primary-market',
						label: 'Primary Market',
						links: [
							{ label: 'My Investments', href: resolve('investor/primary-market/my-investments') },
							{ label: 'Invest', href: resolve('investor/primary-market/invest') }
						]
					},
					{
						id: 'secondary-market',
						label: 'Secondary Market',
						links: [
							{ label: 'My Positions', href: resolve('investor/secondary-market/my-positions') },
							{ label: 'Order History', href: resolve('investor/secondary-market/order-history') },
							{
								label: 'Transfer History',
								href: resolve('investor/secondary-market/transfer-history')
							}
						]
					}
				]
			},
			{
				heading: 'More',
				items: [
					{ label: 'History', href: resolve('investor/history') },
					{ label: 'Move', href: resolve('investor/move') },
					{ label: 'Help & Support', href: resolve('investor/help') }
				]
			}
		]
	};
}

function issuerNav(): Portal {
	return {
		role: 'issuer',
		label: 'Issuer Portal',
		home: homeFor('issuer'),
		sections: [
			{
				items: [
					{ label: 'Dashboard', href: resolve('issuer/dashboard'), count: true },
					{ label: 'Cap Table', href: resolve('issuer/cap-table') },
					{ label: 'Securities', href: resolve('issuer/securities') },
					{ label: 'Investors', href: resolve('issuer/investors') },
					{ label: 'Distributions', href: resolve('issuer/distributions') }
				]
			},
			{
				heading: 'More',
				items: [
					{ label: 'Advisory', href: resolve('issuer/advisory') },
					{ label: 'Help & Support', href: resolve('issuer/help') },
					{ label: 'Resources', href: resolve('issuer/resources') }
				]
			}
		]
	};
}

/**
 * aria-current for a nav link, read from the URL.
 * 'page' on an exact match. 'true' when the URL is below the link,
 * for example Securities while on /issuer/securities/[id].
 */
export function currentState(href: string, pathname: string): 'page' | 'true' | undefined {
	if (pathname === href) return 'page';
	if (pathname.startsWith(href + '/')) return 'true';
	return undefined;
}
