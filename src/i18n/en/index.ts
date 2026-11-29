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
	header: {
		mainNavigation: 'Main',
		skip: 'Skip to main content'
	},
	footer: {
		lastRevised: 'Last revised {0}',
		about: 'Eye-tracking researcher at the Department of Geoinformatics, Palacký University Olomouc.',
		profiles: 'Academic profiles',
		licence: 'Texts and drawings on this site: CC BY 4.0'
	},
	hero: {
		title: 'Michaela Vojtechovska',
		subtitle: 'Eye-tracking researcher',
		summary:
			'I research eye-tracking. Where people look when they read a map, and how the eyes alone can make things happen on a screen. I want the tools I make to work for complete beginners too.',
		contact: 'Connect with me',
		selectedPublication: 'Selected publication',
		affiliation: 'Palacký University Olomouc',
		cta: {
			email: 'Write an email'
		}
	},
	pagination: {
		label: 'Pages',
		title: 'Page {0} of {1}',
		page: 'Page {0}',
		previous: 'Previous',
		next: 'Next'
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
			otherPublications: 'Other publications',
			originalLanguage: 'Original language',
			reference: 'How to cite it',
			contribution: 'What it adds to the field',
			questionsAddressed: 'Questions it answers',
			otherPublicationsCount: '{0} other publications',
			read: 'Read the paper',
			type: 'Type',
			proceedings: 'Proceedings',
			copy: 'Copy citation',
			copied: 'Copied',
			paperItself: 'The paper itself',
			asPublished: 'as published',
			translatedFrom: {
				en: 'translated from English',
				cs: 'translated from Czech'
			},
			journalArticleIn: 'Journal article in',
			conferencePaperIn: 'Paper in'
		},
		noPublications: 'No publications available.',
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
			zip: 'Postcode',
			country: 'Country'
		},
		emailNow: 'Send email',
		howToReach: 'Contact Michaela Vojtechovska',
		primaryContact: 'Main contact',
		writeMessage: 'Write message',
		digitalCommunication: 'Academic and professional profiles',
		physicalAddress: 'Office address',
		connectWithThePerson: 'Get in touch'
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
			degree: 'PhD',
			field: 'Geoinformatics and Cartography',
			at: 'Palacký University Olomouc',
			location: 'Czechia, EU'
		},
		msc: {
			title: 'Development of a tool for generating sequence charts from eye-tracking data',
			description: 'Programming a web tool for visualising eye-tracking data',
			field: 'Geoinformatics and Cartography',
			degree: 'MSc',
			at: 'Palacký University Olomouc',
			location: 'Czechia, EU'
		},
		erasmus: {
			title: 'Glacial fieldwork and data analysis in physical geography',
			degree: 'Erasmus+ Study Exchange Programme',
			field: 'Geosciences',
			description:
				'Focused on glacial geomorphology, mapping, and environmental data analysis in Nordic environments',
			at: 'University of Oslo',
			location: 'Norway'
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
		salzburg: {
			title: 'Gaze-based interaction with geovisualisations',
			degree: 'CEEPUS Mobility Programme',
			field: 'Geoinformatics',
			description:
				'Research mobility at Z_GIS focused on gaze-based interaction with geovisualizations',
			at: 'Paris Lodron University of Salzburg',
			location: 'Austria, EU'
		},
		lithuania: {
			title: 'Implementing eye-tracking methods in cartography education research',
			degree: 'Invited research stay',
			field: 'Cartography',
			description:
				'Technical consultation and hands-on implementation of eye-tracking methods for educational cartography research',
			at: 'Kaunas University of Technology',
			location: 'Lithuania, EU'
		},
		bsc: {
			title: 'Modelling distribution of European grassland species',
			description: 'Large-scale spatial modelling of species distribution',
			field: 'Applied Geography',
			degree: 'BSc',
			at: 'Masaryk University Brno',
			location: 'Czechia, EU'
		}
	},
	locale: {
		cs: 'Czech',
		en: 'English'
	},
	workshops: {
		title: 'Workshops',
		listTitle: 'List of workshops',
		description:
			'List of workshops I have organised or co-presented, including standalone events as well as workshops held alongside conferences.',
		item: {
			detail: 'Workshop detail',
			propertiesTitle: 'Workshop details',
			propertiesCatchphrase: 'About the workshop',
			heldAt: 'Held at'
		}
	},
	teaching: {
		title: 'Teaching'
	},
	awards: {
		title: 'Awards',
		listTitle: 'List of awards',
		description:
			'List of awards, prizes and nominations I have received for academic and cartographic work.',
		item: {
			awardedBy: 'Awarded by',
			forWork: 'For',
			with: 'With'
		}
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
			organizer: 'Organiser',
			date: 'Date',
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
			},
			// One small line above each of my contributions: what it was and what I did
			kind: {
				presentation: 'Talk',
				poster: 'Poster'
			},
			myRole: {
				presenter: 'I presented',
				coauthor: 'co-author',
				copresenter: 'I presented with colleagues'
			},
			myPart: 'What I brought'
		},
		output: {
			goTo: 'See all conference outputs',
			title: 'Conference outputs',
			outputs: 'Outputs',
			description:
				'List of outputs from me and my colleagues, mostly presentations and posters, from the conference. Some of them are available as proceedings papers.',
			table: {
				title: 'Contributions',
				apa: 'Output item',
				conference: 'Conference',
				publication: 'Publication',
				conferenceAvailable: 'See conference',
				publicationAvailable: 'See publication',
				nonExisting: 'No',
				total: 'Total'
			}
		}
	},
	research: {
		title: 'Research',
		description:
			'Publications, software, conferences and other outputs of my eye-tracking research.',
		filters: {
			label: 'Filter by category',
			all: 'All',
			publications: 'Publications',
			software: 'Software',
			conferences: 'Conferences',
			contributions: 'Conference contributions',
			awards: 'Awards',
			projects: 'Research projects',
			workshops: 'Workshops'
		},
		types: {
			publications: 'Publication',
			software: 'Software',
			conferences: 'Conference',
			contributions: 'Conference contribution',
			awards: 'Award',
			projects: 'Project involvement',
			workshops: 'Workshop'
		},
		empty: 'Nothing here yet.',
		software: {
			since: 'Since',
			status: 'Status',
			active: 'Actively developed',
			inactive: 'No longer developed',
			source: 'Source code',
			openSource: 'Open source',
			closedSource: 'Not public',
			closedForNow: 'Closed for now (in active development)',
			open: 'Open {0}',
			repository: 'Source code',
			related: 'Related publications',
			sinceYear: 'Since {0}',
			details: 'At a glance',
			stack: 'Built with',
			license: 'Licence',
			package: 'Package',
			docs: 'Documentation',
			project: 'Project'
		},
		// Imprint: the language of an item, said only when it differs from the page
		inLanguage: {
			cs: 'In Czech',
			en: 'In English'
		},
		subFilters: {
			open: 'More filters for {0}',
			kind: 'Type',
			authorship: 'Authorship',
			venue: 'Venue',
			international: 'Held abroad',
			journalArticle: 'Journal article',
			conferencePaper: 'Conference paper',
			firstAuthor: 'First author'
		}
	},
	landing: {
		eyeTracking: {
			title: 'What is eye-tracking?',
			intro:
				'Eye-tracking measures where a person looks, for how long and in what order. A camera records eye movements tens to hundreds of times per second, and the data then show what people notice, what they miss and where they hesitate.',
			photoAlt: 'A child wearing eye-tracking glasses plays a game on a monitor: a smiling Earth shoots down asteroids wherever the child looks.',
			photoCaption: 'In the game, Earth shoots down asteroids wherever the player looks. I made it, along with its link to the eye-tracking glasses.',
			photoCredit: 'Photo: Pevnost poznání',
			usesLead: 'It is used wherever attention matters:',
			uses: {
				maps: {
					title: 'Maps and visualisations',
					text: 'How we read maps and charts, and how to make them clearer.'
				},
				web: {
					title: 'Websites and apps',
					text: 'Where users look for controls and what they overlook.'
				},
				education: {
					title: 'Education and reading',
					text: 'For example in detecting and treating dyslexia.'
				},
				gaze: {
					title: 'Gaze control',
					text: 'Applications that respond to where you look.'
				}
			},
			outro: 'I develop methods and tools that help analyse and visualise this data.'
		},
		tools: {
			title: 'Tools I make',
			lead: 'I want the analysis of eye-tracking data to be within reach of anyone, complete beginners included.',
			gazeplotter:
				'Free and open source. No licence to buy, no installation, no code to write: open your data in the browser and simply start. The data never leave your computer.',
			loopAlt:
				'GazePlotter playing back a fixation heatmap over a painting: warm spots show where thirteen viewers looked as time passes.',
			openApp: 'Open gazeplotter.com',
			sourceCode: 'Source code',
			details: 'About GazePlotter',
			otherTitle: 'More software'
		},
		outputs: {
			publications: 'Peer-reviewed publications',
			software: 'Software',
			conferences: 'Conferences',
			projects: 'Project involvement',
			awards: 'Awards',
			conferenceOutputs: 'Conference contributions'
		},
		aboutme: {
			title: 'Smalltalk cheat sheet',
			subtitle: 'Controlling Apps with Eyes',
			content:
				"As you can see above, I specialise in eye-tracking research and building web applications that respond to a user’s gaze. Beyond my academic work at Palacký and Masaryk Universities, I co-founded Faktory, z.s., a student association for data-driven marketing. When I’m not in the lab, I am usually exploring mountain trails or enjoying long train journeys.",
			more: 'View CV',
			items: {
				geography: 'Measured Norwegian glacier melt',
				hiking: 'Hiking',
				trains: 'Rail transport: trains, trams, metros',
				ghibli: 'Ghibli and Wes Anderson',
				rpg: "RPGs, especially Baldur’s Gate 3",
				archery: 'Archery',
				animals: 'Cats and corvids'
			},
			cta: {
				writeMe: 'Write to me',
				moreContacts: 'All contacts',
				viewCv: 'Curriculum vitae'
			},
			affiliation: {
				title: 'Affiliation',
				description: 'Current academic and professional relationships',
				1: {
					title: 'Palacký University Olomouc',
					content: 'Researcher and PhD student'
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
				subtitle: 'PhD in gaze interaction'
			},
			other: {
				title: 'Other academic activities'
			},
			academicResources: {
				description: 'Additional resources and academic activities'
			}
		},
		soWhat: {
			title: 'So what?',
			writeEmail: 'Write an email',
			goToContact: 'Go to contact page',
			seeCv: 'See Curriculum Vitae'
		}
	},
	common: {
		actions: {
			explore: 'Explore'
		},
		readMore: 'Read more'
	},
	researchProjects: {
		title: 'Research grants',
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
			organization: 'Host organisation',
			dateRange: 'Project timeline',
			duration: 'Project duration',
			basicInfo: 'Basic information',
			description: 'Project description',
			role: 'My role',
			myInvolvement: 'My involvement',
			involvementType: 'Involvement type',
			internal: 'team member',
			external: 'external collaborator',
			involvementPeriod: 'Involvement period',
			involvementDuration: 'Duration of involvement',
			fundingInfo: 'Funding information',
			fundingAgency: 'Funding agency',
			fundingAmount: 'Grant amount',
			projectUrl: 'Project URL',
			visitProject: 'Visit project website',
			relatedPublications: 'Related publications',
			relatedSoftware: 'Software developed in the project',
			publicationsCount: '# publications',
			viewAllPublications: 'View all publications'
		}
	}
} satisfies BaseTranslation;

export default en;
