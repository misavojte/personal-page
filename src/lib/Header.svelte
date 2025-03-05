<script lang="ts">
	import Branding from './Branding.svelte';
	import HeaderNavbar from './HeaderNavbar.svelte';
	export let navItems: { name: string; href: string }[] = [
		{ name: 'Home', href: '/' },
		{ name: 'Bibliography', href: '/bibliography' }
	];
</script>

<header class="relative flex items-center justify-center custom-grid border-b border-primary-dark">
	<div class="flex items-center h-full ml-auto">
		<Branding />
		<div class="w-[1px] self-stretch py-2 ml-6">
			<div class="w-[1px] h-full bg-primary-dark box-border"></div>
		</div>
	</div>
	<div class="w-full px-6">
		<div class="relative">
			<div class="flex py-4 justify-between items-center gap-4 w-full mx-auto">
				<div class="text-white text-sm">Meet me at ETRA 2025</div>
			</div>
		</div>
	</div>
	<div class="w-full h-full flex items-center mr-auto">
		<div class="w-[1px] self-stretch py-2 mr-6">
			<div class="w-[1px] h-full bg-primary-dark box-border"></div>
		</div>
		<HeaderNavbar {navItems} />
	</div>
</header>

<style>
	.custom-grid {
		display: grid;
		grid-template-columns: 1fr 48rem 1fr;
		width: 100%;
	}
</style>
