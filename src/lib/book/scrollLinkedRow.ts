/**
 * A sideways row that travels with the page.
 *
 * Where the row is wider than the screen (the crows on phones and tablets), it is a normal
 * sideways-scrolling strip. This action links it to the page: as the reader scrolls down and
 * the row rises through the screen, it slides from its first item to its last. The page itself
 * scrolls exactly as always; nothing is pinned or held back.
 *
 * - The row starts sliding once it is fully on screen and arrives at its end just before it
 *   leaves at the top; both ends ease in and out.
 * - It follows the page with a short, soft lag, so it glides rather than ticks.
 * - The reader can still swipe it. Once they move it sideways, it stays where they left it until
 *   they scroll the page again, then glides back into step. A finger that only scrolls the page
 *   does not stop it, even when it starts on the row.
 * - With reduced motion, or where the row fits, it is left alone.
 */
export function scrollLinkedRow(row: HTMLElement, options: { query?: string } = {}) {
	const wide = matchMedia(options.query ?? '(max-width: 900px)');
	const still = matchMedia('(prefers-reduced-motion: reduce)');

	let linked = false;
	let frame = 0;
	let last = 0;
	let current = 0;
	// where this action last put the row; any other position means the reader moved it
	let placed = 0;
	// set once the reader has moved the row sideways; cleared by the next page scroll
	let held = false;
	// when the reader last moved the row (its momentum may still be running)
	let movedAt = 0;

	const clamp = (t: number) => Math.min(1, Math.max(0, t));
	// eases both ends: slow to start, slow to arrive
	const ease = (t: number) => t * t * (3 - 2 * t);

	function goal() {
		const max = row.scrollWidth - row.clientWidth;
		if (max <= 0) return 0;
		const r = row.getBoundingClientRect();
		const vh = window.innerHeight;
		// start: the row has just come fully on screen at the bottom; end: its top nears the top
		const startTop = vh * 0.96 - r.height;
		const endTop = vh * 0.1;
		const span = Math.max(80, startTop - endTop);
		return ease(clamp((startTop - r.top) / span)) * max;
	}

	function tick(now: number) {
		frame = 0;
		if (!linked || held) return;
		const target = goal();
		const dt = last ? Math.min(64, now - last) : 16;
		last = now;
		// time-based easing, so it feels the same at 60 and 120 frames a second
		current += (target - current) * (1 - Math.exp(-dt / 120));
		if (Math.abs(target - current) < 0.5) current = target;
		row.scrollLeft = current;
		placed = row.scrollLeft;
		if (current !== target) frame = requestAnimationFrame(tick);
		else last = 0;
	}

	function wake() {
		if (!linked) return;
		if (held) {
			// still sliding from the reader's own swipe: leave it be
			if (performance.now() - movedAt < 300) return;
			// the page moved again: pick up from where the reader left the row
			held = false;
			current = row.scrollLeft;
		}
		if (!frame) frame = requestAnimationFrame(tick);
	}

	// A finger that only scrolls the page leaves the row alone, even when it starts on the row.
	// The row stops travelling only when the reader actually moves it sideways (swipe, trackpad,
	// or the browser bringing a focused crow into view).
	function rowScrolled() {
		if (!linked || Math.abs(row.scrollLeft - placed) < 2) return;
		held = true;
		movedAt = performance.now();
		placed = row.scrollLeft;
		cancelAnimationFrame(frame);
		frame = 0;
		last = 0;
	}

	function update() {
		const next = wide.matches && !still.matches;
		if (next === linked) return;
		linked = next;
		row.classList.toggle('linked', linked);
		if (linked) {
			// place the row where it belongs at once, without a first glide from the start
			held = false;
			current = goal();
			row.scrollLeft = current;
			placed = row.scrollLeft;
		} else {
			cancelAnimationFrame(frame);
			frame = 0;
		}
	}

	const passive = { passive: true } as const;
	window.addEventListener('scroll', wake, passive);
	window.addEventListener('resize', wake, passive);
	row.addEventListener('scroll', rowScrolled, passive);
	wide.addEventListener('change', update);
	still.addEventListener('change', update);
	update();

	return {
		destroy() {
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', wake);
			window.removeEventListener('resize', wake);
			row.removeEventListener('scroll', rowScrolled);
			wide.removeEventListener('change', update);
			still.removeEventListener('change', update);
			row.classList.remove('linked');
		}
	};
}
