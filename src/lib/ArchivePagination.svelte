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

<div class="flex items-center justify-between w-full">
	<!-- Previous Button -->
	{#if currentPage > 1}
		<a
			href={getPageUrl(currentPage - 1)}
			class="inline-flex items-center px-4 py-2 text-sm font-medium text-neutral-700 bg-neutral-100 rounded-lg hover:bg-neutral-300 hover:text-neutral-900 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700 dark:hover:text-white transition-colors shadow-sm"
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
			class="inline-flex items-center px-4 py-2 text-sm font-medium text-neutral-400 bg-neutral-100/50 rounded-lg dark:text-neutral-500 dark:bg-neutral-800/30 cursor-not-allowed border border-transparent"
		>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 20 20"
				fill="currentColor"
				class="w-5 h-5 mr-1 opacity-50"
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

	<!-- Mobile Label (Visible only on very small screens) -->
	<div class="sm:hidden text-sm font-medium text-neutral-600 dark:text-neutral-400">
		<span class="text-neutral-900 dark:text-white font-bold">{currentPage}</span> / {totalPages}
	</div>

	<!-- Page Numbers -->
	<div class="hidden sm:flex items-center space-x-1 sm:space-x-2 flex-grow justify-center">
		{#each visiblePages as p}
			{#if p === '...'}
				<span class="px-2 py-2 text-neutral-500 dark:text-neutral-400 font-medium">...</span>
			{:else}
				<a
					href={getPageUrl(p)}
					class="min-w-[40px] h-10 px-3 inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors
							{p === currentPage
						? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 shadow-sm ring-1 ring-neutral-900/5 dark:ring-neutral-100/5'
						: 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-300/50 dark:hover:bg-neutral-700/50 hover:text-neutral-900 dark:hover:text-white'}"
					aria-current={p === currentPage ? 'page' : undefined}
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
			class="inline-flex items-center px-4 py-2 text-sm font-medium text-neutral-700 bg-neutral-100 rounded-lg hover:bg-neutral-300 hover:text-neutral-900 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700 dark:hover:text-white transition-colors shadow-sm"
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
			class="inline-flex items-center px-4 py-2 text-sm font-medium text-neutral-400 bg-neutral-100/50 rounded-lg dark:text-neutral-500 dark:bg-neutral-800/30 cursor-not-allowed"
		>
			<span class="hidden sm:inline">Next</span>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				viewBox="0 0 20 20"
				fill="currentColor"
				class="w-5 h-5 ml-1 opacity-50"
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
