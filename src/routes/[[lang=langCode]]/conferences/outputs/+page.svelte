<script lang="ts">
	import EventsOutputs from '$lib/EventsOutputs.svelte';
	import LL from '../../../../i18n/i18n-svelte';
	import PageMetadata from '$lib/PageMetadata.svelte';
</script>

<svelte:head>
	<title>{$LL.events.output.title() + ' | ' + $LL.hero.title()}</title>
	<meta name="description" content={$LL.bibliography.description()} />
	<meta property="og:image" content="/michaela_vojtechovska.jpg" />
	<meta property="og:url" content="https://vojtechovska.com" />
	<meta property="og:type" content="website" />
</svelte:head>

<EventsOutputs />

<PageMetadata title={$LL.events.output.title()} breadcrumbName={$LL.events.output.title()} />
