<script lang="ts">
	import Branding from './Branding.svelte';
	import HeaderNavbarLanguage from './HeaderNavbarLanguage.svelte';
	import HeaderSwitchDark from './HeaderSwitchDark.svelte';
	import LL from '../i18n/i18n-svelte';

	export let navItems: { name: string; href: string }[] = [
		{ name: 'Home', href: '/' },
		{ name: 'Bibliography', href: '/bibliography' }
	];
</script>

<header class="border-b border-gray-200 dark:border-gray-800 shadow-sm">
	<div class="flex p-6 lg:px-12 justify-between items-center gap-4 w-full mx-auto relative">
		<Branding />
		<div class="flex gap-4 items-center justify-end">
			{#each navItems as { name, href }}
				<a
					href={$LL.LINK(href)}
					class="block font-semibold rounded-lg px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-orange-400 hover:bg-opacity-15 dark:hover:text-gray-200"
					role="menuitem"
				>
					<div class="inline-flex items-center">{name}</div>
				</a>
			{/each}
			<HeaderSwitchDark />
			<HeaderNavbarLanguage />
		</div>
	</div>
</header>
