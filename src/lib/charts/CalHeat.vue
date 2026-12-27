<script setup>
/** Kalender heatmap: 12 minggu x 7 hari (kolom = minggu). */
import { computed } from 'vue';
import { heat, useTip } from './util.js';
import { ref } from 'vue';
const props = defineProps({
	data: { type: Array, required: true },
	days: { type: Array, required: true },
	tipText: { type: Function, required: true },
	ariaLabel: { type: String, required: true }
});
const { tip, show, hide } = useTip();
const host = ref(null);
const max = computed(() => Math.max(...props.data));
const weeks = computed(() => Array.from({ length: Math.ceil(props.data.length / 7) }, (_, w) => props.data.slice(w * 7, w * 7 + 7)));
</script>

<template>
	<div ref="host" class="relative" role="img" :aria-label="ariaLabel">
		<div class="flex gap-1">
			<div class="grid grid-rows-7 gap-1 pr-1 font-mono text-[10px] leading-none text-muted">
				<span v-for="(d, i) in days" :key="i" class="grid h-full place-items-center">{{ i % 2 === 0 ? d : '' }}</span>
			</div>
			<div v-for="(wk, wi) in weeks" :key="wi" class="grid flex-1 grid-rows-7 gap-1">
				<span
					v-for="(v, di) in wk"
					:key="di"
					class="aspect-square min-h-3 border border-line-soft"
					:style="{ background: heat(v, max) }"
					@pointerenter="show($event, tipText(wi * 7 + di, v), host)"
					@pointerleave="hide"
				></span>
			</div>
		</div>
		<div v-if="tip" class="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full border-2 border-line bg-surface px-2 py-1 font-mono text-[11px] whitespace-nowrap text-fg" :style="{ left: tip.x + 'px', top: tip.y - 8 + 'px' }">{{ tip.text }}</div>
	</div>
</template>
