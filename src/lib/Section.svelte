<script lang="ts">
	import HeadingTwo from './HeadingTwo.svelte';

	export let title = 'No title provided';
	const id = title.toLowerCase().replace(/\s/g, '-');
</script>

<section class="my-40 flex flex-col gap-12" {id}>
	<HeadingTwo>{title}</HeadingTwo>
	<slot>No slot content</slot>
</section>
