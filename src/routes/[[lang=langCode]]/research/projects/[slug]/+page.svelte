<script lang="ts">
	import ResearchProjectItem from '$lib/ResearchProjectItem.svelte';
	import type { ResearchProjectParsed } from '$lib/service/researchProjectsService';
	import LL from '../../../../../i18n/i18n-svelte';
	import { locale } from '../../../../../i18n/i18n-svelte';

	export let data: {
		project: ResearchProjectParsed;
		metadata: {
			title: string;
			description: string;
		};
	};
</script>

<ResearchProjectItem project={data.project} />
