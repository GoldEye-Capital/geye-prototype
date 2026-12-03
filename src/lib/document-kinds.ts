// The seven issuer Documents kinds. A plain module with no imports, because
// src/params.ts uses it, and SvelteKit loads that file in Node at build time,
// where Svelte runes (the stub mode) don't run.

export const documentKinds = [
	'statements',
	'agreements',
	'financials',
	'notices',
	'reports-letters',
	'fact-sheets',
	'tax-documents'
] as const;

export type DocumentKind = (typeof documentKinds)[number];

export function isDocumentKind(value: string): value is DocumentKind {
	return (documentKinds as readonly string[]).includes(value);
}
