<script lang="ts">
	import HeaderNavbarLanguage from './HeaderNavbarLanguage.svelte';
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
	class="flex gap-4 items-center z-50 shrink-0 w-fit relative"
	data-dropdown-toggle="dropdown-menu"
>
	<HeaderNavbarHamburger bind:open on:click={handleHambugerClick} />
</div>

<nav
	data-dropdown-toggle="dropdown-menu"
	class="custom-nav transition-all z-10 duration-300 w-full left-0 right-0 pt-20 px-6 max-w-screen-md mx-auto {open
		? '-translate-y-[0px]'
		: 'opacity-0 -translate-y-[400px]'} absolute top-0"
>
	<ul
		class="flex flex-col items-center gap-x-4 w-full mx-auto bg-white dark:bg-background-90 rounded-lg border border-background justify-end"
	>
		{#each navItems as { name, href }, i}
			<li class="w-full">
				<a
					{href}
					class="p-4 block text-center border-b border-background text-neutral-700 dark:text-neutral-300 hover:text-primary dark:hover:text-primary font-semibold"
				>
					{name}
				</a>
			</li>
		{/each}
		<li class="flex items-center justify-center gap-4 w-full">
			<HeaderNavbarLanguage />
		</li>
	</ul>
</nav>
