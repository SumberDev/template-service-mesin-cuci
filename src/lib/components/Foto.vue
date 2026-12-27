<script setup>
/** Foto stok dengan srcset 800/penuh, ukuran asli (cegah layout shift), dan penyesuaian mode gelap. */
import { computed } from 'vue';
import { asset } from '../utils/paths.js';

const DIM = { '01': [1280, 835, 800], '02': [1280, 853, 800], '03': [1280, 853, 800], 10: [919, 1280, 575], 11: [853, 1280, 534] };
const props = defineProps({
	n: { type: String, required: true },
	alt: { type: String, required: true },
	sizes: { type: String, default: '(min-width: 1024px) 40vw, 90vw' },
	eager: { type: Boolean, default: false }
});
const d = computed(() => DIM[props.n]);
const src = computed(() => asset(`/photos/foto-${props.n}.webp`));
const src800 = computed(() => asset(`/photos/foto-${props.n}-800.webp`));
</script>

<template>
	<img
		:src="src"
		:srcset="`${src800} ${d[2]}w, ${src} ${d[0]}w`"
		:sizes="sizes"
		:width="d[0]"
		:height="d[1]"
		:alt="alt"
		:loading="eager ? undefined : 'lazy'"
		decoding="async"
		class="size-full object-cover transition-[filter] dark:brightness-[0.78] dark:saturate-[0.9]"
	/>
</template>
