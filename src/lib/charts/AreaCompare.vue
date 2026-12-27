<script setup>
/** Area/garis dengan pembanding periode lalu + crosshair tooltip. */
import { computed, ref } from 'vue';
import { useWidth, useTip } from './util.js';
import { formatRupiahShort, formatRupiah } from '../utils/format.js';

const props = defineProps({
	data: { type: Array, required: true },
	prev: { type: Array, required: true },
	labels: { type: Array, required: true },
	nowLabel: { type: String, required: true },
	prevLabel: { type: String, required: true },
	ariaLabel: { type: String, required: true },
	h: { type: Number, default: 230 }
});
const { el, width } = useWidth(600);
const { tip, show, hide } = useTip();
const hover = ref(-1);
const pad = { l: 58, r: 10, t: 12, b: 24 };
const max = computed(() => {
	const m = Math.max(...props.data, ...props.prev);
	const step = 500000;
	return Math.ceil(m / step) * step;
});
const iw = computed(() => width.value - pad.l - pad.r);
const ih = computed(() => props.h - pad.t - pad.b);
const x = (i) => pad.l + (i / (props.data.length - 1)) * iw.value;
const y = (v) => pad.t + ih.value - (v / max.value) * ih.value;
const line = (arr) => arr.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
const area = computed(() => `${line(props.data)} L${x(props.data.length - 1)} ${y(0)} L${x(0)} ${y(0)} Z`);
const ticks = computed(() => [0, 0.25, 0.5, 0.75, 1].map((f) => f * max.value));
const xticks = computed(() => props.labels.map((l, i) => ({ l, i })).filter(({ i }) => (i % (width.value < 480 ? 10 : 5) === 0 && i < props.labels.length - 4) || i === props.labels.length - 1));
function onMove(e) {
	const r = e.currentTarget.getBoundingClientRect();
	const f = (e.clientX - r.left - pad.l) / iw.value;
	const i = Math.max(0, Math.min(props.data.length - 1, Math.round(f * (props.data.length - 1))));
	hover.value = i;
	show({ clientX: r.left + x(i), clientY: r.top + y(props.data[i]) }, `${props.labels[i]}\n${props.nowLabel}: ${formatRupiah(props.data[i])}\n${props.prevLabel}: ${formatRupiah(props.prev[i])}`, e.currentTarget.parentElement);
}
function onLeave() {
	hover.value = -1;
	hide();
}
</script>

<template>
	<div ref="el" class="relative w-full">
		<svg :width="width" :height="h" role="img" :aria-label="ariaLabel" class="block touch-pan-y" @pointermove="onMove" @pointerleave="onLeave">
			<g v-for="v in ticks" :key="v">
				<line :x1="pad.l" :x2="width - pad.r" :y1="y(v)" :y2="y(v)" stroke="var(--grid)" stroke-width="1" />
				<text :x="pad.l - 6" :y="y(v) + 4" text-anchor="end" font-size="10" font-family="var(--font-mono)" fill="var(--muted)">{{ formatRupiahShort(v) }}</text>
			</g>
			<path :d="area" fill="var(--c1)" opacity="0.16" />
			<path :d="line(prev)" fill="none" stroke="var(--c3)" stroke-width="2" stroke-dasharray="5 4" />
			<path :d="line(data)" fill="none" stroke="var(--c1)" stroke-width="2.5" stroke-linejoin="round" />
			<text v-for="t in xticks" :key="t.i" :x="x(t.i)" :y="h - 6" :text-anchor="t.i === labels.length - 1 ? 'end' : t.i === 0 ? 'start' : 'middle'" font-size="10" font-family="var(--font-mono)" fill="var(--muted)">{{ t.l }}</text>
			<g v-if="hover >= 0">
				<line :x1="x(hover)" :x2="x(hover)" :y1="pad.t" :y2="y(0)" stroke="var(--fg)" stroke-width="1" stroke-dasharray="3 3" />
				<circle :cx="x(hover)" :cy="y(data[hover])" r="5" fill="var(--c1)" stroke="var(--surface)" stroke-width="2" />
				<circle :cx="x(hover)" :cy="y(prev[hover])" r="4" fill="var(--c3)" stroke="var(--surface)" stroke-width="2" />
			</g>
		</svg>
		<div v-if="tip" class="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full border-2 border-line bg-surface px-2 py-1 font-mono text-[11px] whitespace-pre text-fg" :style="{ left: tip.x + 'px', top: tip.y - 10 + 'px' }">{{ tip.text }}</div>
	</div>
</template>
