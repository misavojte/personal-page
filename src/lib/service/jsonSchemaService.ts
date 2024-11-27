import { email, github, googleScholar, linkedin, researchGate } from '$lib/data/socials';
import { personal } from '$lib/data/personal';

export const wrapInJsonLd = (json: string): string => {
	return `<script type="application/ld+json">${json}</script>`;
};

export const generateJsonSchemaArticle = (
	title: string,
	description: string,
	doi: string,
	lang: 'en' | 'cs',
	year: string,
	journal: string,
	authors: string[],
	abstract: string,
	researchGate: string
): string => {
	const schema = {
		'@context': 'https://schema.org/',
		'@type': 'ScholarlyArticle',
		name: title,
		author: authors.map((author) => {
			// Check if the author's name is Michaela Vojtechovska
			if (author === 'Michaela Vojtechovska') {
				// Return the detailed schema for Michaela Vojtechovska
				return JSON.parse(getPersonalSchema());
			}
			// Otherwise, return a regular Person schema
			return {
				'@type': 'Person',
				name: author
			};
		}),
		datePublished: year,
		journalName: journal,
		abstract: abstract,
		description: description,
		url: `https://doi.org/${doi}`,
		inLanguage: lang,
		sameAs: researchGate
	};

	return JSON.stringify(schema, null, 2);
};

export const getPersonalSchema = () => {
	const schema = {
		'@context': 'https://schema.org/',
		'@type': 'Person',
		name: personal.name.en,
		additionalName: personal.name.cs,
		url: 'https://vojtechovska.com',
		sameAs: [github, researchGate, linkedin, googleScholar],
		email,
		birthDate: '1998-05',
		nationality: 'Czech',
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Olomouc',
			addressCountry: 'Czech Republic'
		},
		description:
			'Researcher and software engineer in cognitive sciences with focus on eye-tracking and gaze-based interactions',
		image: 'https://vojtechovska.com/michaela_vojtechovska.jpg',
		knowsAbout: 'Eye-tracking, cognitive sciences, cartography, geoinformatics, web development',
		identifier: 'https://orcid.org/0000-0003-6881-1758',
		worksFor: personal.affiliations.map((affiliation) => ({
			'@type': 'Organization',
			name: affiliation.title.en,
			url: affiliation.url,
			jobTitle: affiliation.role.en
		})),
		alumniOf: personal.education
			.filter((edu) => edu.isCredential)
			.map((edu) => ({
				'@type': 'CollegeOrUniversity',
				name: edu.at.en,
				url: edu.at.url
			})),
		hasCredential: personal.education
			.filter((edu) => edu.isCredential)
			.map((edu) => ({
				'@type': 'EducationalOccupationalCredential',
				credentialCategory: edu.credentialCategory,
				educationalLevel: edu.educationalLevel.en,
				name: `${edu.degree.en} in ${edu.field.en}`
			}))
	};

	return JSON.stringify(schema, null, 2);
};

export const generateBreadcrumbJsonLd = (
	breadcrumbs: { label: string; href?: string }[],
	domain: string
): string => {
	const schema = {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: breadcrumbs.map((breadcrumb, index) => {
			if (!breadcrumb.href) {
				return {
					'@type': 'ListItem',
					position: index + 1,
					name: breadcrumb.label
				};
			}
			return {
				'@type': 'ListItem',
				position: index + 1,
				name: breadcrumb.label,
				item: domain + breadcrumb.href
			};
		})
	};

	return JSON.stringify(schema, null, 2);
};
