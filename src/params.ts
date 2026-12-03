import { defineParams } from '@sveltejs/kit/params';
import { isDocumentKind } from '#lib/stubs/issuer-documents.ts';

// Route param matchers (SvelteKit 3: one file, `defineParams`). A param that
// doesn't match is a 404 before any `load` runs.
export const params = defineParams({
	/** `/issuer/documents/[kind=documentKind]`: the seven Documents frames. */
	documentKind: (param) => (isDocumentKind(param) ? param : undefined)
});
