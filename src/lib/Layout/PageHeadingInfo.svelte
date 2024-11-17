<script>
	import LayoutPageHeading from '$lib/LayoutPageHeading.svelte';

	import Container from './Container.svelte';

	export let title = 'No title provided';

	export let items = [
		{ label: 'Home', href: '/' },
		{ label: 'Bibliography', href: '/bibliography' },
		{ label: 'Detail' }
	];
</script>

<LayoutPageHeading {title} {items} />
<Container>
	<div class="text-lg dark:text-neutral-300 text-neutral-600">
		<slot />
	</div>
</Container>
