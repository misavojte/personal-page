/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck
// The hand-timed animations of the chapter crows (all six). Each one is a table of
// frames drawn one after another every 80 ms; the last number in a row is how many ticks it stays.
// Frame 0 and the last frame are the static drawing in CrowDefs.svelte, so a crow at rest always
// looks the same. An animation plays once, forward and in full, when the crow comes into the
// window, and again on a click or tap or when the mouse comes over it. Only the crows at the
// chapters move, never those in the contents row.

// a small, repeatable wobble (the same for a given frame every time): the ring's tremble and the line boil
const tremble = (k, s) => ((Math.sin(k * 12.9898 + s * 78.233) * 43758.5453) % 1) * 1.8 - 0.9;
// turn a point about a centre (degrees, SVG direction)
const rotAbout = ([x, y], [cx, cy], deg) => {
	const a = (deg * Math.PI) / 180;
	return [
		cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a),
		cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)
	];
};

// Crow II, forward only. Every frame is set by hand, like a drawn animation (80 ms a tick);
// "hold" keeps a frame on screen for more ticks. Frame 0 and the last frame are the static
// drawing, so the crow at rest always looks the same.
//            y    rot  pupil x  pupil y  gaze  ring r  lines  hold
const FR = [
	[92, 0, 133.5, 57.5, 1, 22, 1, 1], //  0 rest
	[92, 0, 137, 55, 0, 22, 1, 1], //  1 glances away, the gaze breaks
	[92.5, 0, 140.5, 54, 0, 0, 0, 2], //  2 looks away; the asteroid hangs
	[92, 0, 141, 51.5, 0, 0, 0, 2], //  3 still looking around
	[96, -3, 140.5, 53, 0, 0, 0, 1], //  4 the asteroid starts to drop
	[114, -8, 140.5, 53, 0, 0, 0, 1], //  5
	[154, -15, 140.5, 53, 0, 0, 0, 1], //  6
	[186, -6, 140.5, 53, 0, 0, 0, 2], //  7 lands
	[179, 8, 132, 60, 0, 0, 0, 2], //  8 bounces; the crow notices
	[186, -3, 132, 60, 1, 27, 0, 1], //  9 catches it with its eye: ring and gaze back
	[186, 0, 132, 60, 1, 22, 0, 2], // 10 holds it
	[166, -4, 132.5, 59.5, 1, 22, 1.7, 1], // 11 lifts
	[122, -2, 133, 58.5, 1, 22, 1.3, 1], // 12
	[85, 0, 133.5, 57, 1, 22, 1.1, 1], // 13 a little too high
	[93, 0, 133.5, 57.5, 1, 24, 1, 2], // 14 settles, the ring pulses
	[92, 0, 133.5, 57.5, 1, 22, 1, 1] // 15 rest again
];
const FRAME_MS = 80;
const X = 42; // the asteroid only moves up and down

function draw(svg, k) {
	const [y, rot, px, py, gaze, r, lines] = FR[k];
	svg.querySelector('.rock').setAttribute('transform', `translate(${X} ${y}) rotate(${rot} 0 16)`);
	const ring = svg.querySelector('.ring');
	ring.setAttribute('cy', y);
	ring.setAttribute('cx', X);
	ring.setAttribute('r', r || 22);
	ring.style.display = r ? '' : 'none';
	const pupil = svg.querySelector('.pupil');
	pupil.setAttribute('cx', px);
	pupil.setAttribute('cy', py);
	// the gaze: dotted red line from the pupil to the near edge of the ring
	const ex = px - 6,
		ey = py - 1,
		dx = X - ex,
		dy = y - ey,
		d = Math.hypot(dx, dy);
	svg
		.querySelector('.ray')
		.setAttribute(
			'd',
			gaze
				? `M${ex} ${ey} L${(X - (dx / d) * (r + 2)).toFixed(1)} ${(y - (dy / d) * (r + 2)).toFixed(1)}`
				: ''
		);
	svg
		.querySelector('.lines')
		.setAttribute(
			'd',
			lines
				? `M${X - 9} ${y + 30} l-2 ${(12 * lines).toFixed(1)} M${X} ${y + 32} l0 ${(16 * lines).toFixed(1)} M${X + 9} ${y + 30} l2 ${(12 * lines).toFixed(1)}`
				: ''
		);
}

// Crow I, variant: an inchworm crawls across from left to right. Each step: the tail draws up
// and the arch rises (a beat at the top), then the head slides forward and the arch flattens (a beat
// stretched out). Steps differ a little in length. It passes in front of the crow's legs; the crow crouches,
// hops round to watch it, it slips away behind the back leg, then comes in again at the left and the
// crow crouches and hops back. The worm travels one track (200), so the last frame is the first.
// The gaze holds still for a few frames, trembling (a fixation), then jumps after the worm (a saccade).
//           tail    head   arch  omega shift head-lift tail-lift face hop crouch ring x  ring y tremble hold
const FRC = [
	[4.0, 62.0, 14.25, 0.1, 0.06, 0, 0, 'L', 0, 0, 52.0, 190.7, 0, 1], //  0 rest: a low wave, leaning toward the head
	[4.0, 74.5, 4.49, 0.0, -0.04, 0, 0, 'L', 0, 0, 52.0, 190.7, 1, 2], //  1 stretched out
	[18.25, 74.5, 14.45, 0.55, 0.06, 0, 1.8, 'L', 0, 0, 52.0, 190.7, 1, 1], //  2 gathers
	[32.5, 74.5, 20.33, 1.0, 0.03, 0, 0, 'L', 0, 0, 64.5, 188.9, 1, 2], //  3 top: gathered up
	[32.5, 88.65, 14.59, 0.5, -0.06, 2.2, 0, 'L', 0, 0, 64.5, 188.9, 1, 1], //  4 reaches
	[32.5, 102.79, 4.8, 0.0, -0.04, 0, 0, 'L', 0, 0, 64.5, 188.9, 1, 1], //  5 stretched out
	[46.65, 102.79, 14.5, 0.55, 0.06, 0, 1.8, 'L', 0, 0, 64.5, 188.9, 1, 1], //  6 gathers
	[60.79, 102.79, 20.33, 1.0, 0.03, 0, 0, 'L', 0, 0, 92.8, 188.9, 1, 2], //  7 top: gathered up
	[60.79, 115.53, 15.32, 0.5, -0.06, 2.2, 0, 'L', 0, 1, 92.8, 188.9, 1, 1], //  8 reaches
	[60.79, 128.26, 7.84, 0.08, -0.04, 0, 0, 'R', 6, 0, 118.3, 192.6, 1, 1], //  9 stretched out
	[73.53, 128.26, 15.24, 0.55, 0.06, 0, 1.8, 'R', 1.5, 0, 118.3, 192.6, 1, 1], // 10 gathers
	[86.26, 128.26, 20.33, 1.0, 0.03, 0, 0, 'R', 0, 0, 118.3, 192.6, 1, 2], // 11 top: gathered up
	[86.26, 143.54, 13.98, 0.5, -0.06, 2.2, 0, 'R', 0, 0, 118.3, 192.6, 1, 1], // 12 reaches
	[86.26, 158.82, 0.0, 0.0, -0.04, 0, 0, 'R', 0, 0, 118.3, 192.6, 1, 1], // 13 stretched out
	[101.54, 158.82, 13.89, 0.55, 0.06, 0, 1.8, 'R', 0, 0, 148.8, 190.8, 1, 1], // 14 gathers
	[116.82, 158.82, 20.33, 1.0, 0.03, 0, 0, 'R', 0, 0, 148.8, 190.8, 1, 2], // 15 top: gathered up
	[116.82, 172.4, 14.89, 0.5, -0.06, 2.2, 0, 'R', 0, 0, 148.8, 190.8, 1, 1], // 16 reaches
	[116.82, 185.98, 6.14, 0.08, -0.04, 0, 0, 'R', 0, 0, 148.8, 190.8, 1, 1], // 17 stretched out
	[130.4, 185.98, 14.8, 0.55, 0.06, 0, 1.8, 'R', 0, 0, 176.0, 190.6, 1, 1], // 18 gathers
	[143.98, 185.98, 20.33, 1.0, 0.03, 0, 0, 'R', 0, 0, 176.0, 190.6, 1, 2], // 19 top: gathered up
	[143.98, 200.69, 14.29, 0.5, -0.06, 2.2, 0, 'R', 0, 0, 176.0, 190.6, 1, 2], // 20 reaches
	[143.98, 215.4, 2.76, 0.0, -0.04, 0, 0, 'R', 0, 0, 176.0, 190.6, 1, 1], // 21 stretched out
	[158.69, 215.4, 14.2, 0.55, 0.06, 0, 1.8, 'R', 0, 1, 176.0, 190.6, 1, 1], // 22 gathers
	[173.4, 215.4, 20.33, 1.0, 0.03, 0, 0, 'L', 6, 0, 9.4, 188.9, 1, 2], // 23 top: gathered up
	[173.4, 228.7, 15.03, 0.5, -0.06, 2.2, 0, 'L', 1.5, 0, 9.4, 188.9, 1, 1], // 24 reaches
	[173.4, 242.0, 6.75, 0.08, -0.04, 0, 0, 'L', 0, 0, 9.4, 188.9, 1, 1], // 25 stretched out
	[186.7, 242.0, 14.95, 0.55, 0.06, 0, 1.8, 'L', 0, 0, 36.0, 190.5, 1, 1], // 26 gathers
	[200.0, 242.0, 20.33, 1.0, 0.03, 0, 0, 'L', 0, 0, 36.0, 190.5, 1, 2], // 27 top: gathered up
	[4.0, 62.0, 14.25, 0.1, 0.06, 0, 0, 'L', 0, 0, 52.0, 190.7, 0, 1] // 28 rest again, one track further
];
const CR_GROUND = 201,
	CROW_EYE_L = [74.8, 77.9],
	CROW_MIRROR = 242,
	CR_TRACK = 196;
