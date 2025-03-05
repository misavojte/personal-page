<script>
	import Title from './Layout/Title.svelte';
	import Container from './Layout/Container.svelte';
	import Breadcrumb from './Layout/Breadcrumb.svelte';

	export let title = 'No title provided';

	export let items = [
		{ label: 'Home', href: '/' },
		{ label: 'Bibliography', href: '/bibliography' },
		{ label: 'Detail' }
	];
</script>

<Container>
	<div class="mt-20 mb-6 pb-2 border-b border-primary-dark">
		<Title>{title}</Title>
		<Breadcrumb {items} />
	</div>
</Container>
