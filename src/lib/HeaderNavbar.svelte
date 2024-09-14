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
	class="flex ml-auto gap-4 items-center relative md:hidden z-50 shrink-0 w-fit"
	data-dropdown-toggle="dropdown-menu"
	class:fixed={open}
>
	<HeaderNavbarHamburger bind:open on:click={handleHambugerClick} />
</div>

<nav
	data-dropdown-toggle="dropdown-menu"
	class="transition-all md:transition-none z-10 duration-300 w-full left-0 {open
		? ''
		: 'max-md:opacity-0 max-md:-translate-y-full'} max-md:absolute max-md:z-10 max-md:top-full max-md:p-4"
>
	<ul
		class="flex max-md:flex-col max-md:justify-center items-center gap-x-4 max-md:shadow-sm w-full mx-auto bg-white dark:bg-neutral-900 max-md:rounded-lg max-md:border max-md:border-gray-200 max-md:dark:border-gray-800 justify-end"
	>
		{#each navItems as { name, href }, i}
			<li
				class="p-4 max-md:border-b max-md:border-gray-100 dark:max-md:border-gray-800 max-md:w-full max-md:text-center"
			>
				<a
					{href}
					class="text-gray-700 dark:text-gray-300 hover:text-orange-400 dark:hover:text-orange-400 font-semibold"
				>
					{name}
				</a>
			</li>
		{/each}
		<li class="flex items-center justify-center gap-4 w-full md:w-fit">
			<HeaderNavbarLanguage />
			<HeaderSwitchDark />
		</li>
	</ul>
</nav>
