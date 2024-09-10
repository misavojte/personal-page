<script lang="ts">
	import HeadingTwo from './HeadingTwo.svelte';

	export let title = 'No title provided';
</script>

<section class="my-40 flex flex-col gap-12">
	<HeadingTwo>{title}</HeadingTwo>
	<slot>No slot content</slot>
</section>
