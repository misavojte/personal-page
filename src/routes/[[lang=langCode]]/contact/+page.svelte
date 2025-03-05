<script>
	import Contact from '$lib/Contact.svelte';
	import LL from '../../../i18n/i18n-svelte';
	import PageMetadata from '$lib/PageMetadata.svelte';
</script>

<svelte:head>
	<title>{$LL.contact.title() + ' | ' + $LL.hero.title()}</title>
	<meta name="description" content={$LL.contact.description()} />
	<meta property="og:image" content="/michaela_vojtechovska.jpg" />
	<meta property="og:url" content="https://vojtechovska.com" />
	<meta property="og:type" content="website" />
</svelte:head>

<Contact />

<PageMetadata title={$LL.contact.title()} breadcrumbName={$LL.contact.title()} />
