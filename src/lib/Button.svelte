<script>
	export let isIcon = false;
</script>

<button
	on:click
	class="{isIcon ? 'aspect-square' : ''}
    bg-orange-400 inline-flex items-center text-white font-bold py-2 px-4 rounded-md shadow-lg hover:bg-orange-500 hover:shadow-xl transition duration-300"
>
	<slot>No slot content</slot>
</button>
