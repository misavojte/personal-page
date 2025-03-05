<script lang="ts">
	import Events from '$lib/Events.svelte';
	import LL from '../../../i18n/i18n-svelte';
	import PageMetadata from '$lib/PageMetadata.svelte';
</script>

<svelte:head>
	<title>{$LL.events.title() + ' | ' + $LL.hero.title()}</title>
	<meta name="description" content={$LL.events.description()} />
	<meta property="og:image" content="/michaela_vojtechovska.jpg" />
	<meta property="og:url" content="https://vojtechovska.com" />
	<meta property="og:type" content="website" />
</svelte:head>
<Events />

<PageMetadata title={$LL.events.title()} breadcrumbName={$LL.events.title()} />
