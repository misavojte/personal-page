<script lang="ts">
	/**
	 * Additional Tailwind classes to apply to the card
	 */
	export let additionalClasses: string = '';

	// Single default card style
	const baseStyle =
		'bg-[#12121a] sm:bg-gradient-to-r sm:from-[#101018] sm:via-[#151522] sm:to-[#101018] p-5 rounded-lg shadow-sm border border-primary-dark/10';
</script>

<div class="{baseStyle} {additionalClasses}">
	<slot />
</div>
