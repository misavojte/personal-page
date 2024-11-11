<script lang="ts">
	import Branding from './Branding.svelte';
	import HeaderNavbar from './HeaderNavbar.svelte';
	import Container from './Layout/Container.svelte';
	import ContainerLarge from './Layout/ContainerLarge.svelte';

	export let navItems: { name: string; href: string }[] = [
		{ name: 'Home', href: '/' },
		{ name: 'Bibliography', href: '/bibliography' }
	];
</script>

<header class="relative">
	<ContainerLarge>
		<div class="relative">
			<div class="flex py-4 justify-between items-center gap-4 w-full mx-auto">
				<Branding />
				<HeaderNavbar {navItems} />
			</div>
		</div>
	</ContainerLarge>
	<div
		class="absolute bg-white dark:bg-neutral-900 z-40 w-full h-full top-0 left-0 border-b border-neutral-200 dark:border-neutral-800"
	></div>
</header>
