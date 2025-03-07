<script lang="ts">
	import ResearchProjectItem from '$lib/ResearchProjectItem.svelte';
	import type { ResearchProjectParsed } from '$lib/service/researchProjectsService';
	import LL from '../../../../i18n/i18n-svelte';
	import { locale } from '../../../../i18n/i18n-svelte';

	export let data: {
		project: ResearchProjectParsed;
		metadata: {
			title: string;
			description: string;
		};
	};
</script>

<svelte:head>
	<title>{data.project.name[$locale] + ' | ' + $LL.hero.title()}</title>
	<meta name="description" content={data.project.shortDescription[$locale]} />
	<meta property="og:image" content="/michaela_vojtechovska.jpg" />
	<meta property="og:url" content="https://vojtechovska.com" />
	<meta property="og:type" content="website" />
</svelte:head>

<ResearchProjectItem project={data.project} />
