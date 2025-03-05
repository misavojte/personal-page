<script lang="ts">
	import Footer from '$lib/Footer.svelte';
	import Header from '$lib/Header.svelte';
	import LL from '../i18n/i18n-svelte';
	import { domain } from '$lib/data/domain';
	import { page } from '$app/stores';

	import '../app.css';

	$: navItems = [
		{ href: $LL.LINK('/'), name: $LL.home() },
		{ href: $LL.LINK('/contact'), name: $LL.contact.title() },
		{ href: $LL.LINK('/bibliography'), name: $LL.bibliography.title() },
		{ href: $LL.LINK('/conferences'), name: $LL.events.title() }
	];

	$: canonical = `${domain}${$page.url.pathname}`;
</script>

<svelte:head>
	<link rel="canonical" href={canonical} />
</svelte:head>

<div class="flex h-full flex-col min-h-screen">
	<Header {navItems} />
	<main class="flex-grow">
		<slot />
	</main>
	<Footer />
</div>
