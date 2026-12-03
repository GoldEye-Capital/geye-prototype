import {
	getCapitalMix,
	getKeyFigures,
	listRecommendations,
	listTasks
} from '#lib/stubs/dashboard.ts';
import type { PageLoad } from './$types';

// One promise per section, not awaited (plan question 12).
export const load: PageLoad = () => ({
	tasks: listTasks(),
	capitalMix: getCapitalMix(),
	recommendations: listRecommendations(),
	keyFigures: getKeyFigures()
});
