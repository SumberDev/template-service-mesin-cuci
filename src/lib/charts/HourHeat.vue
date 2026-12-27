<script setup>
/** Heatmap hari x jam. */
import { computed, ref } from 'vue';
import { heat, useTip } from './util.js';
const props = defineProps({
	data: { type: Array, required: true },
	days: { type: Array, required: true },
	hours: { type: Array, required: true },
	tipText: { type: Function, required: true },
	ariaLabel: { type: String, required: true }
});
const { tip, show, hide } = useTip();
const host = ref(null);
const max = computed(() => Math.max(...props.data.flat()));
</script>

<template>
	<div ref="host" class="relative" role="img" :aria-label="ariaLabel">
		<div class="grid gap-1" :style="{ gridTemplateColumns: `1.6rem repeat(${hours.length}, minmax(0, 1fr))` }">
			<span></span>
			<span v-for="h in hours" :key="h" class="text-center font-mono text-[10px] text-muted">{{ h }}</span>
			<template v-for="(row, di) in data" :key="di">
				<span class="self-center font-mono text-[10px] text-muted">{{ days[di] }}</span>
				<span
					v-for="(v, hi) in row"
					:key="hi"
					class="h-6 border border-line-soft"
					:style="{ background: heat(v, max) }"
					@pointerenter="show($event, tipText(di, hi, v), host)"
					@pointerleave="hide"
				></span>
			</template>
		</div>
		<div v-if="tip" class="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full border-2 border-line bg-surface px-2 py-1 font-mono text-[11px] whitespace-nowrap text-fg" :style="{ left: tip.x + 'px', top: tip.y - 8 + 'px' }">{{ tip.text }}</div>
	</div>
</template>
