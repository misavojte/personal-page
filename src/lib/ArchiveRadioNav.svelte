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

<div class="w-full flex flex-wrap gap-2 sm:gap-3 justify-center md:justify-start" role="radiogroup">
	{#each options as option (option.value)}
		<label
			class="relative px-4 py-2 text-sm font-medium rounded-full cursor-pointer transition-all flex-grow sm:flex-grow-0 text-center border
        {activeOption === option.value
				? 'bg-white dark:bg-neutral-900 border-neutral-300 dark:border-neutral-600 text-neutral-900 dark:text-white shadow-sm ring-1 ring-neutral-200 dark:ring-neutral-600'
				: 'bg-transparent border-transparent text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200 hover:bg-neutral-200/50 dark:hover:bg-neutral-700/50'}"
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
