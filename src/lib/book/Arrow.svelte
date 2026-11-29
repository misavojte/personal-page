<script lang="ts">
	/**
	 * The one arrow of the book. Drawn, not a font glyph, so every arrow on the site has the
	 * same stroke, length and ends whatever its size or neighbouring text.
	 *
	 * The grammar:
	 *   next  →  goes on, within the site
	 *   out   ↗  leaves the site (opens in a new tab)
	 *   back  ←  goes back (previous page)
	 *   down  ↓  read on, further down the same page
	 *
	 * It sits on the x-height of the text around it and scales with the font size.
	 * Whenever the link or button around it is hovered, it steps the way it points.
	 *
	 * Tunable from the parent with custom properties:
	 *   --arrow-color  (default: the red)
	 *   --arrow-gap    space between the text and the arrow (default 0.3em)
	 */
	export let dir: 'next' | 'out' | 'back' | 'down' = 'next';
</script>

<span class="book-arrow {dir}" aria-hidden="true"
	><svg viewBox="0 0 14 14" focusable="false"><path d="M1.5 7h11M8.5 3l4 4-4 4" /></svg></span
>

<style>
	.book-arrow {
		display: inline-block;
		vertical-align: middle;
		line-height: 0;
		color: var(--arrow-color, var(--red));
		margin-inline-start: var(--arrow-gap, 0.3em);
		transition: transform 180ms ease;
	}
	.book-arrow.back {
		margin-inline-start: 0;
		margin-inline-end: var(--arrow-gap, 0.3em);
	}
	svg {
		display: block;
		width: 0.62em;
		height: 0.62em;
		overflow: visible;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.4;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.out svg {
		transform: rotate(-45deg);
	}
	.back svg {
		transform: rotate(180deg);
	}
	.down svg {
		transform: rotate(90deg);
	}

	/* the step: whenever the link or button around it is hovered */
	:global(a:hover) .book-arrow.next,
	:global(button:hover:not(:disabled)) .book-arrow.next {
		transform: translateX(3px);
	}
	:global(a:hover) .book-arrow.out,
	:global(button:hover:not(:disabled)) .book-arrow.out {
		transform: translate(2px, -2px);
	}
	:global(a:hover) .book-arrow.back,
	:global(button:hover:not(:disabled)) .book-arrow.back {
		transform: translateX(-3px);
	}

	:global(a:hover) .book-arrow.down {
		transform: translateY(3px);
	}

	@media (prefers-reduced-motion: reduce) {
		.book-arrow {
			transition: none;
		}
	}
</style>
