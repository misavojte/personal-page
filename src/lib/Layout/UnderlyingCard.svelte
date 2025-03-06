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
			'bg-gradient-to-br from-white/70 to-white/90 dark:from-background-90/50 dark:to-background/70 p-5 rounded-lg shadow-sm backdrop-blur-sm border border-primary-dark/5',
		light:
			'bg-white/60 dark:bg-background-90/30 backdrop-blur-sm p-5 rounded-lg border border-primary-dark/10 shadow-sm'
	};

	// Get the base style based on the variant
	const baseStyle = styles[variant];
</script>

<div class="{baseStyle} {additionalClasses}">
	<slot />
</div>
