<script lang="ts">
	import ArchiveRadioNav from './ArchiveRadioNav.svelte';
	import ArchivePagination from './ArchivePagination.svelte';

	export let currentPage: number;
	export let totalPages: number;
	export let showPagination: boolean = true;
	export let showNav: boolean = true;
</script>

<div
	class="w-full bg-transparent rounded-xl overflow-hidden flex flex-col gap-[1px] mb-6 shadow-sm"
>
	<!-- Top Navigation Pills -->
	{#if showNav}
		<div
			class="py-2.5 px-4 sm:py-3.5 sm:px-5 md:py-4 md:px-6 w-full flex justify-center items-center bg-divider"
		>
			<ArchiveRadioNav />
		</div>
	{/if}

	<!-- Inline Top Pagination -->
	{#if showPagination && totalPages > 1}
		<div
			class="py-2.5 px-4 sm:py-3.5 sm:px-5 md:py-4 md:px-6 w-full flex justify-center items-center bg-divider"
		>
			<ArchivePagination {currentPage} {totalPages} />
		</div>
	{/if}
</div>
