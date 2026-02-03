<script lang="ts">
	/**
	 * Additional classes for the container
	 */
	export let additionalClasses: string = '';

	/**
	 * Number of columns on desktop (medium screens up)
	 */
	export let cols: number = 2;

	$: gridColsClass = cols === 1 ? 'md:grid-cols-1' : 'md:grid-cols-2';
</script>

<div
	class="bg-transparent rounded-xl overflow-hidden grid grid-cols-1 {gridColsClass} gap-[2px] sm:gap-1 {additionalClasses}"
>
	<slot />
</div>
