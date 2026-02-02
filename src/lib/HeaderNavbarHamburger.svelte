<!--
  ## Animated hamburger menu icon
-->
<script>
	/** Whether the icon is in an open state */
	export let open;
	/** Whether to show only 2 lines */
	export let duoLine = false;

	export let height = '0.75rem';
	export let width = '1.25rem';

	const EASING = `cubic-bezier(0.4, 0, 0.2, 1)`;
	$: lineTransition = open
		? `top 300ms 50ms ${EASING}, transform 300ms 350ms ${EASING}`
		: `top 300ms 350ms ${EASING}, transform 300ms 50ms ${EASING}`;

	/** ARIA for accessibility */
	export let ariaExpanded = false;
	export let ariaControls = '';
	export let ariaLabel = '';
	$: computedAriaLabel = ariaLabel || (open ? 'Close menu' : 'Open menu');
</script>

<button
	class="hamburger {$$props.class || ''} text-blue-600"
	class:open
	on:click
	on:keydown
	on:keypress
	on:keyup
	tabindex="0"
	style="height: {height}; width: {width}"
	type="button"
	aria-haspopup="menu"
	aria-label={computedAriaLabel}
	aria-expanded={ariaExpanded}
	aria-controls={ariaControls}
>
	<span
		class="line line--first"
		style="transition: {lineTransition}; {open ? 'transform: rotate(45deg)' : ''}"
	/>
	{#if !duoLine}
		<span
			class="line line--middle"
			style="transition: {lineTransition}; {open ? 'transform: rotate(45deg)' : ''}"
		/>
	{/if}
	<span
		class="line line--bottom"
		style="transition: {lineTransition}; {open ? 'transform: rotate(-45deg)' : ''}"
	/>
</button>

<style>
	.hamburger {
		position: relative;
		cursor: pointer;
	}

	.line {
		position: absolute;
		background: currentColor;
		width: 100%;
		height: var(--line-width, 2px);
		left: 0;
		border-radius: var(--line-width, 2px);
	}

	.line--first {
		top: 0;
	}
	.line--middle {
		top: 50%;
	}
	.line--bottom {
		top: 100%;
	}

	.open .line {
		top: 50% !important;
	}
</style>
