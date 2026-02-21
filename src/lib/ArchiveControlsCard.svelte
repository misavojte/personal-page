<script lang="ts">
	import ArchiveRadioNav from './ArchiveRadioNav.svelte';
	import ArchivePagination from './ArchivePagination.svelte';

	export let currentPage: number;
	export let totalPages: number;
	export let showPagination: boolean = true;
	export let showNav: boolean = true;
</script>

<div class="w-full bg-transparent rounded-xl overflow-hidden flex flex-col gap-[2px] sm:gap-1 mb-6">
	<!-- Top Navigation Pills -->
	{#if showNav}
		<div
			class="bg-neutral-200 dark:bg-neutral-800 p-4 sm:p-5 md:p-6 w-full flex justify-center items-center relative"
		>
			<ArchiveRadioNav />
		</div>
	{/if}

	<!-- Inline Top Pagination -->
	{#if showPagination && totalPages > 1}
		<div
			class="bg-neutral-200 dark:bg-neutral-800 p-4 sm:p-5 md:p-6 w-full flex justify-center items-center"
		>
			<ArchivePagination {currentPage} {totalPages} />
		</div>
	{/if}
</div>
