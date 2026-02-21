<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { createEventDispatcher } from 'svelte';

	export let currentPage: number;
	export let totalPages: number;

	const dispatch = createEventDispatcher();

	function goToPage(page: number) {
		if (page >= 1 && page <= totalPages && page !== currentPage) {
			dispatch('pageChange', page);
			// Scroll to top of the list if needed, but doing that in parent or just here is fine.
			window.scrollTo({ top: 0, behavior: 'smooth' });
		}
	}
</script>

<div class="flex items-center justify-between w-full mt-8 mb-8">
	<button
		class="px-4 py-2 text-sm font-medium rounded-full transition-colors flex items-center
      {currentPage === 1
			? 'text-neutral-400 dark:text-neutral-500 cursor-not-allowed opacity-50'
			: 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'}"
		disabled={currentPage === 1}
		on:click={() => goToPage(currentPage - 1)}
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
		<span>Previous</span>
	</button>

	<div class="text-sm font-medium text-neutral-600 dark:text-neutral-400">
		{$LL.pagination.title(currentPage, totalPages)}
	</div>

	<button
		class="px-4 py-2 text-sm font-medium rounded-full transition-colors flex items-center
      {currentPage === totalPages
			? 'text-neutral-400 dark:text-neutral-500 cursor-not-allowed opacity-50'
			: 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'}"
		disabled={currentPage === totalPages}
		on:click={() => goToPage(currentPage + 1)}
	>
		<span>Next</span>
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
	</button>
</div>