const WORM_TAIL = 9,
	WORM_HEAD = 11; // the flat bits that lie on the ground
const lerp = (a, b, u) => a + (b - a) * u;
const bez = (p, t) => {
	const u = 1 - t;
	return [0, 1].map(
		(i) =>
			u * u * u * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t * t * t * p[3][i]
	);
};
function wormPath(tail, head, arch, omega, shift, headLift, tailLift, k = 0) {
	// how a worm is drawn: the tail lies flat, then one arch with an inflection at each side, then the
	// head lies flat again. When it gathers up, the arch gets tall and round with the sides leaning
	// slightly out (never a point, never closing up). A light sketched line with paper inside, a
	// contrast to the solid crow.
	const a0 = tail + WORM_TAIL,
		a1 = head - WORM_HEAD,
		w = a1 - a0,
		G = CR_GROUND;
	const topP = [a0 + w * (0.5 + shift), G - arch];
	const Lc = [
		[a0, G],
		[a0 + w * lerp(0.34, 0.5, omega), G],
		[a0 + w * lerp(0.14, 0.1, omega), G - arch],
		topP
	];
	const Rc = [
		topP,
		[a1 - w * lerp(0.14, 0.1, omega), G - arch],
		[a1 - w * lerp(0.34, 0.5, omega), G],
		[a1, G]
	];
	const raw = [];
	if (arch < 0.5 || w < 8) {
		// no room for an arch: a straight stub, points spread evenly so the rings sit square
		for (let i = 0; i <= 36; i++) raw.push([tail + ((head - tail) * i) / 36, G, 0]);
	} else {
		for (let i = 0; i <= 6; i++) raw.push([tail + ((a0 - tail) * i) / 6, G, 0]);
		for (let i = 1; i <= 12; i++) raw.push([...bez(Lc, i / 12), 1]);
		for (let i = 1; i <= 12; i++) raw.push([...bez(Rc, i / 12), 1]);
		for (let i = 1; i <= 6; i++) raw.push([a1 + ((head - a1) * i) / 6, G, 0]);
	}
	const N = raw.length - 1,
		on = k === 0 || k === FRC.length - 1 ? 0 : 1;
	const pts = raw.map(([x0, y0, inArch], i) => {
		let x = x0,
			y = y0;
		// only the very tips lift off the ground when they move
		y -=
			headLift * Math.pow(Math.max(0, (x - (head - 6)) / 6), 2) +
			tailLift * Math.pow(Math.max(0, (tail + 6 - x) / 6), 2);
		// burrowing: past the hole on the right it dives under the ground; left of the hole on the left
		// it is still under, coming up (the ground clip hides whatever is below ground level)
		// boil, like a drawn frame: the worm sits a hair off each time, the arch wavers a little
		return [
			x + tremble(k, 5) * 0.6 * on,
			y + (tremble(k, 6) * 0.4 + tremble(k * 7 + i, 7) * 0.35 * inArch) * on
		];
	});
	const up = [],
		hw = [];
	for (let i = 0; i <= N; i++) {
		const a = pts[Math.max(i - 1, 0)],
			b = pts[Math.min(i + 1, N)];
		const dx = b[0] - a[0],
			dy = b[1] - a[1],
			m = Math.hypot(dx, dy) || 1;
		up.push([dy / m, -dx / m]);
		hw.push(3.8 + 1.0 * (i / N));
	}
	// the outline on each side, eased a little so the inside of a tight arch never pinches
	const ease = (q) => {
		let r = q;
		for (let it = 0; it < 2; it++)
			r = r.map((p, i) =>
				i === 0 || i === r.length - 1
					? p
					: [(r[i - 1][0] + 2 * p[0] + r[i + 1][0]) / 4, (r[i - 1][1] + 2 * p[1] + r[i + 1][1]) / 4]
			);
		return r;
	};
	const top = ease(pts.map((p, i) => [p[0] + up[i][0] * hw[i], p[1] + up[i][1] * hw[i]]));
	const bot = ease(pts.map((p, i) => [p[0] - up[i][0] * hw[i], p[1] - up[i][1] * hw[i]])).reverse();
	const smooth = (q) => {
		let s = '';
		for (let i = 0; i < q.length - 1; i++) {
			const p0 = q[Math.max(i - 1, 0)],
				p1 = q[i],
				p2 = q[i + 1],
				p3 = q[Math.min(i + 2, q.length - 1)];
			s += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(2)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(2)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(2)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
		}
		return s;
	};
	const f = (p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`;
	const body = `M${f(top[0])}${smooth(top)} A${hw[N].toFixed(2)} ${hw[N].toFixed(2)} 0 0 1 ${f(bot[0])}${smooth(bot)} A${hw[0].toFixed(2)} ${hw[0].toFixed(2)} 0 0 1 ${f(top[0])} Z`;
	const rings = [0.2, 0.36, 0.52, 0.68]
		.map((s) => {
			const i = Math.round(s * N),
				p = pts[i],
				u = up[i],
				w = hw[i];
			return `M${f([p[0] - u[0] * w, p[1] - u[1] * w])} L${f([p[0] + u[0] * w, p[1] + u[1] * w])}`;
		})
		.join(' ');
	// the eye: inside the round head, a little back from the tip and above the middle line
	const hp = pts[N],
		hu = up[N],
		hdx = pts[N][0] - pts[N - 1][0],
		hdy = pts[N][1] - pts[N - 1][1],
		hm = Math.hypot(hdx, hdy) || 1;
	const eye = [
		hp[0] - (hdx / hm) * hw[N] * 0.15 + hu[0] * hw[N] * 0.38,
		hp[1] - (hdy / hm) * hw[N] * 0.15 + hu[1] * hw[N] * 0.38
	];
	return `<path class="cw-p" d="${body}" /><path class="cw-t" d="${body} ${rings}" /><circle class="cw-k" cx="${eye[0].toFixed(2)}" cy="${eye[1].toFixed(2)}" r="1" />`;
}
function drawCrawl(svg, k) {
	const [tail, head, arch, omega, shift, hl, tl, face, hop, crouch, tx0, ty0, tr] = FRC[k];
	const copies = svg.querySelectorAll('.wc');
	// it crawls out at x 196 on the right and, at the same time, in over the left edge of the picture
	copies[0].innerHTML = tail < CR_TRACK ? wormPath(tail, head, arch, omega, shift, hl, tl, k) : '';
	copies[1].innerHTML =
		head > CR_TRACK
			? wormPath(tail - CR_TRACK, head - CR_TRACK, arch, omega, shift, hl, tl, k)
			: '';
	// the crow; the worm walks in front of its legs and its paper fill hides them
	const flip = face === 'R' ? `translate(${CROW_MIRROR} 0) scale(-1 1)` : '';
	const body = crouch
		? 'translate(120 201) scale(1.06 0.94) translate(-120 -201)'
		: `translate(0 ${-hop})`;
	svg.querySelectorAll('.crowflip').forEach((g) => g.setAttribute('transform', flip));
	svg.querySelectorAll('.crowbody').forEach((g) => g.setAttribute('transform', body));
	const tx = tx0 + tremble(k, 3) * tr,
		ty = ty0 + tremble(k, 4) * tr;
	const ring = svg.querySelector('.ring');
	ring.setAttribute('cx', tx.toFixed(1));
	ring.setAttribute('cy', ty.toFixed(1));
	const ex = face === 'L' ? CROW_EYE_L[0] : CROW_MIRROR - CROW_EYE_L[0],
		ey = CROW_EYE_L[1] - hop;
	const vx = tx - ex,
		vy = ty - ey,
		d = Math.hypot(vx, vy),
		ux = vx / d,
		uy = vy / d;
	const gx = face === 'L' ? ux : -ux;
	const c = Math.cos(Math.PI / 10),
		s = Math.sin(Math.PI / 10);
	const pupil = svg.querySelector('.pupil');
	pupil.setAttribute('cx', (150 - (c * gx - s * uy) * 4.6).toFixed(1));
	pupil.setAttribute('cy', (66 + (s * gx + c * uy) * 4.6).toFixed(1));
	svg
		.querySelector('.ray')
		.setAttribute(
			'd',
			`M${(ex + ux * 20).toFixed(1)} ${(ey + uy * 20).toFixed(1)} L${(tx - ux * 25).toFixed(1)} ${(ty - uy * 25).toFixed(1)}`
		);
}

// Crow III: the same crow as in chapter I, tossing its key (the tool, drawn in red) and catching it.
// It is redrawn for every frame like a drawn animation: the outline of the body is reshaped, not just
// turned. Squash and stretch the body, bend the head about the neck, lift or drop the tail; the hips
// follow the body and the feet stay on the ground. Coordinates are those of the crow drawing itself
// (facing right); on the page it is mirrored and bowed like crow I.
const LOW_BODY = [
	['M', 214, 44],
	['L', 180, 86],
	['C', 186, 110, 180, 140, 160, 154],
	['C', 140, 166, 110, 166, 86, 160],
	['L', 40, 168],
	['L', 52, 154],
	['L', 18, 156],
	['L', 40, 140],
	['L', 10, 136],
	['C', 40, 120, 70, 100, 96, 84],
	['C', 104, 70, 112, 52, 128, 44],
	['C', 144, 34, 164, 36, 172, 46],
	['Z']
];
const LOW_WING = [
	['M', 122, 104],
	['C', 102, 124, 78, 136, 52, 146],
	['M', 134, 118],
	['C', 114, 136, 92, 146, 68, 154]
];
const LOW_LEGS = [
	[116, 162, 126, 190],
	[142, 160, 154, 188]
]; // hip, foot
const TOES = 'M{a} {b} L{c} {d} M{a} {b} L{e} {f} M{a} {b} L{g} {h}';
const smooth = (u) => {
	u = Math.max(0, Math.min(1, u));
	return u * u * (3 - 2 * u);
};
function pose(p) {
	const { sx, sy, head, tail } = p;
	const squash = ([x, y]) => [120 + (x - 120) * sx, 166 + (y - 166) * sy];
	const neck = squash([150, 100]),
		hip = squash([80, 148]);
	return ([x, y], k) => {
		const wh = smooth((x - 84) / 84) * smooth((122 - y) / 40),
			wt = smooth((70 - x) / 40);
		let q = squash([x, y]);
		q = rotAbout(q, neck, head * wh);
		q = rotAbout(q, hip, tail * wt);
		// boil: the redrawn line is a hair off each time, only during the big movement (wind-up to catch);
		// in the quiet settle it would read as twitching
		const on = k >= 1 && k <= 9 ? 0.35 : 0;
		return [q[0] + tremble(k * 13 + x, 1) * on, q[1] + tremble(k * 13 + y, 2) * on];
	};
}
const pathOf = (cmds, f, k) =>
	cmds
		.map(([c, ...n]) => {
			if (c === 'Z') return 'Z';
			const out = [];
			for (let i = 0; i < n.length; i += 2)
				out.push(...f([n[i], n[i + 1]], k).map((v) => v.toFixed(2)));
			return c + out.join(' ');
		})
		.join(' ');
// page <-> crow drawing (crow I's placement: mirrored, bowed by 18 degrees)
const toPage = ([x, y]) => rotAbout([240 - x, y], [120, 120], -18);
const toCrow = ([x, y]) => {
	const [a, b] = rotAbout([x, y], [120, 120], 18);
	return [240 - a, b];
};
const FR3 = [
	//  sx    sy   head tail  key: held  x    y   turn  hold
	[1, 1, 0, 0, 1, 0, 0, 0, 1], //  0 rest: crow I, the red key hangs from the beak
	[1.05, 0.9, 12, -10, 1, 0, 0, 12, 1], //  1 gathers itself: squashed, head down, tail up
	[1.07, 0.86, 16, -12, 1, 0, 0, 16, 2], //  2 deeper (the wind-up)
	[0.94, 1.12, -40, 8, 0, 14, 44, -40, 1], //  3 stretches and whips its head up: the key flies
	[0.96, 1.07, -46, 5, 0, 18, 16, -120, 1], //  4 the head overshoots a little
	[0.98, 1.03, -43, 3, 0, 20, 2, -200, 2], //  5 watching the key at the top
	[0.98, 1.02, -42, 3, 0, 19, 12, -270, 1], //  6
	[0.97, 1.03, -41, 3, 0, 17, 30, -330, 1], //  7 it comes down
	[1.02, 0.97, -36, 2, 1, 0, 0, -6, 1], //  8 caught, head still up: a slight squash
	[1.05, 0.91, 9, -6, 1, 0, 0, -14, 1], //  9 the weight drops the head in one go, a bit past rest; the body squashes
	[0.99, 1.03, -3, 2, 1, 0, 0, 7, 1], // 10 the one bounce: a small lift, the key swings after it
	[1, 1, 0, 0, 1, 0, 0, -2, 2], // 11 settled
	[1, 1, 0, 0, 1, 0, 0, 0, 1] // 12 rest
];
const KEY3_SIZE = 1.45; // the key is the point of this picture
const MARKS3 = [1, 0.55, 0.2, 0, 0, 0, 0, 0, 0, 0, 0.3, 0.65, 1]; // how much of each mark is drawn
function draw3(svg, k) {
	const [sx, sy, head, tail, held, kx, ky, turn] = FR3[k];
	const f = pose({ sx, sy, head, tail });
	svg.querySelector('.body3').setAttribute('d', pathOf(LOW_BODY, f, k));
	svg.querySelector('.wing3').setAttribute('d', pathOf(LOW_WING, f, k));
	svg.querySelector('.legs3').setAttribute(
		'd',
		LOW_LEGS.map(([hx, hy, fx, fy]) => {
			const h = f([hx, hy], k);
			return (
				`M${h[0].toFixed(2)} ${h[1].toFixed(2)} L${fx} ${fy} ` +
				TOES.replace(/\{a\}/g, fx)
					.replace(/\{b\}/g, fy)
					.replace('{c}', fx + 11)
					.replace('{d}', fy + 3)
					.replace('{e}', fx + 4)
					.replace('{f}', fy + 7)
					.replace('{g}', fx - 8)
					.replace('{h}', fy + 4)
			);
		}).join(' ')
	);
	const eye = f([150, 66], k);
	const e = svg.querySelector('.eye3');
	e.setAttribute('cx', eye[0].toFixed(2));
	e.setAttribute('cy', eye[1].toFixed(2));
	// the key: held, it hangs just under the tip of the beak; tossed, it flies on its own
	const tip = toPage(f([214, 44], k));
	const kp = held ? [tip[0] + 1.5, tip[1] + 8.5] : [kx, ky];
	svg
		.querySelector('.key3')
		.setAttribute(
			'transform',
			`translate(${kp[0].toFixed(1)} ${kp[1].toFixed(1)}) rotate(${turn}) scale(${KEY3_SIZE})`
		);
	// three short marks beside the key for emphasis: they shrink away as the toss starts and grow back at the end
	const m = MARKS3[k];
	svg.querySelector('.marks3').setAttribute(
		'd',
		m
			? [
					[-18, -11, -26, -15],
					[-21, 3, -30, 3],
					[-18, 17, -26, 22]
				]
					.map((v) => v.map((n) => n * 1.35))
					.map(
						([x0, y0, x1, y1]) =>
							`M${(kp[0] + x0).toFixed(1)} ${(kp[1] + y0).toFixed(1)} L${(kp[0] + x0 + (x1 - x0) * m).toFixed(1)} ${(kp[1] + y0 + (y1 - y0) * m).toFixed(1)}`
					)
					.join(' ')
			: ''
	);
	// the eye follows the key
	const kc = toCrow(kp),
		vx = kc[0] - eye[0],
		vy = kc[1] - eye[1],
		d = Math.hypot(vx, vy) || 1;
	const pu = svg.querySelector('.pupil3');
	pu.setAttribute('cx', (eye[0] + (vx / d) * 3.9).toFixed(2));
	pu.setAttribute('cy', (eye[1] + (vy / d) * 3.9).toFixed(2));
}

// Crow IV: what I said. The same crow, talking away: the beak opens and shuts (the upper and lower
// halves swing about the corner of the mouth), the head nods with every syllable, little marks flicker
// at the beak while it is open, then one proper caw and a single bounce back to rest.
// The body is redrawn every frame like crow III (squash, stretch, the head bending at the neck).
function lowBodyOpen(o) {
	const H = [182, 62],
		T = [214, 44];
	const up = rotAbout(T, H, -15 * o),
		lo = rotAbout(T, H, 17 * o);
	return [['M', ...up], ['L', ...H], ['L', ...lo], ...LOW_BODY.slice(1)];
}
function pose4(p, k) {
	const { sx, sy, head } = p;
	const squash = ([x, y]) => [120 + (x - 120) * sx, 166 + (y - 166) * sy];
	const neck = squash([150, 100]);
	const on = k >= 1 && k <= FR4.length - 2 ? 0.35 : 0;
	return ([x, y]) => {
		const wh = smooth((x - 84) / 84) * smooth((122 - y) / 40);
		let q = rotAbout(squash([x, y]), neck, head * wh);
		return [q[0] + tremble(k * 13 + x, 1) * on, q[1] + tremble(k * 13 + y, 2) * on];
	};
}
const FR4 = [
	//  sx    sy    head  open  talk  hold
	[1, 1, 0, 0.6, 1, 1], //  0 rest: beak a little open, three marks
	[1, 0.99, 4, 0, 0, 1], //  1 bla
	[0.99, 1.01, -3, 0.8, 2, 1], //  2
	[1, 1, 3, 0.1, 0, 1], //  3 bla-
	[1, 1, -2, 0.5, 3, 1], //  4 -bla
	[1, 0.99, 2, 0, 0, 1], //  5
	[0.99, 1.01, -4, 0.9, 1, 1], //  6 bla
	[1, 1, 2, 0.15, 0, 1], //  7
	[1, 1, -2, 0.6, 2, 1], //  8 bla
	[1.02, 0.97, 3, 0, 0, 1], //  9
	[1.05, 0.92, 7, 0, 0, 2], // 10 a breath in: squashed, beak shut
	[0.95, 1.08, -14, 1.35, 4, 1], // 11 CAW: stretched up, beak wide open
	[0.96, 1.06, -16, 1.4, 5, 2], // 12 still cawing
	[1.03, 0.96, 3, 0.5, 1, 1], // 13 drops back past rest
	[0.99, 1.01, -1, 0.65, 1, 1], // 14 the one bounce
	[1, 1, 0, 0.6, 1, 1] // 15 rest
];
// marks at the beak: which set is shown (0 none), each as [angle off the beak line, length]
const TALK4 = [
	null,
	[
		[-34, 8],
		[0, 10],
		[34, 8]
	],
	[
		[-28, 6],
		[6, 8],
		[38, 6]
	],
	[
		[-40, 5],
		[-4, 7],
		[30, 5]
	],
	[
		[-38, 11],
		[0, 14],
		[38, 11]
	],
	[
		[-42, 12],
		[-2, 15],
		[36, 12]
	]
];
function draw4(svg, k) {
	const [sx, sy, head, open, talk] = FR4[k];
	const f = pose4({ sx, sy, head }, k);
	svg.querySelector('.body4').setAttribute('d', pathOf(lowBodyOpen(open), f, k));
	svg.querySelector('.wing4').setAttribute('d', pathOf(LOW_WING, f, k));
	svg.querySelector('.legs4').setAttribute(
		'd',
		LOW_LEGS.map(([hx, hy, fx, fy]) => {
			const h = f([hx, hy]);
			return `M${h[0].toFixed(2)} ${h[1].toFixed(2)} L${fx} ${fy} M${fx} ${fy} L${fx + 11} ${fy + 3} M${fx} ${fy} L${fx + 4} ${fy + 7} M${fx} ${fy} L${fx - 8} ${fy + 4}`;
		}).join(' ')
	);
	const eye = f([150, 64]);
	const e = svg.querySelector('.eye4');
	e.setAttribute('cx', eye[0].toFixed(2));
	e.setAttribute('cy', eye[1].toFixed(2));
	const pu = svg.querySelector('.pupil4');
	pu.setAttribute('cx', (eye[0] + 2).toFixed(2));
	pu.setAttribute('cy', (eye[1] - 2.5).toFixed(2));
	// the marks fan out from just past the tip of the beak, along its line
	const H = f([182, 62]),
		up = f(rotAbout([214, 44], [182, 62], -15 * open)),
		lo = f(rotAbout([214, 44], [182, 62], 17 * open));
	const tip = [(up[0] + lo[0]) / 2 - 12, (up[1] + lo[1]) / 2 - 8]; // the crow is drawn shifted by (-12, -8)
	const dir = Math.atan2((up[1] + lo[1]) / 2 - H[1], (up[0] + lo[0]) / 2 - H[0]);
	const set = TALK4[talk];
	svg.querySelector('.talk4').setAttribute(
		'd',
		set
			? set
					.map(([a, len]) => {
						const r = dir + (a * 1.4 * Math.PI) / 180,
							d0 = 11,
							l = len * 1.8; // fanned out wide, a little longer
						return `M${(tip[0] + Math.cos(r) * d0).toFixed(1)} ${(tip[1] + Math.sin(r) * d0).toFixed(1)} L${(tip[0] + Math.cos(r) * (d0 + l)).toFixed(1)} ${(tip[1] + Math.sin(r) * (d0 + l)).toFixed(1)}`;
					})
					.join(' ')
			: ''
	);
}

// Crow VI: working together. Two crows take turns talking; red stars (the ideas) float up over them
// and pop one after the other, and each time one of them speaks a new little star is born between
// their beaks and rises to where an old one was, so the last frame is the first.
function poseCrow(p, k, boil) {
	const { sx, sy, head } = p;
	const squash = ([x, y]) => [120 + (x - 120) * sx, 166 + (y - 166) * sy];
	const neck = squash([150, 100]);
	return ([x, y]) => {
		const wh = smooth((x - 84) / 84) * smooth((122 - y) / 40);
		const q = rotAbout(squash([x, y]), neck, head * wh);
		return [q[0] + tremble(k * 13 + x, 1) * boil, q[1] + tremble(k * 13 + y, 2) * boil];
	};
}
function drawCrow(svg, cls, p, k, boil, look) {
	const f = poseCrow(p, k, boil);
	svg.querySelector('.b' + cls).setAttribute('d', pathOf(lowBodyOpen(p.open), f, k));
	svg.querySelector('.w' + cls).setAttribute('d', pathOf(LOW_WING, f, k));
	svg.querySelector('.l' + cls).setAttribute(
		'd',
		LOW_LEGS.map(([hx, hy, fx, fy]) => {
			const h = f([hx, hy]);
			return `M${h[0].toFixed(2)} ${h[1].toFixed(2)} L${fx} ${fy} M${fx} ${fy} L${fx + 11} ${fy + 3} M${fx} ${fy} L${fx + 4} ${fy + 7} M${fx} ${fy} L${fx - 8} ${fy + 4}`;
		}).join(' ')
	);
	const eye = f([150, 66]);
	const e = svg.querySelector('.e' + cls);
	e.setAttribute('cx', eye[0].toFixed(2));
	e.setAttribute('cy', eye[1].toFixed(2));
	const pu = svg.querySelector('.p' + cls);
	pu.setAttribute('cx', (eye[0] + look[0]).toFixed(2));
	pu.setAttribute('cy', (eye[1] + look[1]).toFixed(2));
}
const STAR = 'M0 -9 Q1.2 -1.2 6 0 Q1.2 1.2 0 9 Q-1.2 1.2 -6 0 Q-1.2 -1.2 0 -9 Z';
const FR6 = [
	//  left: sx    sy   head open   right: sx   sy   head open  hold
	[1, 1, 0, 0.2, 1, 1, 0, 0.6, 1], //  0 rest
	[1, 0.99, 3, 0, 0.98, 1.03, -7, 1.3, 1], //  1 the right one talks
	[1, 1, 2, 0, 1.01, 0.98, 4, 0.1, 1], //  2
	[1, 1, 1, 0.1, 0.98, 1.03, -8, 1.2, 1], //  3
	[1, 1, 0, 0.1, 1, 0.99, 3, 0, 1], //  4 it listens now
	[0.98, 1.03, -8, 1.3, 1, 1, 2, 0, 1], //  5 the left one talks
	[1.01, 0.98, 4, 0.1, 1, 1, 1, 0.1, 1], //  6 ...and a star is born between them
	[0.98, 1.03, -9, 1.3, 1, 1, 0, 0.1, 1], //  7
	[1, 1, 3, 0, 1, 1, 0, 0.1, 1], //  8
	[1, 1, 1, 0, 0.98, 1.03, -8, 1.3, 1], //  9 the right one again
	[1, 1, 1, 0, 1.01, 0.98, 4, 0.1, 1], // 10 ...another star
	[1, 1, 0, 0.1, 0.98, 1.03, -6, 1.1, 1], // 11
	[1, 1, 0, 0.1, 1, 1, 2, 0.3, 1], // 12
	[1, 1, -3, 0.3, 1, 1, -2, 0.5, 1], // 13 both look up at the new stars
	[1, 1, -5, 0.3, 1, 1, -4, 0.6, 2], // 14
	[1, 1, -1, 0.25, 1, 1, -1, 0.6, 1], // 15
	[1, 1, 0, 0.2, 1, 1, 0, 0.6, 1], // 16
	[1, 1, 0, 0.2, 1, 1, 0, 0.6, 1] // 17 rest
];
// stars: for each frame [x, y, size] or a pop ['pop', x, y, step]; A (big) and B (small) are the
// old ones, C and D the new ones that take their places
const A0 = [120, 44, 1],
	B0 = [96, 66, 0.6],
	BIRTH = [114, 82];
const lerp6 = (a, b, u) => a + (b - a) * u;
function stars6(k) {
	const s = [];
	// A rises and pops at 7
	if (k <= 6)
		s.push([
			A0[0] + Math.sin(k * 1.3) * 3 * (k > 0),
			A0[1] - k * 5.5,
			k === 6 ? 1.45 : 1 + k * 0.03
		]);
	else if (k <= 8) s.push(['pop', A0[0] + 2, A0[1] - 36, k - 6]);
	// B rises and pops at 11
	if (k <= 10)
		s.push([
			B0[0] + Math.sin(k * 1.1 + 1) * 2.5 * (k > 0),
			B0[1] - k * 4,
			k === 10 ? 1.0 : 0.6 + k * 0.02
		]);
	else if (k <= 12) s.push(['pop', B0[0] + 1, B0[1] - 42, k - 10]);
	// C: born at 6 between the beaks, grows and rises to A's place by the end
	if (k >= 6) {
		const u = smooth((k - 6) / (FR6.length - 1 - 6));
		s.push([lerp6(BIRTH[0], A0[0], u), lerp6(BIRTH[1], A0[1], u), lerp6(0.45, 1, u)]);
	}
	// D: born at 10, rises to B's place
	if (k >= 10) {
		const u = smooth((k - 10) / (FR6.length - 1 - 10));
		s.push([lerp6(BIRTH[0] - 2, B0[0], u), lerp6(BIRTH[1] + 2, B0[1], u), lerp6(0.35, 0.6, u)]);
	}
	if (k === 0 || k === FR6.length - 1) return [A0, B0];
	return s;
}
function draw6(svg, k) {
	const r = FR6[k],
		boil = k === 0 || k === FR6.length - 1 ? 0 : 0.3;
	drawCrow(svg, '6l', { sx: r[0], sy: r[1], head: r[2], open: r[3] }, k, boil, [3, 0]);
	drawCrow(svg, '6r', { sx: r[4], sy: r[5], head: r[6], open: r[7] }, k, boil, [3, -1]);
	svg.querySelector('.stars6').innerHTML = stars6(k)
		.map((s) => {
			if (s[0] === 'pop') {
				// a pop: short red rays around where the star was, the second frame smaller and further out
				const [, x, y, step] = s,
					r0 = step === 1 ? 6 : 14,
					r1 = step === 1 ? 15 : 18;
				return `<path class="cw-r" d="${[315]
					.map((a) => {
						const t = ((a + 22 * step) * Math.PI) / 180;
						return `M${(x + Math.cos(t) * r0).toFixed(1)} ${(y + Math.sin(t) * r0).toFixed(1)} L${(x + Math.cos(t) * r1).toFixed(1)} ${(y + Math.sin(t) * r1).toFixed(1)}`;
					})
					.join(' ')}" />`;
			}
			const [x, y, size] = s;
			return `<path class="cw-p" d="${STAR}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${size.toFixed(2)})" /><path class="cw-r" d="${STAR}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${size.toFixed(2)})" />`;
		})
		.join('');
}

