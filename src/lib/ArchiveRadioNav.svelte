<script lang="ts">
	import LL from '../i18n/i18n-svelte';
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';

	$: options = [
		{ value: $LL.LINK('/bibliography/'), label: $LL.bibliography.title() },
		{ value: $LL.LINK('/conferences/'), label: $LL.events.title() },
		{ value: $LL.LINK('/conferences/outputs/'), label: $LL.events.output.title() },
		{ value: $LL.LINK('/research-grants/'), label: $LL.researchProjects.title() }
	];

	// Find active option based on pathname. Sort by length descending to match /conferences/outputs/ before /conferences/
	$: activeOption =
		[...options]
			.sort((a, b) => b.value.length - a.value.length)
			.find((opt) => $page.url.pathname.includes(opt.value))?.value || options[0].value;

	function handleChange(event: Event) {
		const target = event.target as HTMLInputElement;
		if (target.value !== $page.url.pathname) {
			goto(target.value);
		}
	}
</script>

<div class="mb-8 w-full flex justify-center">
	<div
		class="inline-flex flex-wrap p-1 bg-neutral-100 dark:bg-neutral-800 rounded-2xl md:rounded-full border border-neutral-200 dark:border-neutral-700 max-w-full"
		role="radiogroup"
	>
		{#each options as option (option.value)}
			<label
				class="relative px-4 py-2 text-sm font-medium rounded-full cursor-pointer transition-all flex-grow md:flex-grow-0 text-center
        {activeOption === option.value
					? 'text-neutral-900 shadow-sm bg-white dark:bg-neutral-900 dark:text-white ring-1 ring-neutral-200/50 dark:ring-neutral-700'
					: 'text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 dark:hover:text-neutral-200 hover:bg-neutral-200/50 dark:hover:bg-neutral-700/50'}"
			>
				<input
					type="radio"
					name="archive-nav"
					value={option.value}
					checked={activeOption === option.value}
					on:change={handleChange}
					class="sr-only"
				/>
				<span class="relative z-10">{option.label}</span>
			</label>
		{/each}
	</div>
</div>
