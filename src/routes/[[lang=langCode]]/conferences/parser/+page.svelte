<script lang="ts">
	import EventParser from '$lib/EventParser.svelte';
	import LL from '../../../../i18n/i18n-svelte';

	// Data from +page.ts
	export let data: {
		metadata: {
			title: string;
			description: string;
		};
	};
</script>

<svelte:head>
	<title>{data.metadata.title + ' | ' + $LL.hero.title()}</title>
	<meta name="description" content={data.metadata.description} />
</svelte:head>

<EventParser />