// Crow V: away from the desk. The crow sits with its short legs out in front and idles. Two oak
// leaves drift down the way falling leaves do: in swinging arcs, fastest and flat at the bottom
// of each arc, stopping and tipping up at the ends. They are drawn in a little 3D (lying flat they
// look foreshortened, banking they show more of themselves). One lands on its head, one at its feet;
// the crow looks up, breathes in and blows them back up where they were.
const OAK = [
	['M', 0, 11],
	['Q', 4, 11, 6, 6],
	['Q', 4, 4.5, 3, 3],
	['Q', 9.5, 2, 8.5, -3],
	['Q', 5, -4, 3.5, -5],
	['Q', 8.5, -8, 5.5, -12],
	['Q', 3.5, -16.5, 0, -17],
	['Q', -3.5, -16.5, -5.5, -12],
	['Q', -8.5, -8, -3.5, -5],
	['Q', -5, -4, -8.5, -3],
	['Q', -9.5, 2, -3, 3],
	['Q', -4, 4.5, -6, 6],
	['Q', -4, 11, 0, 11],
	['Z']
];
const OAK_VEIN = [
	['M', 0, 16],
	['L', 0, -13]
];
const VIEW5 = (52 * Math.PI) / 180; // we look down on the leaves a little
// a leaf point (u across, v along) lying flat, turned by yaw about the vertical, banked by tilt
// about the view axis, then seen from a little above (an orthographic view, so curves stay curves)
function leafProj(x, y, yaw, tilt, s) {
	const cy = Math.cos(yaw),
		sy = Math.sin(yaw),
		ct = Math.cos(tilt),
		st = Math.sin(tilt);
	return ([u, v]) => {
		const X0 = (u * cy - v * sy) * s,
			Z0 = (u * sy + v * cy) * s; // flat: Y = 0
		const X = X0 * ct,
			Y = X0 * st; // bank about the depth axis
		return [x + X, y - Y * Math.cos(VIEW5) + Z0 * Math.sin(VIEW5)];
	};
}
// the crow sitting: tilt the body back about its seat, bend the head forward at the neck, squash
function makeCrowV(cfg) {
	const SIT = { ...cfg };
	function sitMap(p, k, boil) {
		const { body, head, sx, sy } = p;
		const f = ([x, y]) => {
			// a nestling: no legs, the round underside pressed flat on the ground
			if (SIT.flat && x > 60 && y > 148) y = 148 + (y - 148) * 0.35;
			const w = smooth((x - 84) / 84) * smooth((122 - y) / 40);
			let q = rotAbout([x, y], [150, 100], head * w);
			q = rotAbout(q, [110, 162], body);
			q = [110 + (q[0] - 110) * sx, 162 + (q[1] - 162) * sy];
			return [q[0] * SIT.sc + SIT.dx, q[1] * SIT.sc + SIT.dy];
		};
		return ([x, y]) => {
			const q = f([x, y]);
			return [q[0] + tremble(k * 13 + x, 1) * boil, q[1] + tremble(k * 13 + y, 2) * boil];
		};
	}
	{
		// seat the resting crow on the ground (y 196)
		SIT.dy = 0;
		const f = sitMap({ body: SIT.body, head: SIT.head, sx: 1, sy: 1 }, 0, 0);
		let low = -1e9;
		LOW_BODY.forEach(([, ...n]) => {
			for (let i = 0; i < n.length; i += 2) low = Math.max(low, f([n[i], n[i + 1]])[1]);
		});
		SIT.dy = SIT.legs ? 196 - 190 * SIT.sc : 196 - low + 3; // on its feet, or the curves sitting a bit inside their control points
	}
	// Drawings, not ticks: the drift is drawn "on twos" (each drawing held two ticks), like hand animation.
	// 0 rest; 1-9 the leaves drift down; 9 the big one lands on the beak; 10-11 a beat; 12 breathes in;
	// 13-14 blows; 13-17 the leaves fly back up; 18 rest.
	const LAND5 = 9,
		BLOW5 = 13,
		LAST5 = 18;
	// [body tilt, head bend, sx, sy, beak open]
	// relative to the rest pose: [body tilt, head bend, sx, sy, beak open]
	const B0 = SIT.body,
		H0 = SIT.head;
	const KEY5 = {
		0: [B0, H0, 1, 1, 0],
		9: [B0, H0 + 3, 1.03, 0.96, 0], // the leaf lands: the head gives a little
		10: [B0, H0, 0.995, 1.01, 0],
		11: [B0, H0, 1, 1, 0],
		12: [B0 - 4, H0 - 8, 0.97, 1.05, 0.25], // breathes in
		13: [B0 + 4, H0 + 8, 1.03, 0.95, 1.1], // blows
		14: [B0 + 4, H0 + 9, 1.03, 0.96, 1.2],
		15: [B0 + 2, H0 + 4, 1.01, 0.98, 0.6],
		16: [B0 - 1, H0 - 2, 0.99, 1.02, 0.1],
		17: [B0, H0 + 1, 1, 1, 0],
		18: [B0, H0, 1, 1, 0]
	};
	function crow5(k) {
		if (k > 0 && k < LAND5)
			return [SIT.body + Math.sin(k * 0.9) * 0.8, SIT.head + Math.sin(k * 0.9) * 1.2, 1, 1, 0];
		const ks = Object.keys(KEY5).map(Number);
		const a = ks.filter((x) => x <= k).pop(),
			b = ks.find((x) => x >= k);
		const u = a === b ? 0 : (k - a) / (b - a);
		return KEY5[a].map((v, i) => v + (KEY5[b][i] - v) * u);
	}
	const FR5 = Array.from({ length: LAST5 + 1 }, (_, k) => [k, k >= 1 && k <= LAND5 ? 2 : 1]);
	FR5[LAND5][1] = 2;
	FR5[11][1] = 4;
	FR5[12][1] = 2;
	// the spot on the upper beak where the leaf lies, in the crow drawing
	const BEAK_SPOT = [205, 43];
	function leafPlan(L, k) {
		const { land, landK, A, B, halves, yaw0, spin, side, top } = L;
		const T = 0.4;
		const atS = (s) => {
			const ph = Math.PI / 2 + halves * Math.PI * s; // starts at an end of a swing, lands at the bottom (flat)
			const x = land[0] - A * side * Math.sin(ph) * (1 - 0.35 * s);
			const base = top + B + (land[1] - top - B) * s;
			const y = base - B * Math.sin(ph) ** 2 * (1 - 0.4 * s);
			const tilt =
				-T * side * Math.sin(ph) * Math.cos(ph) * 2 * (1 - 0.3 * s) - 0.35 * side * Math.sin(ph);
			return { x, y, yaw: yaw0 + spin * s, tilt: tilt * (1 - s ** 4) };
		};
		if (k <= landK) return atS(k / landK);
		const landed = atS(1);
		if (k < BLOW5) return landed;
		const rest = atS(0);
		if (k >= LAST5 - 1) return rest;
		// blown back up: fast out, slow in, with a twirl
		const u = 1 - (1 - (k - BLOW5 + 1) / (LAST5 - BLOW5)) ** 2;
		const bump = Math.sin(u * Math.PI) * 24 * side;
		return {
			x: landed.x + (rest.x - landed.x) * u + bump,
			y: landed.y + (rest.y - landed.y) * u,
			yaw: landed.yaw + (rest.yaw + 2 * Math.PI - landed.yaw) * u,
			tilt: rest.tilt * u + Math.sin(u * Math.PI * 2) * 0.8
		};
	}
	function draw5(svg, k) {
		const [body, head, sx, sy, open] = crow5(k);
		const boil = k === 0 || k === LAST5 ? 0 : 0.3;
		const f = sitMap({ body, head, sx, sy }, k, boil);
		const fc = sitMap({ body, head, sx, sy }, k, 0);
		svg.querySelector('.b5').setAttribute('d', pathOf(lowBodyOpen(open), f, k));
		svg.querySelector('.w5').setAttribute('d', pathOf(LOW_WING, f, k));
		// on its feet: the legs of the other crows (hip follows the body, the feet stay put); a nestling has none
		svg.querySelector('.l5').setAttribute(
			'd',
			!SIT.legs
				? ''
				: LOW_LEGS.map(([hx, hy, fx0, fy0]) => {
						const h = f([hx, hy], k),
							fx = fx0 * SIT.sc + SIT.dx,
							fy = fy0 * SIT.sc + SIT.dy,
							P = (v) => v.toFixed(2);
						return `M${P(h[0])} ${P(h[1])} L${P(fx)} ${P(fy)} M${P(fx)} ${P(fy)} L${P(fx + 10)} ${P(fy + 3)} M${P(fx)} ${P(fy)} L${P(fx + 4)} ${P(fy + 6)} M${P(fx)} ${P(fy)} L${P(fx - 7)} ${P(fy + 4)}`;
					}).join(' ')
		);
		// the eye stays still: she is daydreaming, looking a little up and ahead
		const eye = fc([150, 66]);
		const e = svg.querySelector('.e5');
		e.setAttribute('cx', eye[0].toFixed(2));
		e.setAttribute('cy', eye[1].toFixed(2));
		const pu = svg.querySelector('.p5');
		pu.setAttribute('cx', (eye[0] + 1.6).toFixed(2));
		pu.setAttribute('cy', (eye[1] - 1.8).toFixed(2));
		const leaves = LEAVES5.map((L) => leafPlan(L, k));
		// once it has landed the big leaf rides on the beak (the upper half swings up as it opens)
		if (k >= LAND5 && k < BLOW5) {
			const spot = rotAbout(BEAK_SPOT, [182, 62], -15 * open);
			const q = fc(spot);
			leaves[0].x = q[0];
			leaves[0].y = q[1] - 2.5;
		}
		const tip = fc(rotAbout([214, 44], [182, 62], -15 * open)),
			puff = { 13: 1, 14: 1.4, 15: 0.8 }[k] || 0;
		svg.querySelector('.puff5').setAttribute(
			'd',
			puff
				? [-30, 0, 30]
						.map((a) => {
							const r = ((a - 40) * Math.PI) / 180,
								d0 = 6,
								l = 9 * puff;
							return `M${(tip[0] + Math.cos(r) * d0).toFixed(1)} ${(tip[1] + Math.sin(r) * d0).toFixed(1)} L${(tip[0] + Math.cos(r) * (d0 + l)).toFixed(1)} ${(tip[1] + Math.sin(r) * (d0 + l)).toFixed(1)}`;
						})
						.join(' ')
				: ''
		);
		svg.querySelector('.leaves5').innerHTML = leaves
			.map((s, i) => {
				const p = leafProj(s.x, s.y, s.yaw, s.tilt, LEAVES5[i].size);
				const wob = (q) => {
					const r = p(q);
					return boil
						? [r[0] + tremble(k * 7 + q[0] + i, 3) * 0.3, r[1] + tremble(k * 7 + q[1] + i, 4) * 0.3]
						: r;
				};
				const dd = pathOf(OAK, wob, k);
				return `<path class="cw-p" d="${dd}" /><path class="cw-r" d="${dd} ${pathOf(OAK_VEIN, wob, k)}" />`;
			})
			.join('');
	}
	const LEAVES5 = [
		{
			top: 22,
			land: [0, 0],
			landK: LAND5,
			A: 46,
			B: 12,
			halves: 2.5,
			yaw0: 0.5,
			spin: 1.2,
			side: 1,
			size: 1.6
		},
		{
			top: 92,
			land: [226, 190],
			landK: LAND5 - 1,
			A: 10,
			B: 9,
			halves: 2.5,
			yaw0: 2.2,
			spin: -1.0,
			side: -1,
			size: 1.35
		}
	];
	{
		// the big leaf lands on the beak of the crow as it is at the landing drawing
		const [body, head, sx, sy] = KEY5[LAND5];
		const q = sitMap({ body, head, sx, sy }, 0, 0)(BEAK_SPOT);
		LEAVES5[0].land = [q[0], q[1] - 2.5];
	}
	return { frames: FR5, draw: draw5 };
}
// on its feet like the other crows, just dreaming
const CROW5 = makeCrowV({ body: 0, head: -5, sc: 0.95, dx: 4, legs: true });
const FR5 = CROW5.frames,
	draw5 = CROW5.draw;

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// play the whole animation once; a new start while it runs is ignored
function player(svg, frames, drawFn) {
	let timer = 0;
	const last = frames.length - 1;
	const hold = (k) => frames[k][frames[k].length - 1];
	drawFn(svg, 0);
	return {
		play() {
			if (timer || reduceMotion()) return;
			let k = 0,
				left = hold(0);
			timer = setInterval(() => {
				if (--left > 0) return;
				k += 1;
				left = hold(k);
				drawFn(svg, k);
				if (k === last) {
					clearInterval(timer);
					timer = 0;
				}
			}, FRAME_MS);
		},
		stop() {
			clearInterval(timer);
			timer = 0;
		}
	};
}

