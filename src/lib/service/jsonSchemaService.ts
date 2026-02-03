import { email, github, googleScholar, linkedin, researchGate, orcid } from '$lib/data/socials';
import { personal } from '$lib/data/personal';

export const wrapInJsonLd = (json: string): string => {
	return `<script type="application/ld+json">${json}</script>`;
};

export const generateEventSchema = (event: {
	title: { en: string; cs: string };
	description: { en: string; cs: string };
	dateFrom: string;
	dateTo: string;
	location: { en: string; cs: string };
	lang: 'en' | 'cs';
	slug: string;
}): string => {
	const lang = event.lang;
	const name = event.title[lang];
	const description = event.description[lang];
	const location = event.location[lang];
	const schema = {
		'@context': 'https://schema.org',
		'@type': 'Event',
		name,
		description,
		startDate: event.dateFrom,
		endDate: event.dateTo,
		eventStatus: 'https://schema.org/EventScheduled',
		eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
		location: {
			'@type': 'Place',
			name: location
		},
		inLanguage: lang,
		url: `https://vojtechovska.com/${lang === 'cs' ? 'cs/' : ''}conferences/${event.slug}/`
	};
	return JSON.stringify(schema, null, 2);
};

export const generateCollectionPageSchema = (args: {
	name: string;
	description: string;
	url: string;
}): string => {
	const schema = {
		'@context': 'https://schema.org',
		'@type': 'CollectionPage',
		name: args.name,
		description: args.description,
		url: args.url
	};
	return JSON.stringify(schema, null, 2);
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
			if (author === 'Michaela Vojtechovska' || author === 'Michaela Vojtěchovská') {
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
		identifier: {
			'@type': 'PropertyValue',
			propertyID: 'DOI',
			value: doi
		},
		isPartOf: {
			'@type': 'Periodical',
			name: journal
		},
		inLanguage: lang,
		sameAs: [researchGate]
	};

	return JSON.stringify(schema, null, 2);
};

export const getPersonalSchema = () => {
	const schema = {
		'@context': 'https://schema.org/',
		'@type': ['Person', 'Researcher'],
		name: personal.name.en,
		additionalName: personal.name.cs,
		givenName: 'Michaela',
		familyName: 'Vojtěchovská',
		url: 'https://vojtechovska.com',
		mainEntityOfPage: 'https://vojtechovska.com',
		// Enhanced social media and professional profiles
		sameAs: [
			github,
			researchGate,
			linkedin,
			googleScholar,
			orcid,
			'https://bsky.app/profile/vojtechovska.com'
		],
		email,
		birthDate: '1998-05',
		nationality: 'Czech',
		address: {
			'@type': 'PostalAddress',
			streetAddress: personal.address.street.en,
			addressLocality: personal.address.city.en,
			postalCode: personal.address.zip,
			addressCountry: personal.address.country.en
		},
		// Factual description
		description:
			'Ph.D. student and researcher in eye-tracking technology and cognitive cartography. Specializing in real-time gaze interactions in web applications. Background in geoinformatics, data visualization, and human-computer interaction.',
		disambiguatingDescription:
			'Czech Ph.D. student and researcher specializing in eye-tracking technology and interactive cartography at Palacký University Olomouc.',
		image: {
			'@type': 'ImageObject',
			url: 'https://vojtechovska.com/michaela_vojtechovska.jpg',
			caption: 'Michaela Vojtěchovská - Eye-tracking researcher and software engineer',
			width: 400,
			height: 400
		},
		// Enhanced skills and expertise
		knowsAbout: [
			'Eye-tracking technology',
			'Cognitive cartography',
			'Geoinformatics',
			'Human-computer interaction',
			'Web development',
			'Data visualization',
			'Gaze-based interactions',
			'Real-time applications',
			'JavaScript',
			'TypeScript',
			'Svelte',
			'Research methodology',
			'Statistical analysis'
		],
		// Professional identifiers
		identifier: [
			{
				'@type': 'PropertyValue',
				name: 'ORCID',
				value: '0009-0003-6881-1758',
				url: orcid
			},
			{
				'@type': 'PropertyValue',
				name: 'Google Scholar',
				value: '9-3pXmMAAAAJ',
				url: googleScholar
			}
		],
		// Current professional affiliations with enhanced details
		affiliation: personal.affiliations.map((affiliation) => ({
			'@type': 'Organization',
			name: affiliation.title.en,
			url: affiliation.url,
			alternateName: affiliation.title.cs
		})),
		// Primary job title
		jobTitle: personal.title.en,
		// Enhanced educational background
		alumniOf: personal.education
			.filter((edu) => edu.isCredential)
			.map((edu) => ({
				'@type': 'CollegeOrUniversity',
				name: edu.at.en,
				url: edu.at.url,
				alternateName: edu.at.cs
			})),
		// Enhanced credentials with more detail
		hasCredential: personal.education
			.filter((edu) => edu.isCredential)
			.map((edu) => ({
				'@type': 'EducationalOccupationalCredential',
				credentialCategory: edu.credentialCategory,
				educationalLevel: edu.educationalLevel.en,
				name: `${edu.degree.en} in ${edu.field.en}`,
				description: edu.description.en,
				dateEarned: edu.period.to,
				recognizedBy: {
					'@type': 'Organization',
					name: edu.at.en,
					url: edu.at.url
				}
			})),
		// Research interests and areas of expertise
		researchInterests: [
			'Eye-tracking in web applications',
			'Real-time gaze interactions',
			'Cognitive cartography',
			'Human-computer interaction',
			'Data visualization',
			'Geospatial technologies'
		],
		// Languages spoken
		knowsLanguage: [
			{
				'@type': 'Language',
				name: 'Czech',
				alternateName: 'cs'
			},
			{
				'@type': 'Language',
				name: 'English',
				alternateName: 'en'
			}
		],
		// Current work affiliations (simplified)
		worksFor: personal.affiliations.map((affiliation) => ({
			'@type': 'Organization',
			name: affiliation.title.en,
			url: affiliation.url
		}))
	};

	return JSON.stringify(schema, null, 2);
};

