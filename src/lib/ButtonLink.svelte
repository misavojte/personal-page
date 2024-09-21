<script lang="ts">
	export let href: string;
	export let size: 'sm' | 'lg' = 'lg';
</script>

{#if size === 'lg'}
	<a
		{href}
		class=" bg-orange-400 inline-flex items-center text-white h-12 w-fit font-bold py-2 px-4 rounded-md hover:bg-orange-500 dark:text-black"
	>
		<slot />
	</a>
{:else}
	<a
		{href}
		class="select-none text-sm inline-block px-2.5 py-2 text-white rounded bg-orange-400 border-orange-400 dark:text-neutral-800 font-semibold hover:bg-orange-500"
	>
		<slot />
	</a>
{/if}
