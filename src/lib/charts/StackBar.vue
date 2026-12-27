<script setup>
/** Satu batang bertumpuk (komposisi) + legenda. */
import { computed } from 'vue';
const props = defineProps({
	data: { type: Array, required: true }, // [{ key, label, value, color }]
	ariaLabel: { type: String, required: true }
});
const total = computed(() => props.data.reduce((s, d) => s + d.value, 0) || 1);
</script>

<template>
	<div role="img" :aria-label="ariaLabel">
		<div class="flex h-7 gap-0.5 border-2 border-line bg-surface p-0.5">
			<span v-for="d in data" :key="d.key" class="h-full min-w-1" :style="{ width: (d.value / total) * 100 + '%', background: d.color }" :title="`${d.label}: ${d.value}`"></span>
		</div>
		<ul class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
			<li v-for="d in data" :key="d.key" class="flex items-center gap-1.5"><span class="size-3 border border-line" :style="{ background: d.color }"></span>{{ d.label }} <b class="num">{{ d.value }}</b></li>
		</ul>
	</div>
</template>
