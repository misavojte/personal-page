<script lang="ts">
	import ArchiveRadioNav from './ArchiveRadioNav.svelte';
	import ArchivePagination from './ArchivePagination.svelte';

	export let currentPage: number;
	export let totalPages: number;
	export let showPagination: boolean = true;
	export let showNav: boolean = true;
</script>

<div
	class="w-full bg-slate-100 dark:bg-slate-800/60 shadow-sm rounded-xl p-4 sm:p-5 md:p-6 mb-6 border border-white dark:border-slate-700"
>
	<!-- Top Navigation Pills -->
	{#if showNav}
		<div
			class={showPagination && totalPages > 1
				? 'mb-6 border-b border-white dark:border-slate-700 pb-6'
				: ''}
		>
			<ArchiveRadioNav />
		</div>
	{/if}

	<!-- Inline Top Pagination -->
	{#if showPagination && totalPages > 1}
		<div class="w-full">
			<ArchivePagination {currentPage} {totalPages} />
		</div>
	{/if}
</div>
