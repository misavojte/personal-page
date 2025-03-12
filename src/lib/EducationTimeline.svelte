<script lang="ts">
	import { HEADING_THREE, BODY_SMALL } from './styles/typography';
	import LL from '../i18n/i18n-svelte';
	import BadgedCard from './Layout/BadgedCard.svelte';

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
	<div class="space-y-6 mt-6 relative">
		<!-- Timeline vertical line - adjusted to connect dots perfectly -->
		<div class="absolute left-[11px] top-0 bottom-0 w-[2px] bg-primary-dark/30"></div>

		{#each educationItems as item}
			<div class="education-item pl-10 group relative">
				<!-- Timeline dot - precisely aligned with the h3 heading in BadgedCard -->
				<div
					class="absolute left-0 top-[1.95rem] w-6 h-6 rounded-full border-2 border-primary-dark/30 bg-white dark:bg-background-90 z-10 flex"
				>
					<!-- Inner dot with perfect centering -->
					<div
						class="w-2 h-2 rounded-full bg-primary-dark m-auto group-hover:scale-150 transition-transform duration-300"
					></div>
				</div>

				<BadgedCard badge={formatDateRange(item)} interactive={false} borderGradient={false}>
					<h3 class={HEADING_THREE + ' mb-2 pr-16'}>
						{item.degree + ' ' + item.field}
					</h3>

					<p class="text-primary-dark font-medium text-sm mb-1">
						{item.at}
						{item.location}
					</p>

					<p class={BODY_SMALL}>
						{item.description}
					</p>
				</BadgedCard>
			</div>
		{/each}
	</div>
</div>
