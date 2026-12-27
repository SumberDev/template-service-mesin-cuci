<script setup>
/**
 * Kursor cair: jejak warna lembut mengikuti kursor (Canvas 2D). Hanya di panel dekoratif tanpa teks kecil.
 * Reduced motion dan layar sentuh: gambar statis. Berhenti saat tidak terlihat atau tidak ada jejak.
 */
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { theme } from '../../lib/stores/theme.js';
import { cssToHex } from '../../lib/three/colors.js';

const cv = ref(null);
const box = ref(null);
let cleanup = () => {};
let repaint = () => {};

const css = (name, fb) => {
	const hex = cssToHex(getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fb);
	return `#${hex.toString(16).padStart(6, '0')}`;
};

onMounted(() => {
	const canvas = cv.value;
	const host = box.value;
	const ctx = canvas.getContext('2d');
	const interactive = !window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.matchMedia('(pointer: fine)').matches;
	let w = 0;
	let h = 0;
	let dpr = 1;
	let colors = [];
	let bg = '#222';
	/** @type {{x:number,y:number,r:number,life:number,c:number}[]} */
	let pts = [];
	let raf = 0;
	let visible = true;
	let seq = 0;

	const readColors = () => {
		bg = css('--block-c', '#26301f');
		colors = [css('--block-a', '#a6d44a'), css('--block-b', '#e8b080'), css('--accent', '#c8a070'), css('--c5', '#b5e070')];
	};
	const blob = (x, y, r, color, a) => {
		const g = ctx.createRadialGradient(x, y, 0, x, y, r);
		g.addColorStop(0, color);
		g.addColorStop(1, 'transparent');
		ctx.globalAlpha = a;
		ctx.fillStyle = g;
		ctx.beginPath();
		ctx.arc(x, y, r, 0, Math.PI * 2);
		ctx.fill();
	};
	const draw = () => {
		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.globalAlpha = 1;
		ctx.fillStyle = bg;
		ctx.fillRect(0, 0, w, h);
		// dasar statis: tiga bercak lembut
		blob(w * 0.25, h * 0.7, Math.max(w, h) * 0.5, colors[0], 0.9);
		blob(w * 0.75, h * 0.3, Math.max(w, h) * 0.45, colors[1], 0.85);
		blob(w * 0.55, h * 0.8, Math.max(w, h) * 0.35, colors[2], 0.6);
		for (const p of pts) blob(p.x, p.y, p.r, colors[p.c], Math.min(0.95, p.life * 0.95));
		ctx.globalAlpha = 1;
	};
	const loop = () => {
		raf = 0;
		pts = pts.map((p) => ({ ...p, life: p.life - 0.018, r: p.r + 0.6 })).filter((p) => p.life > 0);
		draw();
		if (pts.length && visible) raf = requestAnimationFrame(loop);
	};
	const resize = () => {
		dpr = Math.min(window.devicePixelRatio || 1, 1.5);
		w = host.clientWidth;
		h = host.clientHeight;
		canvas.width = Math.round(w * dpr);
		canvas.height = Math.round(h * dpr);
		draw();
	};
	const onMove = (e) => {
		const r = host.getBoundingClientRect();
		const last = pts[pts.length - 1];
		const x = e.clientX - r.left;
		const y = e.clientY - r.top;
		if (last && Math.hypot(last.x - x, last.y - y) < 14) return;
		pts.push({ x, y, r: 54 + (seq % 3) * 10, life: 1, c: seq++ % colors.length });
		if (pts.length > 48) pts.shift();
		if (!raf) raf = requestAnimationFrame(loop);
	};

	readColors();
	resize();
	repaint = () => {
		readColors();
		draw();
	};
	const ro = new ResizeObserver(resize);
	ro.observe(host);
	const io = new IntersectionObserver(([en]) => {
		visible = en.isIntersecting;
		if (visible && pts.length && !raf) raf = requestAnimationFrame(loop);
	});
	io.observe(host);
	if (interactive) host.addEventListener('pointermove', onMove, { passive: true });
	cleanup = () => {
		cancelAnimationFrame(raf);
		ro.disconnect();
		io.disconnect();
		host.removeEventListener('pointermove', onMove);
	};
});
watch(
	() => theme.dark,
	() => setTimeout(() => repaint(), 30)
);
onBeforeUnmount(() => cleanup());
</script>

<template>
	<div ref="box" class="relative overflow-hidden">
		<canvas ref="cv" class="absolute inset-0 size-full" aria-hidden="true"></canvas>
		<slot />
	</div>
</template>
