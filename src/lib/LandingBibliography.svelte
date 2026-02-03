<script lang="ts">
	import BibliographyPreview from './BibliographyPreview.svelte';
	import TitleSectionCatchphrase from './Layout/TitleSectionCatchphrase.svelte';
	import TitleSectionFact from './Layout/TitleSectionFact.svelte';
	import type { BibliographyItemParsed } from './service/bibliographyService';
	import LL from '../i18n/i18n-svelte';
	import Card from './Layout/Card.svelte';
	import CardGroup from './Layout/CardGroup.svelte';

	export let items: BibliographyItemParsed[] = [];

	// Education data
	const educationItems = [
		{
			startYear: '2023',
			degree: $LL.education.phd.degree(),
			field: $LL.education.phd.field(),
			at: $LL.education.phd.at(),
			location: $LL.education.phd.location(),
			description: $LL.education.phd.description()
		},
		{
			startYear: '2021',
			endYear: '2023',
			degree: $LL.education.msc.degree(),
			field: $LL.education.msc.field(),
			at: $LL.education.msc.at(),
			location: $LL.education.msc.location(),
			description: $LL.education.msc.description()
		},
		{
			startYear: '2019',
			endYear: '2019',
			degree: $LL.education.erasmus.degree(),
			field: $LL.education.erasmus.field(),
			at: $LL.education.erasmus.at(),
			location: $LL.education.erasmus.location(),
			description: $LL.education.erasmus.description()
		},
		{
			startYear: '2017',
			endYear: '2021',
			degree: $LL.education.bsc.degree(),
			field: $LL.education.bsc.field(),
			at: $LL.education.bsc.at(),
			location: $LL.education.bsc.location(),
			description: $LL.education.bsc.description()
		}
	];

	// Helper function to format the date range
	function formatDateRange(item: (typeof educationItems)[0]): string {
		if (item.endYear) {
			return `${item.startYear} - ${item.endYear}`;
		} else {
			return `${item.startYear} - ${$LL.education.present()}`;
		}
	}
</script>

<!-- Bibliography Section -->
<section class="mb-16 md:mb-24 last:mb-0">
	<div class="max-w-sm w-full mx-auto px-5 sm:px-6 md:px-8 sm:max-w-3xl flex-grow">
		<!-- Refined section header -->
		<div class="mb-4 sm:mb-8">
			<TitleSectionFact margin={false}>{$LL.bibliography.latest()}</TitleSectionFact>
		</div>

		<!-- Bibliography preview with enhanced styling -->
		<div class="relative">
			<BibliographyPreview {items} />
		</div>
	</div>
</section>

<!-- Academic Resources Section -->
<section class="mb-16 md:mb-24 last:mb-0">
	<div class="max-w-sm w-full mx-auto px-5 sm:px-6 md:px-8 sm:max-w-3xl flex-grow">
		<!-- Refined section header -->
		<div class="mb-4 sm:mb-6">
			<TitleSectionFact margin={false}>{$LL.landing.other.other.title()}</TitleSectionFact>
		</div>

		<CardGroup additionalClasses="mt-4 sm:mt-6">
			<Card
				grouped={true}
				fullWidth={false}
				href={$LL.LINK('/conferences/')}
				title={$LL.events.title()}
			>
				<div slot="icon">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="28"
						height="28"
						fill="currentColor"
						viewBox="0 0 16 16"
					>
						<path
							d="M16 8c0 3.866-3.582 7-8 7a9 9 0 0 1-2.347-.306c-.584.296-1.925.864-4.181 1.234-.2.032-.352-.176-.273-.362.354-.836.674-1.95.77-2.966C.744 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7M5 8a1 1 0 1 0-2 0 1 1 0 0 0 2 0m4 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0m3 1a1 1 0 1 0 0-2 1 1 0 0 0 0 2"
						/>
					</svg>
				</div>
			</Card>

			<Card
				grouped={true}
				fullWidth={false}
				href={$LL.LINK('/conferences/outputs/')}
				title={$LL.events.output.title()}
			>
				<div slot="icon">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="28"
						height="28"
						fill="currentColor"
						viewBox="0 0 16 16"
					>
						<path
							d="M14 9.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0m-6 5.7c0 .8.8.8.8.8h6.4s.8 0 .8-.8-.8-3.2-4-3.2-4 2.4-4 3.2"
						/>
						<path
							d="M2 2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h5.243c.122-.326.295-.668.526-1H2a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v7.81c.353.23.656.496.91.783Q16 12.312 16 12V4a2 2 0 0 0-2-2z"
						/>
					</svg>
				</div>
			</Card>

			<Card
				grouped={true}
				fullWidth={false}
				href={$LL.LINK('/bibliography/')}
				title={$LL.bibliography.title()}
			>
				<div slot="icon">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="28"
						height="28"
						fill="currentColor"
						viewBox="0 0 16 16"
					>
						<path
							d="M5 0h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2 2 2 0 0 1-2 2H3a2 2 0 0 1-2-2h1a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1H1a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v9a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1H3a2 2 0 0 1 2-2z"
						/>
						<path
							d="M1 6v-.5a.5.5 0 0 1 1 0V6h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1H1zm0 3v-.5a.5.5 0 0 1 1 0V9h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1H1zm0 2.5v.5H.5a.5.5 0 0 0 0 1h2a.5.5 0 0 0 0-1H2v-.5a.5.5 0 0 0-1 0z"
						/>
					</svg>
				</div>
			</Card>

			<Card
				grouped={true}
				fullWidth={false}
				href={$LL.LINK('/research-grants/')}
				title={$LL.researchProjects.title() || 'Research Projects'}
			>
				<div slot="icon">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="28"
						height="28"
						fill="currentColor"
						viewBox="0 0 16 16"
					>
						<path
							d="M1 2.828c.885-.37 2.154-.769 3.388-.893 1.33-.134 2.458.063 3.112.752v9.746c-.935-.53-2.12-.603-3.213-.493-1.18.12-2.37.461-3.287.811V2.828zm7.5-.141c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492V2.687zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783z"
						/>
					</svg>
				</div>
			</Card>
		</CardGroup>
	</div>
</section>

<!-- Education Section -->
<section class="mb-16 md:mb-24 last:mb-0">
	<div class="max-w-sm w-full mx-auto px-5 sm:px-6 md:px-8 sm:max-w-3xl flex-grow">
		<!-- Refined section header -->
		<div class="mb-4 sm:mb-6">
			<TitleSectionFact margin={false}>{$LL.landing.other.formalEducation.title()}</TitleSectionFact
			>
		</div>

		<div class="relative">
			<div class="mt-4 sm:mt-6">
				<CardGroup cols={1}>
					{#each educationItems as item}
						<div class="education-item">
							<Card
								interactive={false}
								grouped={true}
								title={item.degree + ' ' + item.field}
								metadata={[formatDateRange(item), item.at + ' ' + item.location]}
								description={item.description}
							/>
						</div>
					{/each}
				</CardGroup>
			</div>
		</div>
	</div>
</section>
