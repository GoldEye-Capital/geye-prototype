import { hrefWith } from '#lib/url.ts';
import { performanceRanges, type PerformanceRange } from '#lib/stubs/portfolio.ts';

// The chart range lives in the URL (`?range=3M`) because it changes what data loads.
// Figma draws 1M as selected, so 1M is the default and is left out of the URL.

export const DEFAULT_RANGE: PerformanceRange = '1M';

export function parseRange(value: string | null): PerformanceRange {
	return performanceRanges.find((r) => r === value) ?? DEFAULT_RANGE;
}

export function rangeHref(
	url: { pathname: string; search: string },
	range: PerformanceRange
): string {
	return hrefWith(url, { range: range === DEFAULT_RANGE ? null : range });
}
