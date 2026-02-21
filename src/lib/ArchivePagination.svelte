<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { page } from '$app/stores';

	export let currentPage: number;
	export let totalPages: number;

	// Helper to generate the URL with correct page parameter
	function getPageUrl(pageNum: number | string) {
		const url = new URL($page.url);
		url.searchParams.set('page', pageNum.toString());
		return url.toString();
	}

	// Calculate which pages to show in the pagination (e.g., 1, 2, 3, ..., 10)
	$: visiblePages = calculateVisiblePages(currentPage, totalPages);

	function calculateVisiblePages(current: number, total: number) {
		if (total <= 5) {
			return Array.from({ length: total }, (_, i) => i + 1);
		}

		if (current <= 3) {
			return [1, 2, 3, 4, '...', total];
		}

		if (current >= total - 2) {
			return [1, '...', total - 3, total - 2, total - 1, total];
		}

		return [1, '...', current - 1, current, current + 1, '...', total];
	}
</script>

<div class="flex items-center justify-between w-full mt-8 mb-8">
	<!-- Previous Button -->
	{#if currentPage > 1}
		<a
			href={getPageUrl(currentPage - 1)}
			class="px-4 py-2 text-sm font-medium rounded-full transition-colors flex items-center text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
			aria-label="Previous Page"
		>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 20 20"
				fill="currentColor"
				class="w-5 h-5 mr-1"
			>
				<path
					fill-rule="evenodd"
					d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z"
					clip-rule="evenodd"
				/>
			</svg>
			<span class="hidden sm:inline">Previous</span>
		</a>
	{:else}
		<span
			class="px-4 py-2 text-sm font-medium rounded-full flex items-center text-neutral-400 dark:text-neutral-500 cursor-not-allowed opacity-50"
		>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 20 20"
				fill="currentColor"
				class="w-5 h-5 mr-1"
			>
				<path
					fill-rule="evenodd"
					d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z"
					clip-rule="evenodd"
				/>
			</svg>
			<span class="hidden sm:inline">Previous</span>
		</span>
	{/if}

	<!-- Page Numbers List -->
	<div class="flex items-center gap-1 sm:gap-2">
		{#each visiblePages as p}
			{#if p === '...'}
				<span class="px-2 py-1 text-neutral-500">...</span>
			{:else}
				<a
					href={getPageUrl(p)}
					class="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-sm font-medium rounded-full transition-colors {currentPage ===
					p
						? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
						: 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'}"
					aria-current={currentPage === p ? 'page' : undefined}
				>
					{p}
				</a>
			{/if}
		{/each}
	</div>

	<!-- Next Button -->
	{#if currentPage < totalPages}
		<a
			href={getPageUrl(currentPage + 1)}
			class="px-4 py-2 text-sm font-medium rounded-full transition-colors flex items-center text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
			aria-label="Next Page"
		>
			<span class="hidden sm:inline">Next</span>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 20 20"
				fill="currentColor"
				class="w-5 h-5 ml-1"
			>
				<path
					fill-rule="evenodd"
					d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
					clip-rule="evenodd"
				/>
			</svg>
		</a>
	{:else}
		<span
			class="px-4 py-2 text-sm font-medium rounded-full flex items-center text-neutral-400 dark:text-neutral-500 cursor-not-allowed opacity-50"
		>
			<span class="hidden sm:inline">Next</span>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 20 20"
				fill="currentColor"
				class="w-5 h-5 ml-1"
			>
				<path
					fill-rule="evenodd"
					d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
					clip-rule="evenodd"
				/>
			</svg>
		</span>
	{/if}
</div>
