<script lang="ts">
	import { generateBreadcrumbJsonLd, wrapInJsonLd } from '../service/jsonSchemaService';
	export let items: { label: string; href?: string }[] = [
		{ label: 'Home', href: '/' },
		{ label: 'Bibliography', href: '/bibliography' }
	];

	const domain = 'https://vojtechovska.com';

	$: jsonScheme = wrapInJsonLd(generateBreadcrumbJsonLd(items, domain));
</script>

<svelte:head>
	{@html jsonScheme}
</svelte:head>

<ol class="flex text-neutral-600 flex-wrap gap-x-2 text-lg my-2">
	{#each items as { label, href }, index (index)}
		{#if href}
			<li class="inline-flex items-center underline font-medium text-primary h-7">
				{#if index === 0}
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="23"
						height="23"
						fill="currentColor"
						class="mr-2 -mt-0.5"
						viewBox="0 0 16 16"
					>
						<path
							d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM13 7.207V13.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7.207l5-5z"
						/>
					</svg>
				{:else}
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="23"
						height="18"
						fill="currentColor"
						class="mr-2 -mt-0.5"
						viewBox="0 0 16 16"
					>
						<path
							fill-rule="evenodd"
							d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"
						/>
					</svg>
				{/if}
				<a {href} class="hover:opacity-75 inline-flex">
					<span class="inline-flex items-center leading-tight">
						{label}
					</span>
				</a>
			</li>
		{:else}
			<li class="inline-flex items-center font-medium text-primary h-7">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="23"
					height="18"
					fill="currentColor"
					class="mr-2 -mt-0.5"
					viewBox="0 0 16 16"
				>
					<path
						fill-rule="evenodd"
						d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"
					/>
				</svg>
				<span class="inline-flex items-center leading-tight">
					{label}
				</span>
			</li>
		{/if}
	{/each}
</ol>
