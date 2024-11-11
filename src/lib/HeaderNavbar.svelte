<script lang="ts">
	import HeaderNavbarLanguage from './HeaderNavbarLanguage.svelte';
	import HeaderSwitchDark from './HeaderSwitchDark.svelte';
	import HeaderNavbarHamburger from './HeaderNavbarHamburger.svelte';
	import { beforeNavigate } from '$app/navigation';

	export let navItems: { name: string; href: string }[] = [
		{ name: 'Home', href: '/' },
		{ name: 'Bibliography', href: '/bibliography' }
	];

	$: open = false;

	beforeNavigate(() => {
		open = false;
	});

	const handleHambugerClick = () => {
		open = !open;
		if (!open) {
			document.removeEventListener('click', handleClickOutside);
		} else {
			document.addEventListener('click', handleClickOutside);
		}
	};

	const handleClickOutside = (event: MouseEvent) => {
		if (
			event.target instanceof Element &&
			!event.target.closest('[data-dropdown-toggle="dropdown-menu"]')
		) {
			open = false;
			document.removeEventListener('click', handleClickOutside);
		}
	};
</script>

<div
	class="flex ml-auto gap-4 items-center relative z-50 shrink-0 w-fit fixed"
	data-dropdown-toggle="dropdown-menu"
>
	<HeaderNavbarHamburger bind:open on:click={handleHambugerClick} />
</div>

<nav
	data-dropdown-toggle="dropdown-menu"
	class="transition-all z-10 duration-300 w-full left-0 pt-4 {open
		? ''
		: 'opacity-0 -translate-y-full'} absolute top-full"
>
	<ul
		class="flex flex-col justify-center items-center gap-x-4 w-full mx-auto bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800 justify-end"
	>
		{#each navItems as { name, href }, i}
			<li class="p-4 border-b border-neutral-100 dark:border-neutral-800 w-full text-center">
				<a
					{href}
					class="text-neutral-700 dark:text-neutral-300 hover:text-orange-400 dark:hover:text-orange-400 font-semibold"
				>
					{name}
				</a>
			</li>
		{/each}
		<li class="flex items-center justify-center gap-4 w-full">
			<HeaderNavbarLanguage />
			<HeaderSwitchDark />
		</li>
	</ul>
</nav>
