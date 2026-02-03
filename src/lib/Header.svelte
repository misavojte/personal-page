<script lang="ts">
	import HeaderNavbar from './HeaderNavbar.svelte';
	import HeaderNavbarLanguage from './HeaderNavbarLanguage.svelte';
	import LL from '../i18n/i18n-svelte';
	import { beforeNavigate } from '$app/navigation';
	import { page } from '$app/stores';
	import { fade } from 'svelte/transition';

	export let navItems: { name: string; href: string }[] = [
		{ name: 'Home', href: '/' },
		{ name: 'Bibliography', href: '/bibliography' }
	];

	export let open = false;

	beforeNavigate(() => {
		open = false;
	});
</script>

<header class="z-[100] fixed top-0 h-14 w-full">
	<!-- 1. Drawer Layer (Behind header bar) -->
	{#if open}
		<div
			transition:fade={{ duration: 300 }}
			class="fixed inset-0 bg-black/40 backdrop-blur-sm z-[10]"
			on:click={() => (open = false)}
			on:keydown={(e) => e.key === 'Escape' && (open = false)}
			role="button"
			tabindex="-1"
			aria-label="Close menu"
		></div>
	{/if}

	<div class="fixed inset-0 top-14 flex items-center justify-center pointer-events-none z-[15]">
		<nav
			id="site-menu"
			class="custom-nav w-full px-6 sm:max-w-sm transition-all duration-500 ease-in-out pointer-events-auto {open
				? 'translate-y-0 opacity-100'
				: 'translate-y-[-200%] opacity-0'}"
			aria-label="Main navigation"
		>
			<ul
				class="flex flex-col items-center gap-x-4 w-full mx-auto rounded-xl border justify-end border-slate-200 bg-white shadow-2xl overflow-hidden"
				role="menu"
				aria-label="Primary navigation"
			>
				{#each navItems as { name, href }}
					<li class="w-full">
						<a
							{href}
							class="p-4 sm:p-5 block text-center border-b border-slate-100 text-neutral-700 dark:text-neutral-300 hover:text-primary dark:hover:text-primary font-semibold menu-link transition-colors"
							aria-current={$page.url.pathname === href ? 'page' : undefined}
							role="menuitem"
							tabindex={open ? 0 : -1}
							data-sveltekit-preload-data="hover"
						>
							{name}
						</a>
					</li>
				{/each}
				<li class="flex items-center justify-center gap-4 w-full py-4 sm:py-6">
					<HeaderNavbarLanguage />
				</li>
			</ul>
		</nav>
	</div>

	<!-- 2. Header Bar Background -->
	<div class="absolute inset-x-0 top-0 h-14 bg-white border-b-2 border-divider z-[20]"></div>

	<!-- 3. Header Bar Content -->
	<div class="header-container relative z-[30] h-full flex items-center justify-between px-6">
		<div class="left-section flex items-center h-full">
			<a class="flex gap-2 z-50 shrink-0 select-none items-center" href={$LL.LINK('/')}>
				<div
					class="text-sm logo font-bold text-primary text-balance uppercase leading-none inline-flex items-center"
				>
					{$LL.branding.title()}
				</div>
			</a>
			<div class="h-6 w-px bg-slate-200 ml-6"></div>
		</div>
		<div class="right-section flex items-center h-full gap-4">
			<!-- Desktop Navigation -->
			<nav class="hidden lg:flex items-center gap-6" aria-label="Main navigation">
				{#each navItems as { name, href }}
					<a
						{href}
						class="text-sm font-semibold text-neutral-700 dark:text-neutral-300 hover:text-primary dark:hover:text-primary transition-colors"
						aria-current={$page.url.pathname === href ? 'page' : undefined}
					>
						{name}
					</a>
				{/each}
				<!-- Separator between nav and language -->
				<div class="h-6 w-px bg-slate-200"></div>
				<HeaderNavbarLanguage />
			</nav>

			<!-- Mobile Menu Toggle -->
			<div class="lg:hidden">
				<HeaderNavbar bind:open />
			</div>
		</div>
	</div>
</header>

<style>
	/* Simplified styles */
	.header-container {
		width: 100%;
	}
</style>