/**
 * Generate enhanced JSON-LD structured data for breadcrumb navigation
 * This helps search engines understand the page hierarchy and display rich breadcrumbs in search results
 *
 * @param breadcrumbs Array of breadcrumb items with label and optional href
 * @param domain The domain URL (e.g., 'https://vojtechovska.com')
 * @returns JSON-LD string for breadcrumb structured data
 */
export const generateBreadcrumbJsonLd = (
	breadcrumbs: { label: string; href?: string }[],
	domain: string
): string => {
	const schema = {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: breadcrumbs.map((breadcrumb, index) => {
			// For items without href (usually the current page), we only include name and position
			if (!breadcrumb.href) {
				return {
					'@type': 'ListItem',
					position: index + 1,
					name: breadcrumb.label
				};
			}

			// For items with href, include the full URL
			// Ensure proper URL formatting (remove double slashes if domain already has trailing slash)
			const url = breadcrumb.href.startsWith('/')
				? `${domain.replace(/\/$/, '')}${breadcrumb.href}`
				: `${domain}/${breadcrumb.href}`;

			return {
				'@type': 'ListItem',
				position: index + 1,
				name: breadcrumb.label,
				item: url
			};
		})
	};

	return JSON.stringify(schema, null, 2);
};

/**
 * Generate JSON-LD for a website/organization schema
 * This helps establish the website as an official representation of the person
 *
 * @returns JSON-LD string for website structured data
 */
export const generateWebsiteSchema = (): string => {
	const schema = {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		name: 'Michaela Vojtěchovská',
		alternateName: 'Vojtěchovská - Eye-tracking & Cartography',
		url: 'https://vojtechovska.com',
		description:
			'Personal website of Michaela Vojtěchovská, eye-tracking researcher and software engineer specializing in cognitive cartography and gaze-based interactions.',
		author: {
			'@type': 'Person',
			name: personal.name.en,
			url: 'https://vojtechovska.com'
		},
		publisher: {
			'@type': 'Person',
			name: personal.name.en,
			url: 'https://vojtechovska.com'
		}
	};

	return JSON.stringify(schema, null, 2);
};

/**
 * Generate JSON-LD for professional profile schema
 * This creates a comprehensive professional profile that search engines can understand
 *
 * @returns JSON-LD string for professional profile structured data
 */
export const generateProfessionalProfileSchema = (): string => {
	// Parse the comprehensive personal schema to use as the main entity
	const personalData = JSON.parse(getPersonalSchema());

	const schema = {
		'@context': 'https://schema.org',
		'@type': 'ProfilePage',
		mainEntity: personalData,
		about: personalData,
		url: 'https://vojtechovska.com',
		name: 'Michaela Vojtěchovská - Professional Profile',
		description:
			'Professional profile of Michaela Vojtěchovská, eye-tracking researcher and software engineer specializing in cognitive cartography and gaze-based interactions.',
		keywords: [
			'eye-tracking',
			'cognitive cartography',
			'geoinformatics',
			'research',
			'software engineering',
			'data visualization',
			'human-computer interaction'
		]
	};

	return JSON.stringify(schema, null, 2);
};

/**
 * Generate simple contact-focused JSON-LD schema
 * This creates a clean contact schema focused on contact information
 *
 * @returns JSON-LD string for contact page structured data
 */
export const generateContactSchema = (): string => {
	const schema = {
		'@context': 'https://schema.org',
		'@type': 'ContactPage',
		mainEntity: {
			'@type': ['Person', 'Researcher'],
			name: personal.name.en,
			jobTitle: personal.title.en,
			email,
			url: 'https://vojtechovska.com',
			address: {
				'@type': 'PostalAddress',
				streetAddress: personal.address.street.en,
				addressLocality: personal.address.city.en,
				postalCode: personal.address.zip,
				addressCountry: personal.address.country.en
			},
			sameAs: [
				github,
				researchGate,
				linkedin,
				googleScholar,
				orcid,
				'https://bsky.app/profile/vojtechovska.com'
			],
			worksFor: personal.affiliations.map((affiliation) => ({
				'@type': 'Organization',
				name: affiliation.title.en,
				url: affiliation.url
			}))
		},
		url: 'https://vojtechovska.com/contact/',
		name: 'Contact Michaela Vojtěchovská',
		description:
			'Get in touch with Michaela Vojtěchovská, eye-tracking researcher and software engineer'
	};

	return JSON.stringify(schema, null, 2);
};

export const generateFaqSchema = (
	questions: { q: { en: string; cs: string }; a: { en: string; cs: string } }[],
	lang: 'en' | 'cs'
): string => {
	const schema = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: questions.map((item) => ({
			'@type': 'Question',
			name: item.q[lang],
			acceptedAnswer: {
				'@type': 'Answer',
				text: item.a[lang]
			}
		}))
	};

	return JSON.stringify(schema, null, 2);
};
