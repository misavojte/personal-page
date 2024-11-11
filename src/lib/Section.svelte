<script lang="ts">
	import { Heading } from 'flowbite-svelte';

	export let title = 'No title provided';
	const id = title.toLowerCase().replace(/\s/g, '-');
</script>

<section class="mb-24" {id}>
	<Heading
		tag="h2"
		class="my-6"
		customSize="text-4xl font-bold"
		color="text-neutral-700 dark:text-neutral-200">{title}</Heading
	>
	<div>
		<slot>No slot content</slot>
	</div>
</section>
