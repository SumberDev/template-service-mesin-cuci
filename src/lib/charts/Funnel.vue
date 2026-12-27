<script setup>
/** Funnel horizontal: batang menyempit + persentase terhadap tahap pertama. */
const props = defineProps({
	steps: { type: Array, required: true }, // [{ label, value }]
	ariaLabel: { type: String, required: true }
});
const top = () => props.steps[0].value;
</script>

<template>
	<ol class="grid gap-1.5" role="img" :aria-label="ariaLabel">
		<li v-for="(s, i) in steps" :key="s.label" class="grid grid-cols-[5.5rem_1fr_3rem] items-center gap-2 text-xs">
			<span class="truncate font-mono text-[11px] tracking-wide uppercase">{{ s.label }}</span>
			<span class="relative h-6 border-2 border-line bg-surface-2">
				<span class="absolute inset-y-0 left-0" :style="{ width: (s.value / top()) * 100 + '%', background: i === steps.length - 1 ? 'var(--c2)' : 'var(--c1)' }"></span>
			</span>
			<span class="num text-right font-bold">{{ s.value }}</span>
		</li>
	</ol>
</template>
