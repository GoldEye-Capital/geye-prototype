import {
	capitalActivities,
	offeringFilters,
	type CapitalActivity,
	type OfferingFilter
} from '#lib/stubs/distributions.ts';
import { hrefWith } from '#lib/url.ts';

// Distributions URL state: two independent tab lists, two params (plan question 10).
//   ?offering=jersey   Offering tabs. Default (all) is left out.
//   ?activity=history  Capital activity tabs. Default (active, as drawn) is left out.
// Each tab link keeps the other param.

type Url = { pathname: string; search: string };

const DEFAULT_OFFERING: OfferingFilter = 'all';
const DEFAULT_ACTIVITY: CapitalActivity = 'active';

export function parseOffering(value: string | null): OfferingFilter {
	return offeringFilters.find((o) => o.id === value)?.id ?? DEFAULT_OFFERING;
}

export function parseActivity(value: string | null): CapitalActivity {
	return capitalActivities.find((a) => a.id === value)?.id ?? DEFAULT_ACTIVITY;
}

export function offeringHref(url: Url, offering: OfferingFilter): string {
	return hrefWith(url, { offering: offering === DEFAULT_OFFERING ? null : offering });
}

export function activityHref(url: Url, activity: CapitalActivity): string {
	return hrefWith(url, { activity: activity === DEFAULT_ACTIVITY ? null : activity });
}
