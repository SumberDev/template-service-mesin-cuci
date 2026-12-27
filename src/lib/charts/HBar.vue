<script setup>
/** Bar horizontal peringkat. */
import { computed } from 'vue';
const props = defineProps({
	items: { type: Array, required: true }, // [{ label, value, display? }]
	color: { type: String, default: 'var(--c1)' },
	ariaLabel: { type: String, required: true }
});
const max = computed(() => Math.max(...props.items.map((i) => i.value), 1));
</script>

<template>
	<ul class="grid gap-2" role="img" :aria-label="ariaLabel">
		<li v-for="it in items" :key="it.label" class="grid grid-cols-[minmax(0,7rem)_1fr_auto] items-center gap-2 text-xs sm:grid-cols-[minmax(0,8rem)_1fr_auto]">
			<span class="truncate">{{ it.label }}</span>
			<span class="h-4 bg-surface-2"><span class="block h-full" :style="{ width: (it.value / max) * 100 + '%', background: it.color ?? color }"></span></span>
			<span class="num min-w-8 text-right font-bold">{{ it.display ?? it.value }}</span>
		</li>
	</ul>
</template>
