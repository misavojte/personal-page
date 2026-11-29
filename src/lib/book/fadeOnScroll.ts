/**
 * Fades an element out as the page is scrolled, in step with the scroll (no timer).
 *
 * Used for the ring with the arrow at the foot of the home page's first screen: it is fully
 * there until the contents under the fold start to show (`from` px scrolled), then thins out
 * and is gone once they are revealed (`to` px). Scrolling back up brings it back.
 * When it is gone it cannot be clicked or reached with the keyboard.
 * Without JavaScript the element simply stays.
 */
export function fadeOnScroll(node: HTMLElement, range: { from: number; to: number }) {
	let frame = 0;

	const update = () => {
		frame = 0;
		const t = Math.min(1, Math.max(0, (scrollY - range.from) / (range.to - range.from)));
		node.style.opacity = String(1 - t);
		node.style.visibility = t === 1 ? 'hidden' : '';
	};
	const onScroll = () => {
		if (!frame) frame = requestAnimationFrame(update);
	};

	update();
	addEventListener('scroll', onScroll, { passive: true });
	return {
		destroy() {
			removeEventListener('scroll', onScroll);
			cancelAnimationFrame(frame);
			node.style.opacity = '';
			node.style.visibility = '';
		}
	};
}
