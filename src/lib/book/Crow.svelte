<script lang="ts">
	import { onMount } from 'svelte';

	/**
	 * One of the six crows from CrowDefs.svelte (1 to 6, in chapter order). Decorative.
	 * With `animate` (only the crows at the chapters, never the contents row) it plays its short
	 * hand-timed animation when it comes into the window, and again on a click, tap or hover.
	 * Without JavaScript it stays the static drawing.
	 */
	export let n: 1 | 2 | 3 | 4 | 5 | 6;
	export let animate = false;

	let svg: SVGSVGElement;

	onMount(() => {
		if (!animate) return;
		let undo = () => {};
		let gone = false;
		import('./crowMotion.js').then(({ animateCrow }) => {
			if (!gone) undo = animateCrow(svg, n);
		});
		return () => {
			gone = true;
			undo();
		};
	});
</script>

<svg
	bind:this={svg}
	class="crow"
	class:moving={animate}
	viewBox="0 0 240 216"
	aria-hidden="true"
	focusable="false"
>
	<use href="#crow-{n}" />
</svg>

<style>
	.moving {
		cursor: pointer;
	}
</style>
