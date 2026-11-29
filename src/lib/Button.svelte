<script lang="ts">
	// A quiet button: an ink outline that fills on hover. `secondary` is a plain underlined link.
	// `rubric` is the red one: a book-cloth label with bitten (concave) corners and a fine inner frame.
	// Buttons never carry the book's arrow (book/Arrow); the arrow belongs to text links only.
	export let href: string | undefined = undefined;
	export let target: string | undefined = undefined;
	export let size: 'sm' | 'lg' = 'lg';
	export let isIcon = false;
	export let name: string | undefined = undefined;
	export let additionalClasses: string | undefined = undefined;
	export let variant: 'primary' | 'secondary' | 'rubric' = 'primary';
	$: classes = ['book-button', size, variant, isIcon ? 'icon' : '', additionalClasses ?? '']
		.filter(Boolean)
		.join(' ');
</script>

{#if href}
	<a {href} {target} rel={target === '_blank' ? 'noopener noreferrer' : undefined} class={classes}>
		<slot />
	</a>
{:else}
	<button {name} aria-label={name} on:click class={classes}>
		<slot>No slot content</slot>
	</button>
{/if}

<style>
	.book-button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		width: fit-content;
		flex-shrink: 0;
		line-height: 1;
		color: var(--ink);
		text-decoration: none;
		cursor: pointer;
	}
	.book-button.primary {
		border: 1px solid var(--ink);
		background: transparent;
	}
	.book-button.primary:hover {
		background: var(--ink);
		color: var(--paper);
	}
	.book-button.secondary {
		text-decoration: underline;
		text-decoration-color: var(--red);
		text-decoration-thickness: 1px;
		text-underline-offset: 3px;
	}
	.book-button.secondary:hover {
		color: var(--red);
	}
	.book-button.lg {
		min-height: 46px;
		padding: 4px 22px 6px;
		font-size: 1.25rem;
	}
	.book-button.sm {
		min-height: 38px;
		padding: 3px 16px 5px;
		font-size: 1.125rem;
	}
	.book-button.secondary.lg,
	.book-button.secondary.sm {
		padding-inline: 0;
	}
	/* ---------- rubric: the red book label ----------
	 * The shape lives on ::before (fill) and ::after (frame) so the element itself
	 * is never masked and the focus outline stays visible.
	 *   --notch  radius of the bitten corners
	 *   --inset  distance of the inner frame from the edge
	 */
	.book-button.rubric {
		--notch: 9px;
		--inset: 4px;
		--fill: var(--red);
		--frame: rgba(248, 246, 240, 0.5);
		position: relative;
		isolation: isolate;
		color: var(--paper);
		font-variant-caps: all-small-caps;
		letter-spacing: 0.12em;
		font-feature-settings: 'kern', 'liga', 'onum';
	}
	.book-button.rubric.lg {
		min-height: 52px;
		/* the spacing after the last letter is taken back on the right, so the label sits centred */
		padding: 6px calc(38px - 0.12em) 9px 38px;
		font-size: 1.375rem;
	}
	.book-button.rubric.sm {
		--notch: 7px;
		--inset: 3px;
		min-height: 40px;
		padding: 4px calc(26px - 0.12em) 7px 26px;
		font-size: 1.2rem;
	}
	.book-button.rubric::before,
	.book-button.rubric::after {
		content: '';
		position: absolute;
		inset: 0;
		pointer-events: none;
	}
	/* the cloth: flat red like printed ink (no shading, as everything else on the page),
	   corners bitten out by a mask */
	.book-button.rubric::before {
		z-index: -2;
		background-color: var(--fill);
		--m: #0000 var(--notch), #000 calc(var(--notch) + 0.6px);
		-webkit-mask:
			radial-gradient(circle at 0 0, var(--m)) 0 0 / 51% 51% no-repeat,
			radial-gradient(circle at 100% 0, var(--m)) 100% 0 / 51% 51% no-repeat,
			radial-gradient(circle at 0 100%, var(--m)) 0 100% / 51% 51% no-repeat,
			radial-gradient(circle at 100% 100%, var(--m)) 100% 100% / 51% 51% no-repeat;
		mask:
			radial-gradient(circle at 0 0, var(--m)) 0 0 / 51% 51% no-repeat,
			radial-gradient(circle at 100% 0, var(--m)) 100% 0 / 51% 51% no-repeat,
			radial-gradient(circle at 0 100%, var(--m)) 0 100% / 51% 51% no-repeat,
			radial-gradient(circle at 100% 100%, var(--m)) 100% 100% / 51% 51% no-repeat;
		transition: background-color 180ms ease;
	}
	/* the frame: a hairline inset by --inset that repeats the bitten corners */
	.book-button.rubric::after {
		z-index: -1;
		--arc: #0000 calc(var(--notch) - 0.9px), var(--frame) calc(var(--notch) - 0.4px),
			var(--frame) calc(var(--notch) + 0.4px), #0000 calc(var(--notch) + 0.9px);
		--box: calc(var(--notch) + 1px);
		--run: calc(100% - 2 * (var(--inset) + var(--notch)));
		--ln: linear-gradient(var(--frame), var(--frame));
		background:
			radial-gradient(circle at 0.5px 0.5px, var(--arc)) left var(--inset) top var(--inset) /
				var(--box) var(--box) no-repeat,
			radial-gradient(circle at calc(100% - 0.5px) 0.5px, var(--arc)) right var(--inset) top
				var(--inset) / var(--box) var(--box) no-repeat,
			radial-gradient(circle at 0.5px calc(100% - 0.5px), var(--arc)) left var(--inset) bottom
				var(--inset) / var(--box) var(--box) no-repeat,
			radial-gradient(circle at calc(100% - 0.5px) calc(100% - 0.5px), var(--arc)) right
				var(--inset) bottom var(--inset) / var(--box) var(--box) no-repeat,
			var(--ln) center top var(--inset) / var(--run) 1px no-repeat,
			var(--ln) center bottom var(--inset) / var(--run) 1px no-repeat,
			var(--ln) left var(--inset) center / 1px var(--run) no-repeat,
			var(--ln) right var(--inset) center / 1px var(--run) no-repeat;
		opacity: 0.85;
		transition: opacity 180ms ease;
	}
	.book-button.rubric:hover {
		--fill: #8c3316;
	}
	.book-button.rubric:hover::after {
		opacity: 1;
	}
	.book-button.rubric:active {
		transform: translateY(1px);
	}
	.book-button.rubric:focus-visible {
		outline-color: var(--ink);
		outline-offset: 4px;
	}
	@media (prefers-reduced-motion: reduce) {
		.book-button.rubric::before,
		.book-button.rubric::after {
			transition: none;
		}
		.book-button.rubric:active {
			transform: none;
		}
	}

	.book-button.icon {
		aspect-ratio: 1;
		padding: 0;
		border-radius: 50%;
	}
</style>
