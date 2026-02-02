<script lang="ts">
	import Branding from './Branding.svelte';
	import HeaderNavbar from './HeaderNavbar.svelte';
	import LL from '../i18n/i18n-svelte';
	export let navItems: { name: string; href: string }[] = [
		{ name: 'Home', href: '/' },
		{ name: 'Bibliography', href: '/bibliography' }
	];
</script>

<header
	class="z-50 fixed top-0 h-14 flex items-center justify-center custom-grid border-b border-divider bg-white shadow-sm"
>
	<div class="left-section">
		<Branding />
		<div class="divider-container">
			<div class="divider bg-slate-200"></div>
		</div>
	</div>
	<div class="center-section text-neutral-400">
		<!-- <div class="announcement">{$LL.branding.subtitle()}</div> -->
	</div>
	<div class="right-section">
		<div class="divider-container">
			<div class="divider bg-slate-200"></div>
		</div>
		<HeaderNavbar {navItems} />
	</div>
</header>

<style>
	.custom-grid {
		display: grid;
		grid-template-columns: 1fr 48rem 1fr;
		width: 100%;
		padding-inline: 1.5rem;
	}

	.left-section {
		display: flex;
		align-items: center;
		height: 100%;
		margin-left: auto;
	}

	.divider-container {
		width: 1px;
		padding: 0.5rem 0;
		margin-left: 1.5rem;
		margin-right: 1.5rem;
		height: 100%;
		display: flex;
	}

	.left-section .divider-container {
		margin-right: 0;
	}

	.right-section .divider-container {
		margin-left: 0;
	}

	.divider {
		width: 1px;
		min-width: 1px;
		max-width: 1px;
		height: 100%;
	}

	.center-section {
		width: 100%;
		overflow: hidden;
		line-height: 1;
		height: 100%;
		display: flex;
		align-items: center;
		padding-inline: 1.5rem;
	}

	.right-section {
		height: 100%;
		display: flex;
		align-items: center;
		margin-right: auto;
		flex-grow: 0;
	}

	@media (max-width: 1080px) {
		.custom-grid {
			display: flex;
			justify-content: space-between;
			align-items: center;
		}
		.right-section {
			margin-right: 0;
		}
		.left-section {
			margin-left: 0;
		}
		.center-section {
			padding-inline: 1rem;
		}
		/** make margins around dividers half the size */
		.divider-container {
			margin-left: 1rem;
			margin-right: 1rem;
		}
	}

	@media (max-width: 719px) {
		.custom-grid {
			display: flex;
			justify-content: space-between;
			align-items: center;
		}
		.right-section .divider-container {
			display: none;
		}
		.center-section {
			display: none;
		}
	}
</style>
