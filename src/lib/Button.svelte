<script lang="ts">
	export let isIcon = false;
	export let name: string;
</script>

<button
	{name}
	aria-label={name}
	on:click
	class="{isIcon ? 'aspect-square' : 'h-12 w-fit'}
    bg-primary inline-flex items-center text-white h-12 w-fit font-bold py-2 px-4 rounded-md hover:bg-opacity-85"
>
	<slot>No slot content</slot>
</button>
