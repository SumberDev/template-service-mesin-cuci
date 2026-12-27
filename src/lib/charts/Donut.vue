<script setup>
/** Donat tipis + legenda (tiap irisan punya jarak 2px dari permukaan). */
import { computed, ref } from 'vue';
const props = defineProps({
	data: { type: Array, required: true }, // [{ key, label, value, color }]
	size: { type: Number, default: 132 },
	centerValue: { type: String, default: '' },
	centerLabel: { type: String, default: '' },
	ariaLabel: { type: String, required: true }
});
const active = ref(-1);
const total = computed(() => props.data.reduce((s, d) => s + d.value, 0));
const R = 46;
const C = 2 * Math.PI * R;
const arcs = computed(() => {
	let acc = 0;
	return props.data.map((d) => {
		const len = (d.value / total.value) * C;
		const a = { dash: `${Math.max(0, len - 2.5)} ${C}`, off: -acc };
		acc += len;
		return a;
	});
});
</script>

<template>
	<div class="flex flex-wrap items-center gap-4">
		<div class="relative shrink-0" :style="{ width: size + 'px', height: size + 'px' }">
			<svg viewBox="0 0 120 120" :width="size" :height="size" role="img" :aria-label="ariaLabel" class="-rotate-90">
				<circle cx="60" cy="60" :r="R" fill="none" stroke="var(--surface-2)" stroke-width="16" />
				<circle
					v-for="(d, i) in data"
					:key="d.key"
					cx="60"
					cy="60"
					:r="R"
					fill="none"
					:stroke="d.color"
					:stroke-width="active === i ? 20 : 16"
					:stroke-dasharray="arcs[i].dash"
					:stroke-dashoffset="arcs[i].off"
					@pointerenter="active = i"
					@pointerleave="active = -1"
				/>
			</svg>
			<div class="pointer-events-none absolute inset-0 grid place-content-center text-center">
				<span :class="['num leading-none font-bold', size < 110 ? 'text-sm' : 'text-xl']">{{ active >= 0 ? data[active].value : centerValue }}</span>
				<span class="tek mt-1 !text-[10px]">{{ active >= 0 ? data[active].label : centerLabel }}</span>
			</div>
		</div>
		<ul class="grid min-w-0 flex-1 gap-1 text-xs" style="min-width: 8rem">
			<li v-for="(d, i) in data" :key="d.key" class="flex items-center gap-2" @pointerenter="active = i" @pointerleave="active = -1">
				<span class="size-3 shrink-0 border border-line" :style="{ background: d.color }"></span>
				<span class="min-w-0 flex-1 truncate">{{ d.label }}</span>
				<span class="num font-bold">{{ d.value }}</span>
			</li>
		</ul>
	</div>
</template>
