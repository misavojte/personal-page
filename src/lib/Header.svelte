<script lang="ts">
	import Branding from './Branding.svelte';
	import HeaderNavbar from './HeaderNavbar.svelte';

	export let navItems: { name: string; href: string }[] = [
		{ name: 'Home', href: '/' },
		{ name: 'Bibliography', href: '/bibliography' }
	];
</script>

<header class="relative">
	<div class="flex p-6 lg:px-12 justify-between items-center gap-4 w-full mx-auto">
		<Branding />
		<HeaderNavbar {navItems} />
	</div>
	<div
		class="absolute border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-neutral-900 shadow-sm max-md:z-40 w-full h-full top-0 left-0"
	></div>
</header>
