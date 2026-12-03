import { documentCategories, type DocumentCategory } from '#lib/stubs/investor-documents.ts';
import { hrefWith } from '#lib/url.ts';

// Documents URL state: `?category=` is the open category. The default (all) is
// left out. Figma draws the categories as buttons; they change which documents
// load, so they're links (plan question 14).

type Url = { pathname: string; search: string };

const DEFAULT_CATEGORY: DocumentCategory = 'all';

export function parseCategory(value: string | null): DocumentCategory {
	return documentCategories.find((c) => c.id === value)?.id ?? DEFAULT_CATEGORY;
}

export function categoryHref(url: Url, category: DocumentCategory): string {
	return hrefWith(url, { category: category === DEFAULT_CATEGORY ? null : category });
}
