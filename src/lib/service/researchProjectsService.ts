import { researchProjects, type ResearchProject } from '$lib/data/researchProjects';
import { format } from 'date-fns';

export type ResearchProjectParsed = ResearchProject & {
	slug: string;
	formattedStartDate: string;
	formattedEndDate: string;
	duration: string;
	// My involvement
	myRoleFormatted: {
		formattedStartDate: string;
		formattedEndDate: string;
		duration: string;
		typeLabel: string;
	};
	// Funding
	fundingFormatted?: string;
};

/**
 * Converts a research project name to a URL-friendly slug
 */
const getSlug = (name: string): string => {
	return name
		.toLowerCase()
		.replace(/[^\w\s-]/g, '')
		.replace(/\s+/g, '-')
		.trim();
};

/**
 * Format a date string (YYYY-MM-DD) to a more readable format
 */
const formatDate = (dateString: string): string => {
	if (!dateString) return '';
	try {
		return format(new Date(dateString), 'MMMM yyyy');
	} catch (e) {
		console.error('Error formatting date:', e);
		return dateString;
	}
};

/**
 * Calculate the duration between two dates or return "Present" for ongoing projects
 */
const calculateDuration = (startDate: string, endDate: string | 'present'): string => {
	if (endDate === 'present') {
		return 'Present';
	}

	try {
		const start = new Date(startDate);
		const end = new Date(endDate);

		const years = end.getFullYear() - start.getFullYear();
		const months = end.getMonth() - start.getMonth();

		let duration = '';

		if (years > 0) {
			duration += years === 1 ? '1 year' : `${years} years`;
		}

		if (months > 0 || (years > 0 && months !== 0)) {
			if (duration) duration += ' ';
			duration += months === 1 ? '1 month' : `${months} months`;
		}

		return duration || 'Less than a month';
	} catch (e) {
		console.error('Error calculating duration:', e);
		return 'N/A';
	}
};

/**
 * Format the involvement type as a readable label
 */
const getInvolvementTypeLabel = (type: 'internal' | 'external'): string => {
	return type === 'internal' ? 'Internal Team Member' : 'External Collaborator';
};

/**
 * Get all research projects with additional parsed data
 */
export const getResearchProjects = (): ResearchProjectParsed[] => {
	return researchProjects.map((project) => ({
		...project,
		slug: getSlug(project.name.en),
		formattedStartDate: formatDate(project.startDate),
		formattedEndDate: project.endDate === 'present' ? 'Present' : formatDate(project.endDate),
		duration: calculateDuration(project.startDate, project.endDate),
		myRoleFormatted: {
			formattedStartDate: formatDate(project.myRole.startDate),
			formattedEndDate:
				project.myRole.endDate === 'present' ? 'Present' : formatDate(project.myRole.endDate),
			duration: calculateDuration(project.myRole.startDate, project.myRole.endDate),
			typeLabel: getInvolvementTypeLabel(project.myRole.type)
		}
	}));
};

/**
 * Get the latest research projects (sorted by start date, most recent first)
 */
export const getLatestResearchProjects = (): ResearchProjectParsed[] => {
	return getResearchProjects().sort((a, b) => {
		// If one is ongoing (present) and the other is not, the ongoing one comes first
		if (a.endDate === 'present' && b.endDate !== 'present') return -1;
		if (a.endDate !== 'present' && b.endDate === 'present') return 1;

		// Otherwise sort by start date (most recent first)
		return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
	});
};
