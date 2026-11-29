<script lang="ts">
	import SoftwareDetail from '$lib/SoftwareDetail.svelte';
	import type { SoftwareItem } from '$lib/data/software';

	export let data: {
		item: SoftwareItem;
		metadata: {
			title: string;
			description: string;
		};
	};
</script>

<SoftwareDetail item={data.item} />
