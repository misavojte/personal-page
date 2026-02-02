<script lang="ts">
	import HeaderNavbarHamburger from './HeaderNavbarHamburger.svelte';
	import { page } from '$app/stores';

	export let navItems: { name: string; href: string }[] = [];
	export let open = false;

	const handleHambugerClick = () => {
		open = !open;
	};

	const onHamburgerKeyDown = (event: KeyboardEvent) => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			open = !open;
		}
	};
</script>

<div class="flex gap-4 items-center z-50 shrink-0 w-fit relative">
	<HeaderNavbarHamburger
		bind:open
		on:click={handleHambugerClick}
		ariaExpanded={open}
		ariaControls="site-menu"
		ariaLabel={$page.url.pathname === '/' ? 'Open main navigation' : 'Open section navigation'}
		on:keydown={onHamburgerKeyDown}
	/>
</div>
