<script lang="ts">
	import HeaderNavbarLanguage from './HeaderNavbarLanguage.svelte';
	import HeaderNavbarHamburger from './HeaderNavbarHamburger.svelte';
	import { beforeNavigate } from '$app/navigation';
	import { page } from '$app/stores';
	import { tick } from 'svelte';

	export let navItems: { name: string; href: string }[] = [
		{ name: 'Home', href: '/' },
		{ name: 'Bibliography', href: '/bibliography' }
	];

	$: open = false;
	let menuEl: HTMLElement;
	let toggleEl: HTMLElement;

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

	const focusFirstMenuItem = async () => {
		await tick();
		const firstLink = menuEl?.querySelector<HTMLAnchorElement>('a.menu-link');
		firstLink?.focus();
	};

	const onHamburgerKeyDown = async (event: KeyboardEvent) => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			open = true;
			await focusFirstMenuItem();
		}
		if (event.key === 'ArrowDown') {
			open = true;
			await focusFirstMenuItem();
		}
		if (event.key === 'Tab' && !event.shiftKey) {
			// Move focus into the first menu item
			open = true;
			event.preventDefault();
			await focusFirstMenuItem();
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
	const handleMenuFocusOut = (event: FocusEvent) => {
		const next = event.relatedTarget as Element | null;
		if (!next) {
			open = false;
			return;
		}
		if (!menuEl?.contains(next) && !toggleEl?.contains(next)) {
			open = false;
		}
	};
</script>

<div
	class="flex gap-4 items-center z-50 shrink-0 w-fit relative"
	data-dropdown-toggle="dropdown-menu"
	bind:this={toggleEl}
>
	<HeaderNavbarHamburger
		bind:open
		on:click={handleHambugerClick}
		ariaExpanded={open}
		ariaControls="site-menu"
		ariaLabel={$page.url.pathname === '/' ? 'Open main navigation' : 'Open section navigation'}
		on:keydown={onHamburgerKeyDown}
	/>
</div>

<nav
	data-dropdown-toggle="dropdown-menu"
	id="site-menu"
	class="custom-nav transition-all z-10 duration-300 w-full left-0 right-0 pt-20 px-6 max-w-screen-md mx-auto {open
		? '-translate-y-[0px]'
		: 'opacity-0 -translate-y-[400px]'} absolute top-0"
	on:focusin={() => (open = true)}
	on:focusout={handleMenuFocusOut}
	bind:this={menuEl}
	aria-label="Main navigation"
>
	<ul
		class="flex flex-col items-center gap-x-4 w-full mx-auto rounded-lg border justify-end border-primary-dark/30 bg-[#111118] sm:bg-gradient-to-r sm:from-[#111118] sm:via-[#131319] sm:to-[#111118]"
		role="menu"
		aria-label="Primary navigation"
	>
		{#each navItems as { name, href }, i}
			<li class="w-full">
				<a
					{href}
					class="p-4 block text-center border-b border-primary-dark/20 text-neutral-700 dark:text-neutral-300 hover:text-primary dark:hover:text-primary font-semibold menu-link transition-colors"
					aria-current={$page.url.pathname === href ? 'page' : undefined}
					role="menuitem"
					tabindex={open ? 0 : -1}
					on:focus={() => (open = true)}
					data-sveltekit-preload-data="hover"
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

<!-- Close menu on Escape key -->
<svelte:window
	on:keydown={(e) => {
		if (e.key === 'Escape') open = false;
	}}
/>
