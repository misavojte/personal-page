<script lang="ts">
	import TitleSectionSub from './TitleSectionSub.svelte';

	export let title: string;
	export let paragraphs: string[] = [];
</script>

<section class="my-3">
	<TitleSectionSub>{title}</TitleSectionSub>
	{#each paragraphs as paragraph}
		<p class="text-md leading-relaxed dark:text-neutral-400 text-neutral-700">
			{paragraph}
		</p>
	{/each}
</section>
