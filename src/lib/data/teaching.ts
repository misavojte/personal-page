import { withCzechNbsp } from '../utils/czechTypography';
type LangEntry = {
	en: string;
	cs: string;
};

export type TeachingItem = {
	course: LangEntry;
	role: LangEntry;
	institution: LangEntry;
	schedule: LangEntry;
	dateFrom: string; // YYYY-MM-DD — sort key, not displayed
};

export const teachingArray: TeachingItem[] = [
	{
		course: {
			en: 'Programmatic Data Processing (KGI/PRODA)',
			cs: 'Programové zpracování dat (KGI/PRODA)'
		},
		role: {
			en: 'Course designer, lecturer and examiner',
			cs: 'Autorka kurzu, přednášející a zkoušející'
		},
		institution: {
			en: 'Department of Geoinformatics, Palacký University Olomouc',
			cs: 'Katedra geoinformatiky, Univerzita Palackého v Olomouci'
		},
		schedule: {
			en: '2023 – present',
			cs: '2023 – současnost'
		},
		dateFrom: '2023-02-01'
	},
	{
		course: {
			en: 'Lecturing on usability and eye-tracking (KGI/COCAR, KGI/MAUSE, KGI/XGCC)',
			cs: 'Přednášky o použitelnosti a eye-trackingu (KGI/COCAR, KGI/MAUSE, KGI/XGCC)'
		},
		role: {
			en: 'Substitute lecturer',
			cs: 'Zastupující přednášející'
		},
		institution: {
			en: 'Department of Geoinformatics, Palacký University Olomouc',
			cs: 'Katedra geoinformatiky, Univerzita Palackého v Olomouci'
		},
		schedule: {
			en: '2024 – present',
			cs: '2024 – současnost'
		},
		dateFrom: '2024-01-01'
	}
].sort((a, b) => (a.dateFrom < b.dateFrom ? 1 : a.dateFrom > b.dateFrom ? -1 : 0));

// Czech typesetting: one-letter words bind to the next word
withCzechNbsp(teachingArray);
