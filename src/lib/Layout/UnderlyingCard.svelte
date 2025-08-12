<script lang="ts">
	/**
	 * Additional Tailwind classes to apply to the card
	 */
	export let additionalClasses: string = '';

	/**
	 * Card variant - either 'default' or 'light'
	 */
	export let variant: 'default' | 'light' = 'default';

	// Different styles based on the variant
	const styles = {
		default:
			'bg-[#12121a] sm:bg-gradient-to-r sm:from-[#101018] sm:via-[#151522] sm:to-[#101018] p-5 rounded-lg shadow-sm border border-primary-dark/10',
		light:
			'bg-white/60 dark:bg-background-90/30 p-5 rounded-lg border border-primary-dark/10 shadow-sm'
	};

	// Get the base style based on the variant
	const baseStyle = styles[variant];
</script>

<div class="{baseStyle} {additionalClasses}">
	<slot />
</div>
