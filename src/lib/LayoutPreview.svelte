<script lang="ts">
	import { Badge, Heading } from 'flowbite-svelte';

	export let tags: string[] = [];
</script>

<li class="w-full border-b border-gray-200 py-6 last:border-b-0 dark:border-gray-700">
	<article class="gap-x-6 gap-3">
		<header class="flex justify-between mb-4 flex-col gap-2">
			<Heading tag="h3" class="font-semibold text-inherit leading-snug text-xl">
				<slot name="title">Undefined</slot>
			</Heading>
			{#if tags.length > 0}
				<div
					class="text-xs text-gray-500 dark:text-gray-500 leading-none select-none tracking-wide flex gap-2 items-center flex-wrap"
				>
					{#each tags as tag}
						<Badge
							class="text-xs bg-gray-50 dark:bg-neutral-800 font-semibold px-2.5 py-1 border border-gray-100 rounded dark:border-neutral-900"
						>
							{tag}
						</Badge>
					{/each}
				</div>
			{/if}
		</header>
		<footer class="font-normal text-gray-500 dark:text-gray-400 leading-tight">
			<slot name="content"></slot>
		</footer>
	</article>
</li>
