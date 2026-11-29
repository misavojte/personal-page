<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';

	export let data: { redirectTo: string };

	onMount(() => goto(data.redirectTo, { replaceState: true }));
</script>

<svelte:head>
	<meta http-equiv="refresh" content="0; url={data.redirectTo}" />
	<meta name="robots" content="noindex" />
</svelte:head>
