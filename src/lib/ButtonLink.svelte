<script lang="ts">
	export let href: string;
</script>

<a
	{href}
	class=" bg-orange-400 inline-flex items-center text-white h-12 w-fit font-bold py-2 px-4 mx-auto rounded-md shadow-lg hover:bg-orange-500 hover:shadow-xl dark:text-black"
>
	<slot />
</a>
