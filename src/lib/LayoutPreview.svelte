<script lang="ts">
	import { Badge, Heading } from 'flowbite-svelte';
	import TitleSectionSub from './Layout/TitleSectionSub.svelte';

	export let tags: string[] = [];
</script>

<li class="w-full border-b border-primary-dark/30 py-8 last:border-b-0">
	<article class="flex flex-col gap-2">
		<header class="flex justify-between flex-col gap-3">
			<TitleSectionSub>
				<slot name="title">Undefined</slot>
			</TitleSectionSub>
			{#if tags.length > 0}
				<div class="flex gap-2 items-center flex-wrap">
					{#each tags as tag}
						<span
							class="text-xs bg-neutral-100 px-3 py-1.5 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300 rounded-full"
						>
							{tag}
						</span>
					{/each}
				</div>
			{/if}
		</header>
		<div class="font-normal text-neutral-600 dark:text-neutral-300">
			<slot name="content"></slot>
		</div>
	</article>
</li>