const MOTION = {
	1: {
		frames: FRC,
		draw: drawCrawl,
		markup:
			'<defs><clipPath id="crawl-frame"><rect x="0" y="-40" width="196" height="300" /></clipPath></defs><g class="crowbody"><g class="crowflip"><g transform="rotate(-18 120 120) translate(240 0) scale(-1 1)"><use href="#low" /><circle class="cw-p" cx="150" cy="66" r="12.5" /><circle class="cw-k pupil" cx="153.3" cy="69.2" r="8.6" /></g></g></g><g clip-path="url(#crawl-frame)"><g class="wc"></g><g class="wc"></g></g><circle class="cw-r ring" cx="62" cy="192" r="22" /><path class="cw-r ray" stroke-dasharray="0.5 6.5" d="" />'
	},
	2: {
		frames: FR,
		draw: draw,
		markup:
			'<use href="#up" /><circle class="cw-p" cx="137" cy="56" r="12.5" /><circle class="cw-k pupil" cx="133.5" cy="57.5" r="8.6" /><g class="rock"><path class="cw-t" d="M-15 -8 L-3 -17 L10 -13 L16 -1 L10 12 L-4 16 L-15 8 Z" /><circle class="cw-t" cx="-3" cy="-4" r="3.2" /><circle class="cw-t" cx="6" cy="6" r="2" /></g><path class="cw-t lines" d="" /><circle class="cw-r ring" cx="-14" cy="176.5" r="22" /><path class="cw-r ray" stroke-dasharray="0.5 6.5" d="" />'
	},
	3: {
		frames: FR3,
		draw: draw3,
		markup:
			'<g transform="rotate(-18 120 120) translate(240 0) scale(-1 1)"><path class="cw-k body3" d="" /><path class="cw-c wing3" d="" /><path class="cw-l legs3" d="" /><circle class="cw-p eye3" r="12.5" /><circle class="cw-k pupil3" r="8.6" /></g><path class="cw-t marks3" d="" /><g class="key3"><circle class="cw-p" r="6" /><circle class="cw-r" r="6" /><circle class="cw-r" r="2" /><path class="cw-r" d="M0 6 L0 30 M0 30 L-6 30 M0 24 L-5 24" /></g>'
	},
	4: {
		frames: FR4,
		draw: draw4,
		markup:
			'<path class="cw-t" d="M44 194 L200 188 L202 204 L46 210 Z M44 194 q-11 1 -10 9 q1 8 12 7 M200 188 q11 0 12 7 q0 9 -10 9" /><path class="cw-t" d="M62 201 L98 199.6 M158 197 L186 195.8 M64 206.5 L150 203" /><g transform="translate(-12 -8)"><path class="cw-k body4" d="" /><path class="cw-c wing4" d="" /><path class="cw-l legs4" d="" /><circle class="cw-p eye4" r="12.5" /><circle class="cw-k pupil4" r="8.6" /></g><path class="cw-r talk4" d="" />'
	},
	5: {
		frames: FR5,
		draw: draw5,
		markup:
			'<path class="cw-k b5" d="" /><path class="cw-c w5" d="" /><path class="cw-l l5" d="" /><circle class="cw-p e5" r="9.75" /><circle class="cw-k p5" r="6.7" /><path class="cw-t puff5" d="" /><g class="leaves5"></g>'
	},
	6: {
		frames: FR6,
		draw: draw6,
		markup:
			'<g transform="translate(-26 62) scale(0.66)"><path class="cw-k b6l" d="" /><path class="cw-c w6l" d="" /><path class="cw-l l6l" d="" /><circle class="cw-p e6l" r="12.5" /><circle class="cw-k p6l" r="8.6" /></g><g transform="translate(268 50) scale(-0.72 0.72)"><path class="cw-k b6r" d="" /><path class="cw-c w6r" d="" /><path class="cw-l l6r" d="" /><circle class="cw-p e6r" r="12.5" /><circle class="cw-k p6r" r="8.6" /></g><g class="stars6"></g>'
	}
};

