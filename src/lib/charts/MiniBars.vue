<script setup>
/** Batang vertikal kecil (mis. 7 hari). */
import { computed, ref } from 'vue';
const props = defineProps({
	data: { type: Array, required: true }, // angka
	labels: { type: Array, required: true },
	color: { type: String, default: 'var(--c1)' },
	ariaLabel: { type: String, required: true }
});
const max = computed(() => Math.max(...props.data, 1));
const on = ref(-1);
</script>

<template>
	<div role="img" :aria-label="ariaLabel">
		<div class="flex h-20 items-end gap-1.5 border-b-2 border-line">
			<div v-for="(v, i) in data" :key="i" class="relative flex h-full flex-1 items-end" @pointerenter="on = i" @pointerleave="on = -1">
				<span class="block w-full rounded-t-[3px]" :style="{ height: Math.max(4, (v / max) * 100) + '%', background: color, opacity: on === -1 || on === i ? 1 : 0.55 }"></span>
				<span v-if="on === i" class="num absolute -top-5 left-1/2 -translate-x-1/2 text-[11px] font-bold">{{ v }}</span>
			</div>
		</div>
		<div class="mt-1 flex gap-1.5">
			<span v-for="(l, i) in labels" :key="i" class="flex-1 text-center font-mono text-[10px] text-muted">{{ l }}</span>
		</div>
	</div>
</template>
