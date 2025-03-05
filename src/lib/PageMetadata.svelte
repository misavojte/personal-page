<script lang="ts">
	import { setContext, onDestroy } from 'svelte';
	import { setPageMetadata } from './stores/pageMetadata';
	import type { PageMetadata } from './types';

	/**
	 * The title of the page (required)
	 */
	export let title: string;

	/**
	 * Optional alternate name for breadcrumbs
	 */
	export let breadcrumbName: string = title;

	/**
	 * Optional meta description
	 */
	export let description: string = '';

	/**
	 * Optional canonical URL
	 */
	export let canonical: string = '';

	// Create metadata object reactively based on props
	$: metadata = {
		title,
		breadcrumbName,
		description,
		canonical
	} as PageMetadata;

	// Automatically update the metadata store when props change
	$: {
		setPageMetadata(metadata);
		setContext('pageMetadata', metadata);
	}

	// Clean up when component is destroyed
	onDestroy(() => {
		setPageMetadata({
			title: '',
			breadcrumbName: ''
		});
	});
</script>
