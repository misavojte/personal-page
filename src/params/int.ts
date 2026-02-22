import type { ParamMatcher } from '@sveltejs/kit';

export const match: ParamMatcher = (param) => {
	// Matches only positive integers greater than 0
	return /^[1-9]\d*$/.test(param);
};
