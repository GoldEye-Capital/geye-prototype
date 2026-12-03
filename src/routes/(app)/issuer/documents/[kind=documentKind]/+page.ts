import { listIssuerDocuments } from '#lib/stubs/issuer-documents.ts';
import type { PageLoad } from './$types';
import { documentKindConfig } from './kinds.ts';
import { parseSearch, parseTab } from './params.ts';

// One route for seven frames. `params.kind` is already a DocumentKind: the
// `documentKind` matcher in src/params.ts 404s anything else.
export const load: PageLoad = ({ params, url }) => {
	const kind = params.kind;
	const config = documentKindConfig[kind];
	const tab = parseTab(config, url.searchParams.get('tab'));
	const q = parseSearch(url.searchParams.get('q'));
	return { kind, tab, q, documents: listIssuerDocuments({ kind, tab, q }) };
};
