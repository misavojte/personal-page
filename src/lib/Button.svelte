<script>
	export let isIcon = false;
</script>

<button
	on:click
	class="{isIcon ? 'aspect-square' : 'h-12 w-fit'}
    bg-orange-400 inline-flex items-center text-white h-12 w-fit font-bold py-2 px-4 mx-auto rounded-md shadow-lg hover:bg-orange-500 hover:shadow-xl transition duration-300"
>
	<slot>No slot content</slot>
</button>