/**
 * Turn a chapter crow's svg into its animated version and wire it up. It starts when the crow comes
 * well into the window (in either direction), and again only after it has left; a click,
 * tap or mouse hover plays it again. Returns a function that undoes the wiring.
 * @param {SVGSVGElement} svg
 * @param {number} n
 * @returns {() => void}
 */
export function animateCrow(svg, n) {
	const m = MOTION[n];
	if (!m) return () => {};
	svg.innerHTML = m.markup;
	const p = player(svg, m.frames, m.draw);
	let armed = true;
	const check = () => {
		const r = svg.getBoundingClientRect();
		const mid = r.top + r.height / 2;
		if (r.bottom < 0 || r.top > innerHeight) armed = true;
		else if (armed && mid > innerHeight * 0.1 && mid < innerHeight * 0.85) {
			armed = false;
			p.play();
		}
	};
	const play = () => p.play();
	const hover = (e) => {
		if (e.pointerType === 'mouse') p.play();
	};
	addEventListener('scroll', check, { passive: true });
	addEventListener('resize', check);
	svg.addEventListener('click', play);
	svg.addEventListener('pointerenter', hover);
	check();
	return () => {
		p.stop();
		removeEventListener('scroll', check);
		removeEventListener('resize', check);
		svg.removeEventListener('click', play);
		svg.removeEventListener('pointerenter', hover);
	};
}
