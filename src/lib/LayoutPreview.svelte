<script lang="ts">
	import { Badge, Heading } from 'flowbite-svelte';
	import TitleSectionSub from './Layout/TitleSectionSub.svelte';

	export let tags: string[] = [];
</script>

<li class="w-full border-b border-primary-dark py-6 last:border-b-0">
	<article class="gap-x-6 gap-3">
		<header class="flex justify-between mb-2 flex-col gap-2 select-none">
			<TitleSectionSub>
				<slot name="title">Undefined</slot>
			</TitleSectionSub>
			{#if tags.length > 0}
				<div class="select-none flex gap-1 items-center flex-wrap">
					{#each tags as tag}
						<span
							class="text-xs bg-neutral-200 px-2.5 py-1 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
						>
							{tag}
						</span>
					{/each}
				</div>
			{/if}
		</header>
		<footer class="font-normal mt-4 text-md leading-snug text-neutral-600 dark:text-neutral-300">
			<slot name="content"></slot>
		</footer>
	</article>
</li>
