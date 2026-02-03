import type { BaseTranslation } from '../i18n-types';

const en = {
	LINK: '{0}', // No prefix needed
	home: 'Home',
	branding: {
		title: 'Vojtechovska',
		subtitle: 'Eye-tracking & cartography'
	},
	footer: {
		lastRevised: 'Last revised {0}'
	},
	hero: {
		title: 'Michaela Vojtechovska',
		subtitle: 'Eye-tracking researcher',
		contact: 'Connect with me',
		selectedPublication: 'Selected publication',
		areas: {
			apps: 'Gaze-based interaction',
			tools: 'Analysis and visualisation methods',
			integration: 'Eye-tracking integration'
		},
		affiliation: 'Affiliated at Palacky University Olomouc, Czechia, EU',
		explore: 'See publications & research tools'
	},
	pagination: {
		title: 'Page {0} of {1}'
	},
	bibliography: {
		title: 'Bibliography',
		more: 'More publications',
		latest: 'Latest publications',
		seeMore: 'See more',
		subtitle: 'List of academic publications',
		description:
			'Academic publications, from conference papers to journal articles, where I am an author or co-author. I write mostly on eye-tracking or technological aspects of cognitive sciences.',
		parser: {
			title: 'Bibliography Parser',
			description: 'A tool to parse and format bibliography entries in various citation styles.'
		},
		item: {
			detail: 'Publication detail',
			abstract: 'Abstract',
			authors: 'Authors',
			year: 'Year',
			journal: 'Journal',
			links: 'Links to the full text',
			originalSource: 'Original source',
			propertiesTitle: 'Publication properties',
			otherPublications: 'See other publications',
			originalLanguage: 'Original language',
			reference: 'Citation',
			contribution: 'Contribution',
			questionsAddressed: 'Questions addressed'
		},
		list: {
			title: 'List of publications'
		}
	},
	contact: {
		title: 'Contact',
		address: {
			name: 'Name',
			street: 'Street',
			city: 'City',
			zip: 'Zip',
			country: 'Country'
		},
		emailNow: 'Send Email',
		howToReach: 'Contact Michaela Vojtechovska',
		primaryContact: 'Primary Contact',
		writeMessage: 'Write message',
		digitalCommunication: 'Professional Networks',
		physicalAddress: 'Office Location',
		connectWithThePerson: 'Get in Touch'
	},
	error: {
		label: 'Error',
		notFound: {
			title: 'Page not found',
			text: 'The page you are looking for does not exist.',
			goBack: 'Go to the homepage'
		},
		other: {
			title: 'An error occurred',
			text: 'An error occurred while processing your request.',
			goBack: 'Go to the homepage'
		}
	},
	education: {
		title: 'Education',
		description: 'Academic qualifications and educational journey',
		present: 'present',
		more: 'Education in detail',
		phd: {
			title: 'Real-time eye-tracking in map applications',
			description: 'Applying eye-tracking in web applications for gaze interactions',
			degree: 'Ph.D.',
			field: 'Geoinformatics and Cartography',
			at: 'Palacky University Olomouc',
			location: 'Czechia, EU'
		},
		msc: {
			title: 'Development of a tool for generating sequence charts from eye-tracking data',
			description: 'Programming a web tool for visualizing eye-tracking data',
			field: 'Geoinformatics and Cartography',
			degree: 'M.Sc.',
			at: 'Palacky University Olomouc',
			location: 'Czechia, EU'
		},
		erasmus: {
			title: 'Erasmus+ exchange program at the University in Oslo',
			degree: 'Erasmus+',
			field: 'Geosciences',
			description: 'Glacial fieldwork and data analysis in physical geography',
			at: 'University of Oslo',
			location: 'Norway, EU'
		},
		bsc: {
			title: 'Modelling distribution of European grassland species',
			description: 'Large-scale spatial modelling of species distribution',
			field: 'Applied Geography',
			degree: 'B.Sc.',
			at: 'Masaryk University Brno',
			location: 'Czechia, EU'
		}
	},
	locale: {
		cs: 'Czech',
		en: 'English'
	},
	events: {
		title: 'Conferences',
		listTitle: 'List of conferences',
		description:
			'List of conferences where my colleagues and I presented our research. I am either a speaker or a co-author of the presented work.',
		parser: {
			title: 'Conference Parser',
			description:
				'A tool to parse BibTeX entries and organize them into conference events with contributions.'
		},
		item: {
			detail: 'Conference detail',
			propertiesTitle: 'Conference details',
			propertiesCatchphrase: 'About the conference',
			organizer: 'Organizer',
			from: 'Date from',
			to: 'Date to',
			location: 'Location',
			originalLanguage: 'Language',
			role: {
				presenter: 'Presenter',
				coauthor: 'Co-author',
				copresenter: 'Co-presenter'
			},
			type: {
				poster: 'Poster',
				presentation: 'Presentation',
				workshop: 'Workshop'
			}
		},
		output: {
			goTo: 'See all conference outputs',
			title: 'Conference outputs',
			description:
				'List of outputs from me and my colleagues, mostly presentations and posters, from the conference. Some of them are available as proceedings papers.',
			table: {
				title: 'List of outputs',
				apa: 'Output item',
				conference: 'Conference',
				publication: 'Publication',
				conferenceAvailable: 'See Conference',
				publicationAvailable: 'See Publication',
				nonExisting: 'No',
				total: 'Total'
			}
		}
	},
	landing: {
		aboutme: {
			title: 'About me',
			subtitle: 'Controlling Apps with Eyes',
			content:
				"Michaela Vojtechovska specializes in eye-tracking research, focusing on the development of web applications enhanced with gaze-based interactions. Such applications can be either controlled by the user's gaze or adapt to it. In psychology experiments, they are used to study human behavior and cognitive processes. In cartography, they improve the usability of maps and other geospatial applications.",
			affiliation: {
				title: 'Affiliation',
				description: 'Current academic and professional relationships',
				1: {
					title: 'Palacký University Olomouc',
					content: 'Researcher and Ph.D. student'
				},
				2: {
					title: 'Masaryk University Brno',
					content: 'Researcher and software developer'
				}
			},
			focus: {
				title: 'Research focus',
				description: 'Areas of expertise and scholarly investigation',
				1: {
					title: 'Eye-tracking',
					content: 'Gaze interactions, Diagnostic eye-tracking, Experiment design'
				},
				2: {
					title: 'Web applications',
					content: 'Web development, User interface design, User experience'
				},
				3: {
					title: 'Cartography',
					content: 'Map design, Geospatial applications, Spatial cognition'
				}
			}
		},
		other: {
			formalEducation: {
				title: 'Formal education',
				subtitle: 'Pursuing Ph.D. in Gaze Interactions'
			},
			other: {
				title: 'Other academic activities'
			},
			academicResources: {
				description: 'Additional resources and academic activities'
			}
		},
		gazeplotter: {
			title: 'GazePlotter: web-based eye-tracking analysis',
			description:
				'GazePlotter is a free, open-source web application for analyzing eye-tracking data directly in the browser. It allows inspection of fixation sequences, AOI-based measures, and temporal patterns without relying on proprietary desktop software.',
			visit: 'Visit GazePlotter'
		}
	},
	common: {
		actions: {
			explore: 'Explore'
		},
		readMore: 'Read more'
	},
	researchProjects: {
		title: 'Research Grants',
		latest: 'Latest grants',
		more: 'More grants',
		seeMore: 'See more',
		subtitle: 'List of research grants',
		description:
			'Research grants I am or have been involved in, from national agencies like GA ČR and TA ČR to international collaborations. These focus on advancing knowledge in eye-tracking, web applications, and cartography.',
		filterStatus: 'Displaying all research grants in chronological order',
		item: {
			detail: 'Project detail',
			propertiesTitle: 'Project properties',
			propertiesCatchphrase: 'About the project',
			metadata: 'Metadata',
			projectId: 'Grant ID',
			organization: 'Host Organization',
			dateRange: 'Project Timeline',
			duration: 'Project Duration',
			basicInfo: 'Basic Information',
			description: 'Project Description',
			role: 'My Role',
			myInvolvement: 'My Involvement',
			involvementType: 'Involvement Type',
			involvementPeriod: 'Involvement Period',
			involvementDuration: 'Duration of Involvement',
			fundingInfo: 'Funding Information',
			fundingAgency: 'Funding Agency',
			fundingAmount: 'Grant Amount',
			projectUrl: 'Project URL',
			visitProject: 'Visit project website',
			relatedPublications: 'Related Publications',
			publicationsCount: '# publications',
			viewAllPublications: 'View all publications'
		}
	}
} satisfies BaseTranslation;

export default en;
