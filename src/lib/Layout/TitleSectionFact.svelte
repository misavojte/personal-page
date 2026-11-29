<script lang="ts">
	// Title of a section inside a page (not a numbered chapter)
	export let margin: boolean = true;
	export let level: 2 | 3 = 2;
</script>

{#if level === 2}
	<h2 class="section-title" class:tight={!margin}><slot /></h2>
{:else}
	<h3 class="section-title" class:tight={!margin}><slot /></h3>
{/if}

<style>
	.tight {
		margin-bottom: 0;
	}
</style>
