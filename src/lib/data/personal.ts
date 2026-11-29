import { withCzechNbsp } from '../utils/czechTypography';
export const personal = {
	name: {
		en: 'Michaela Vojtechovska',
		cs: 'Michaela Vojtěchovská'
	},
	title: {
		en: 'Eye-tracking researcher',
		cs: 'Eye-tracking výzkumnice'
	},
	address: {
		name: 'Michaela Vojtechovska',
		street: {
			en: 'Department of Geoinformatics, Faculty of Science, Palacký University, 17. listopadu 50',
			cs: 'Katedra geoinformatiky, PřF UP, 17. listopadu 50'
		},
		city: {
			en: 'Olomouc',
			cs: 'Olomouc'
		},
		zip: '779 00',
		country: {
			en: 'Czech Republic',
			cs: 'Česká republika'
		}
	},
	branding: {
		title: {
			en: 'Vojtěchovská',
			cs: 'Vojtěchovská'
		},
		subtitle: {
			en: 'Eye-tracking & cartography',
			cs: 'Eye-tracking & kartografie'
		}
	},
	affiliations: [
		{
			title: {
				en: 'Palacký University Olomouc',
				cs: 'Univerzita Palackého v Olomouci'
			},
			url: 'https://www.upol.cz/',
			role: {
				en: 'Researcher and PhD student',
				cs: 'Výzkumnice a doktorandka'
			}
		}
		// {
		// 	title: {
		// 		en: 'Masaryk University Brno',
		// 		cs: 'Masarykova univerzita v Brně'
		// 	},
		// 	url: 'https://www.muni.cz/',
		// 	role: {
		// 		en: 'Researcher and software developer',
		// 		cs: 'Výzkumnice a vývojářka softwaru'
		// 	}
		// }
	],
	education: [
		{
			type: 'phd',
			isCredential: false,
			title: {
				en: 'Real-time eye-tracking in map applications',
				cs: 'Real-time eye-tracking analýza v mapových aplikacích'
			},
			description: {
				en: 'Applying eye-tracking in web applications for gaze interactions',
				cs: 'Využití eye-trackingu ve webových aplikacích pro jejich ovládání pohledem'
			},
			degree: {
				en: 'PhD',
				cs: 'Ph.D.'
			},
			field: {
				en: 'Geoinformatics and Cartography',
				cs: 'Geoinformatika a kartografie'
			},
			at: {
				en: 'Palacký University Olomouc',
				cs: 'Univerzita Palackého v Olomouci',
				url: 'https://www.upol.cz/'
			},
			location: {
				en: 'Czechia, EU',
				cs: 'Česko, EU'
			},
			period: {
				from: '2023',
				to: 'present'
			}
		},
		{
			type: 'msc',
			isCredential: true,
			credentialCategory: 'degree',
			educationalLevel: {
				en: "Master’s Degree",
				cs: 'Magisterský titul'
			},
			title: {
				en: 'Development of a tool for generating sequence charts from eye-tracking data',
				cs: 'Tvorba nástroje pro generování sekvenčních grafů z eye-trackingových dat'
			},
			description: {
				en: 'Programming a web tool for visualising eye-tracking data',
				cs: 'Programování webového nástroje pro vizualizaci eye-trackingových dat'
			},
			field: {
				en: 'Geoinformatics and Cartography',
				cs: 'Geoinformatika a kartografie'
			},
			degree: {
				en: 'MSc',
				cs: 'Mgr.'
			},
			at: {
				en: 'Palacký University Olomouc',
				cs: 'Univerzita Palackého v Olomouci',
				url: 'https://www.upol.cz/'
			},
			location: {
				en: 'Czechia, EU',
				cs: 'Česko, EU'
			},
			period: {
				from: '2021',
				to: '2023'
			}
		},
		{
			type: 'erasmus',
			isCredential: false,
			title: {
				en: 'Erasmus+ exchange programme at the University of Oslo',
				cs: 'Erasmus+ studijní pobyt na Univerzitě v Oslu'
			},
			degree: {
				en: 'Erasmus+',
				cs: 'Erasmus+'
			},
			field: {
				en: 'Geosciences',
				cs: 'Geovědy'
			},
			description: {
				en: 'Glacial fieldwork and data analysis in physical geography',
				cs: 'Terénní práce a analýza dat v oblasti glaciologie a geologie'
			},
			at: {
				en: 'University of Oslo',
				cs: 'Univerzita v Oslu',
				url: 'https://www.uio.no/'
			},
			location: {
				en: 'Norway',
				cs: 'Norsko'
			},
			period: {
				from: '2019',
				to: '2019'
			}
		},
		{
			type: 'bsc',
			isCredential: true,
			credentialCategory: 'degree',
			educationalLevel: {
				en: "Bachelor’s Degree",
				cs: 'Bakalářský titul'
			},
			title: {
				en: 'Modelling distribution of European grassland species',
				cs: 'Modelování distribuce evropských druhů travinných porostů'
			},
			description: {
				en: 'Large-scale spatial modelling of species distribution',
				cs: 'Prostorové modelování rozšíření rostlin v Evropě'
			},
			field: {
				en: 'Applied Geography',
				cs: 'Aplikovaná geografie'
			},
			degree: {
				en: 'BSc',
				cs: 'Bc.'
			},
			at: {
				en: 'Masaryk University Brno',
				cs: 'Masarykova univerzita v Brně',
				url: 'https://www.muni.cz/'
			},
			location: {
				en: 'Czechia, EU',
				cs: 'Česko, EU'
			},
			period: {
				from: '2017',
				to: '2021'
			}
		}
	]
} as const;

export type Personal = typeof personal;

// Czech typesetting: one-letter words bind to the next word
withCzechNbsp(personal);
