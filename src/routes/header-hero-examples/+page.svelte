<script lang="ts">
	import HeaderHero from '$lib/HeaderHero.svelte';
	import { onMount } from 'svelte';

	let currentLayout: 'hero' | 'page' | 'page-with-image' = 'hero';

	// Example breadcrumb items for the page layouts
	const breadcrumbItems = [
		{ label: 'Home', href: '/' },
		{ label: 'Examples', href: '/examples' },
		{ label: 'HeaderHero' }
	];

	function changeLayout(layout: 'hero' | 'page' | 'page-with-image'): void {
		currentLayout = layout;
	}
</script>

<div class="container mx-auto px-4 py-8">
	<h1 class="text-2xl font-bold mb-6">HeaderHero Component Examples</h1>

	<div class="flex gap-4 mb-10">
		<button
			class="px-4 py-2 rounded {currentLayout === 'hero' ? 'bg-primary text-white' : 'bg-gray-200'}"
			on:click={() => changeLayout('hero')}
		>
			Hero Layout
		</button>
		<button
			class="px-4 py-2 rounded {currentLayout === 'page' ? 'bg-primary text-white' : 'bg-gray-200'}"
			on:click={() => changeLayout('page')}
		>
			Page Layout
		</button>
		<button
			class="px-4 py-2 rounded {currentLayout === 'page-with-image'
				? 'bg-primary text-white'
				: 'bg-gray-200'}"
			on:click={() => changeLayout('page-with-image')}
		>
			Page with Image
		</button>
	</div>

	<!-- Example implementations -->
	<div class="border rounded shadow-sm">
		{#if currentLayout === 'hero'}
			<HeaderHero layout="hero" />
		{:else if currentLayout === 'page'}
			<HeaderHero layout="page" pageTitle="Example Page Title" {breadcrumbItems} />
		{:else if currentLayout === 'page-with-image'}
			<HeaderHero
				layout="page-with-image"
				pageTitle="Example Page with Image"
				{breadcrumbItems}
				imageSrc="https://via.placeholder.com/300x225"
				imageAlt="Example 4:3 image"
			/>
		{/if}
	</div>

	<div class="mt-10">
		<h2 class="text-xl font-bold mb-4">How to Use</h2>
		<pre class="bg-gray-100 p-4 rounded overflow-x-auto">
{`// Basic hero layout (original)
<HeaderHero layout="hero" />

// Page layout with vertical breadcrumbs
<HeaderHero 
    layout="page"
    pageTitle="Your Page Title"
    breadcrumbItems={[
        { label: 'Home', href: '/' },
        { label: 'Category', href: '/category' },
        { label: 'Page Title' }
    ]}
/>

// Page layout with vertical breadcrumbs and image
<HeaderHero 
    layout="page-with-image"
    pageTitle="Your Page Title with Image"
    breadcrumbItems={[
        { label: 'Home', href: '/' },
        { label: 'Category', href: '/category' },
        { label: 'Page Title' }
    ]}
    imageSrc="/path/to/your/image.jpg"
    imageAlt="Description of your image"
/>`}
        </pre>
	</div>
</div>
