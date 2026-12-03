import { defineParams } from '@sveltejs/kit/params';
import { isDocumentKind } from '#lib/document-kinds.ts';

// Route param matchers (SvelteKit 3: one file, `defineParams`). A param that
// doesn't match is a 404 before any `load` runs. SvelteKit also loads this file
// in Node at build time, so it may only import plain modules (no stubs, no runes).
export const params = defineParams({
	/** `/issuer/documents/[kind=documentKind]`: the seven Documents frames. */
	documentKind: (param) => (isDocumentKind(param) ? param : undefined)
});
