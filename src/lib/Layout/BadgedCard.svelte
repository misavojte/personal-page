<script lang="ts">
	import UnderlyingCard from './UnderlyingCard.svelte';

	/**
	 * Primary badge text/content to display in the top-right corner
	 */
	export let badge: string = '';

	/**
	 * Secondary badge text/content to display in the top-left corner (optional)
	 */
	export let secondaryBadge: string = '';

	/**
	 * Primary badge classes to apply to the badge element
	 */
	export let badgeClasses: string =
		'bg-primary-dark/10 dark:bg-primary-dark/20 px-3 py-1 text-xs font-medium text-primary-dark rounded-bl-lg';

	/**
	 * Secondary badge classes to apply to the secondary badge element
	 */
	export let secondaryBadgeClasses: string =
		'bg-primary/20 dark:bg-primary/30 px-3 py-1 text-xs font-medium text-primary-dark rounded-br-lg';

	/**
	 * Enable pulse animation on the secondary badge
	 */
	export let pulseBadge: boolean = false;

	/**
	 * Should the card be interactive (hover effects, etc.)
	 */
	export let interactive: boolean = true;

	/**
	 * Additional classes to apply to the underlying card
	 */
	export let additionalClasses: string = '';

	/**
	 * Card variant - either 'default' or 'light'
	 */
	export let variant: 'default' | 'light' = 'light';

	/**
	 * Add horizontal slide effect on hover
	 */
	export let slideOnHover: boolean = false;

	/**
	 * Add left border gradient effect (for research projects and events)
	 */
	export let borderGradient: boolean = false;

	// Compute the full class list based on interactivity and other options
	$: fullClasses = `${additionalClasses} relative overflow-hidden 
		${interactive ? 'hover:shadow-md transition-all duration-300 cursor-pointer' : ''} 
		${slideOnHover && interactive ? 'hover:translate-x-[5px]' : ''}
		${borderGradient ? 'with-border-gradient' : ''}`;

	// Add pulse animation class if enabled
	$: secondaryBadgeFullClasses = `${secondaryBadgeClasses} ${pulseBadge ? 'pulse-animation' : ''}`;
</script>

<UnderlyingCard {variant} additionalClasses={fullClasses}>
	<!-- Primary badge in top-right corner if provided -->
	{#if badge}
		<div class={`absolute top-0 right-0 ${badgeClasses}`}>
			{badge}
		</div>
	{/if}

	<!-- Secondary badge in top-left corner if provided -->
	{#if secondaryBadge}
		<div class={`absolute top-0 left-0 ${secondaryBadgeFullClasses}`}>
			{secondaryBadge}
		</div>
	{/if}

	<!-- Content -->
	<div class="relative pt-2">
		<slot />
	</div>
</UnderlyingCard>

<style>
	/* Enhanced gradient effect for cards with border gradient */
	:global(.with-border-gradient:hover) {
		background: linear-gradient(
			to right,
			rgba(var(--color-primary-rgb, 168, 127, 60), 0.05),
			rgba(var(--color-primary-rgb, 168, 127, 60), 0.02) 30%,
			transparent 70%
		);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
	}

	/* Pulse animation for badges */
	@keyframes subtle-pulse {
		0% {
			opacity: 0.7;
		}
		50% {
			opacity: 1;
		}
		100% {
			opacity: 0.7;
		}
	}

	:global(.pulse-animation) {
		animation: subtle-pulse 3s infinite ease-in-out;
	}
</style>
