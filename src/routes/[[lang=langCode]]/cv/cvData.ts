import type { TranslationFunctions } from '../../../i18n/i18n-types';

export interface EducationItem {
	dates: string;
	degree: string;
	field: string;
	institution: string;
	location: string;
	thesis?: string;
}

export interface MobilityItem {
	date: string;
	label: string;
	institution: string;
	location: string;
	title: string;
}

export interface FocusArea {
	title: string;
	content: string;
}

export interface SkillCategory {
	label: string;
	content: string;
}

export function getCvData(LL: TranslationFunctions) {
	const educationItems: EducationItem[] = [
		{
			dates: '2023 – ' + LL.education.present(),
			degree: LL.education.phd.degree(),
			field: LL.education.phd.field(),
			institution: LL.education.phd.at(),
			location: LL.education.phd.location(),
			thesis: LL.education.phd.title()
		},
		{
			dates: '2021 – 2023',
			degree: LL.education.msc.degree(),
			field: LL.education.msc.field(),
			institution: LL.education.msc.at(),
			location: LL.education.msc.location(),
			thesis: LL.education.msc.title()
		},
		{
			dates: '2017 – 2021',
			degree: LL.education.bsc.degree(),
			field: LL.education.bsc.field(),
			institution: LL.education.bsc.at(),
			location: LL.education.bsc.location(),
			thesis: LL.education.bsc.title()
		}
	];

	const mobilityItems: MobilityItem[] = [
		{
			date: '2026',
			label: LL.education.salzburg.degree(),
			institution: LL.education.salzburg.at(),
			location: LL.education.salzburg.location(),
			title: LL.education.salzburg.title()
		},
		{
			date: '2025',
			label: LL.education.lithuania.degree(),
			institution: LL.education.lithuania.at(),
			location: LL.education.lithuania.location(),
			title: LL.education.lithuania.title()
		},
		{
			date: '2023',
			label: LL.education.blendedMobility.degree(),
			institution: LL.education.blendedMobility.at(),
			location: LL.education.blendedMobility.location(),
			title: LL.education.blendedMobility.title()
		},
		{
			date: '2019',
			label: LL.education.erasmus.degree(),
			institution: LL.education.erasmus.at(),
			location: LL.education.erasmus.location(),
			title: LL.education.erasmus.title()
		}
	];

	const focusAreas: FocusArea[] = [
		{
			title: LL.landing.aboutme.focus[1].title(),
			content: LL.landing.aboutme.focus[1].content()
		},
		{
			title: LL.landing.aboutme.focus[2].title(),
			content: LL.landing.aboutme.focus[2].content()
		},
		{
			title: LL.landing.aboutme.focus[3].title(),
			content: LL.landing.aboutme.focus[3].content()
		}
	];

	// Note: Skill translations are currently hardcoded in the svelte file based on locale variable,
	// so we use LL to decide the language or extract them here
	// I will just use English and Czech manually, but ideally they'd be in i18n
	return { educationItems, mobilityItems, focusAreas };
}

export function getSkills(locale: 'en' | 'cs'): SkillCategory[] {
	return [
		{
			label: locale === 'cs' ? 'Programování' : 'Programming',
			content: 'TypeScript, JavaScript, Python, R, HTML/CSS, SQL'
		},
		{
			label: locale === 'cs' ? 'Frameworky' : 'Frameworks',
			content: 'SvelteKit, Svelte, Three.js'
		},
		{
			label: 'Eye-tracking',
			content:
				locale === 'cs'
					? 'Tobii Pro, OGAMA, Gazepoint, Pupil Labs, vývoj vlastních nástrojů'
					: 'Tobii Pro, OGAMA, Gazepoint, Pupil Labs, custom tool development'
		},
		{
			label: 'GIS',
			content: 'QGIS, ArcGIS, Leaflet, MapLibre'
		},
		{
			label: locale === 'cs' ? 'Jazyky' : 'Languages',
			content:
				locale === 'cs' ? 'čeština (mateřský jazyk), angličtina (C1)' : 'Czech (native), English (C1)'
		}
	];
}
