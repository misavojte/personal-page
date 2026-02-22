import type { BaseTranslation } from '../i18n-types';

const en = {
	LINK: '{0}', // No prefix needed
	home: 'Home',
	about: {
		title: 'CV',
		pageTitle: 'Curriculum Vitae',
		printCV: 'Print / Save as PDF'
	},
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
		title: 'Page {0} of {1}',
		page: 'Page {0}'
	},
	bibliography: {
		title: 'Bibliography',
		more: 'More publications',
		latest: 'Latest publications',
		seeMore: 'See more',
		subtitle: 'List of academic publications',
		description:
			'Academic publications, from conference papers to journal articles, where I am an author or co-author. I write mostly on eye-tracking or technological aspects of cognitive sciences.',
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
			questionsAddressed: 'Questions addressed',
			otherPublicationsCount: '{0} other publications'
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
			title: 'Glacial fieldwork and data analysis in physical geography',
			degree: 'Erasmus+ Study Exchange Programme',
			field: 'Geosciences',
			description:
				'Focused on glacial geomorphology, mapping, and environmental data analysis in Nordic environments',
			at: 'University of Oslo',
			location: 'Norway, EU'
		},
		blendedMobility: {
			title: 'Geoparticipation and environmental problem solving in innovative pedagogy',
			degree: 'Erasmus+ Blended Mobility Programme',
			field: 'Geosciences',
			description:
				'Intensive course focused on geoparticipation, environmental problem solving, and innovative pedagogical methods',
			at: 'University of Malta',
			location: 'Malta, EU'
		},
		lithuania: {
			title: 'Implementation of eye-tracking methodology in cartography didactics research',
			degree: 'Invited Research Stay',
			field: 'Cartography',
			description:
				'Technical consultation and hands-on implementation of eye-tracking methods for educational cartography research',
			at: 'Kaunas University of Technology',
			location: 'Lithuania, EU'
		},
		bsc: {
			title: 'Thesis: Modelling distribution of European grassland species',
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
			outputs: 'Outputs',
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
			title: 'About Michaela Vojtechovska',
			subtitle: 'Controlling Apps with Eyes',
			content:
				"As you can see above, I specialize in eye-tracking research and building web applications that respond to a user’s gaze. Beyond my academic work at Palacký and Masaryk Universities, I co-founded Faktory, z.s., a student association for data-driven marketing. When I'm not in the lab, I am usually exploring mountain trails or enjoying long train journeys.",
			more: 'View CV',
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
					title: 'UX',
					content: 'Pragmatic & hedonic quality, User interface design, User testing'
				},
				3: {
					title: 'Cartography',
					content: 'Interactive map design, Spatial cognition, Visual analytics of spatial data'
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
				'I developed and tested GazePlotter, an open-source web application designed to make eye-tracking analysis more accessible, especially for beginners. It allows for quick inspection of fixation sequences, AOI-based measures, and temporal patterns directly in the browser, without the need for proprietary software (or coding).',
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
