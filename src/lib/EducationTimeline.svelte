<script lang="ts">
	import { BODY_SMALL, CARD_HEADING } from './styles/typography';
	import LL from '../i18n/i18n-svelte';
	import Card from './Layout/Card.svelte';
	import CardGroup from './Layout/CardGroup.svelte';

	// Define the structure for education items
	interface EducationItem {
		startYear: string;
		endYear?: string;
		degree: string;
		field: string;
		at: string;
		location: string;
		description: string;
	}

	export let educationItems: EducationItem[] = [];

	// Helper function to format the date range
	function formatDateRange(item: EducationItem): string {
		if (item.endYear) {
			return `${item.startYear} - ${item.endYear}`;
		} else {
			return `${item.startYear} - ${$LL.education.present()}`;
		}
	}
</script>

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
