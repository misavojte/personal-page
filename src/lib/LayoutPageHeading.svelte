<script>
	import { Heading } from 'flowbite-svelte';
	import LayoutBreadcrumb from './LayoutBreadcrumb.svelte';

	export let title = 'No title provided';

	export let items = [
		{ label: 'Home', href: '/' },
		{ label: 'Bibliography', href: '/bibliography' },
		{ label: 'Detail' }
	];
</script>

<div class="my-12 mb-24">
	<Heading
		tag="h1"
		class="my-6"
		color="text-neutral-700 dark:text-neutral-300"
		customSize="text-4xl font-bold  md:text-4xl lg:text-5xl text-neutral-700">{title}</Heading
	>
	<LayoutBreadcrumb {items} />
</div>
