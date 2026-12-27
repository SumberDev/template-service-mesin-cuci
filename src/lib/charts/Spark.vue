<script setup>
/** Sparkline mini. data = angka; tone = var warna. */
import { computed } from 'vue';
const props = defineProps({
	data: { type: Array, required: true },
	w: { type: Number, default: 96 },
	h: { type: Number, default: 28 },
	color: { type: String, default: 'var(--c1)' },
	label: { type: String, default: '' }
});
const pts = computed(() => {
	const d = props.data;
	const min = Math.min(...d);
	const max = Math.max(...d);
	const span = max - min || 1;
	return d.map((v, i) => [(i / (d.length - 1)) * (props.w - 4) + 2, props.h - 3 - ((v - min) / span) * (props.h - 6)]);
});
const path = computed(() => pts.value.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' '));
const last = computed(() => pts.value[pts.value.length - 1]);
</script>

<template>
	<svg :width="w" :height="h" :viewBox="`0 0 ${w} ${h}`" role="img" :aria-label="label" class="block shrink-0">
		<path :d="path" fill="none" :stroke="color" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
		<circle :cx="last[0]" :cy="last[1]" r="3" :fill="color" stroke="var(--surface)" stroke-width="2" />
	</svg>
</template>
