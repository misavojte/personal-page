<script>
	import Bibliography from '$lib/Bibliography.svelte';
	import LL from '../../../i18n/i18n-svelte';
</script>

<svelte:head>
	<title>{$LL.bibliography.title() + ' | ' + $LL.hero.title()}</title>
	<meta name="description" content={$LL.bibliography.description()} />
	<meta property="og:image" content="/michaela_vojtechovska.jpg" />
	<meta property="og:url" content="https://vojtechovska.com" />
	<meta property="og:type" content="website" />
</svelte:head>
<Bibliography />
