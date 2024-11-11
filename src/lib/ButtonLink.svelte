<script lang="ts">
	export let href: string;
	export let size: 'sm' | 'lg' = 'lg';
</script>

{#if size === 'lg'}
	<a
		{href}
		class=" bg-primary inline-flex items-center text-white h-12 w-fit font-semibold py-2 px-4 hover:bg-opacity-85"
	>
		<slot />
	</a>
{:else}
	<a
		{href}
		class="select-none text-sm inline-block px-2.5 py-2 text-white bg-primary border-primary dark:text-neutral-800 font-semibold hover:bg-opacity-85"
	>
		<slot />
	</a>
{/if}
