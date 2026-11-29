import type { ParamMatcher } from '@sveltejs/kit';
import { researchItemTypes, type ResearchItemType } from '$lib/service/researchItemsService';

// Matches a research category, e.g. "publications" in /research/publications/
export const match: ParamMatcher = (param) =>
	researchItemTypes.includes(param as ResearchItemType);
