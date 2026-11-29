<script lang="ts">
	/**
	 * A rule drawn with a pen along a ruler: nearly straight, never perfectly.
	 * The seed is fixed, so the line is the same on every build.
	 */
	export let short = false;
	export let seed = 23;

	const w = short ? 84 : 1120;

	function draw(): { d: string; width: number; opacity: number }[] {
		let s = seed;
		const rnd = () => {
			s |= 0;
			s = (s + 0x6d2b79f5) | 0;
			let t = Math.imul(s ^ (s >>> 15), 1 | s);
			t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
			return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
		};
		const stroke = (x0: number, x1: number, y: number, wobble: number) => {
			const n = Math.max(3, Math.round((x1 - x0) / 70));
			const drift = (rnd() - 0.5) * wobble;
			let d = '';
			for (let i = 0; i <= n; i++) {
				const x = x0 + ((x1 - x0) * i) / n;
				const yy = y + drift * (i / n - 0.5) * 2 + (rnd() - 0.5) * wobble;
				d += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + yy.toFixed(2);
			}
			return d;
		};
		// one pass along the ruler, then a shorter one where the pen went over it again
		const first = stroke(1, w - 1 - rnd() * w * 0.004, 4, 0.9);
		const a = w * (0.08 + rnd() * 0.2);
		const second = stroke(a, a + w * (0.3 + rnd() * 0.25), 4.3, 0.7);
		return [
			{ d: first, width: 1, opacity: 0.5 },
			{ d: second, width: 0.8, opacity: 0.28 }
		];
	}

	const strokes = draw();
</script>

<svg class="rule" class:short viewBox="0 0 {w} 8" preserveAspectRatio="none" aria-hidden="true">
	{#each strokes as s}
		<path
			d={s.d}
			stroke-width={s.width}
			opacity={s.opacity}
			vector-effect="non-scaling-stroke"
			stroke-linejoin="round"
		/>
	{/each}
</svg>
