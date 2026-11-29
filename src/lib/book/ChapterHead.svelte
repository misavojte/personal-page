<script lang="ts">
	import Crow from './Crow.svelte';

	/**
	 * Head of a chapter.
	 * On the home page each chapter opens with its crow (`crow`, 1 to 6) above the title.
	 * Elsewhere it is just the title; with `num` it gets a dotted line and a ring holding the number.
	 */
	export let num = '';
	export let level: 1 | 2 = 2;
	export let crow: 1 | 2 | 3 | 4 | 5 | 6 | undefined = undefined;
</script>

<div class="chapter-head" class:with-crow={crow} class:plain={!crow && !num}>
	{#if crow}
		<Crow n={crow} animate />
	{:else if num}
		<span class="stop-ring" aria-hidden="true">{num}</span>
	{/if}
	{#if level === 1}
		<h1><slot /></h1>
	{:else}
		<h2><slot /></h2>
	{/if}
</div>
