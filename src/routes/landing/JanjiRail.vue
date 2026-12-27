<script setup>
/** Rel geser horizontal: enam janji bengkel. Scroll-snap, drag mouse, panah keyboard, indikator posisi. */
import { computed, onMounted, ref } from 'vue';
import { ArrowLeft, ArrowRight } from '@lucide/vue';
import Foto from '../../lib/components/Foto.vue';
import IlloGaransi from './IlloGaransi.vue';
import IlloTes from './IlloTes.vue';
import { t, tm } from '../../lib/i18n/index.js';

const items = computed(() => tm('l.promise.items'));
const media = ['01', '03', '11', 'garansi', '10', 'tes'];
const rail = ref(null);
const idx = ref(0);
const progress = ref(0);
let drag = null;
const dragging = ref(false);

function step() {
	const el = rail.value;
	const first = el.querySelector('li');
	return first ? first.offsetWidth + 20 : 300;
}
function sync() {
	const el = rail.value;
	if (!el) return;
	const max = el.scrollWidth - el.clientWidth;
	progress.value = max > 0 ? el.scrollLeft / max : 0;
	idx.value = Math.min(items.value.length - 1, Math.round(el.scrollLeft / step()));
}
function go(dir) {
	rail.value.scrollBy({ left: dir * step(), behavior: 'smooth' });
}
function onKey(e) {
	if (e.key === 'ArrowRight') {
		e.preventDefault();
		go(1);
	} else if (e.key === 'ArrowLeft') {
		e.preventDefault();
		go(-1);
	}
}
function down(e) {
	if (e.pointerType !== 'mouse' || e.button !== 0) return;
	drag = { x: e.clientX, left: rail.value.scrollLeft, moved: false };
}
function move(e) {
	if (!drag) return;
	const dx = e.clientX - drag.x;
	if (!drag.moved && Math.abs(dx) > 5) {
		drag.moved = true;
		dragging.value = true;
		rail.value.setPointerCapture?.(e.pointerId);
	}
	if (drag.moved) rail.value.scrollLeft = drag.left - dx;
}
function up() {
	drag = null;
	dragging.value = false;
}
onMounted(sync);
const pad = (n) => String(n).padStart(2, '0');
</script>

<template>
	<section id="janji" class="border-b-[3px] border-line py-12 sm:py-16" aria-labelledby="janji-title">
		<div class="mx-auto flex max-w-[88rem] flex-wrap items-end justify-between gap-6 px-4 sm:px-8">
			<div class="max-w-3xl">
				<p class="tek">{{ t('l.promise.plate') }}</p>
				<h2 id="janji-title" class="mt-3 text-[clamp(2rem,5.2vw,4.25rem)] leading-[1] font-bold tracking-[-0.03em]">
					{{ t('l.promise.title') }} <em class="font-medium">{{ t('l.promise.titleEm') }}</em>
				</h2>
			</div>
			<div class="flex items-center gap-3">
				<p class="tek num" aria-live="polite">{{ pad(idx + 1) }} / {{ pad(items.length) }}</p>
				<button type="button" class="grid size-12 place-items-center rounded-[4px] border-[3px] border-line bg-surface shadow-[3px_3px_0_var(--shadow-c)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none" :aria-label="t('l.promise.prev')" @click="go(-1)"><ArrowLeft class="size-5" aria-hidden="true" /></button>
				<button type="button" class="grid size-12 place-items-center rounded-[4px] border-[3px] border-line bg-fg text-page shadow-[3px_3px_0_var(--shadow-c)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none" :aria-label="t('l.promise.next')" @click="go(1)"><ArrowRight class="size-5" aria-hidden="true" /></button>
			</div>
		</div>

		<div
			ref="rail"
			role="region"
			tabindex="0"
			:aria-label="t('l.promise.rail')"
			:class="['scroll-x mt-8 flex gap-5 overflow-x-auto px-4 pb-6 sm:px-8', dragging ? 'cursor-grabbing snap-none select-none' : 'cursor-grab snap-x snap-mandatory']"
			style="scroll-padding-inline: 1rem"
			@scroll.passive="sync"
			@keydown="onKey"
			@pointerdown="down"
			@pointermove="move"
			@pointerup="up"
			@pointercancel="up"
			@pointerleave="up"
		>
			<ul class="contents">
				<li v-for="(it, i) in items" :key="i" class="sticker w-[78vw] max-w-[24rem] shrink-0 snap-start overflow-hidden sm:w-[23rem]">
					<div class="relative aspect-[4/3] border-b-[3px] border-line">
						<IlloGaransi v-if="media[i] === 'garansi'" />
						<IlloTes v-else-if="media[i] === 'tes'" />
						<Foto v-else :n="media[i]" :alt="it.alt" sizes="(min-width: 640px) 368px, 78vw" draggable="false" class="pointer-events-none" />
						<span class="kode absolute top-3 left-3 !text-sm shadow-[2px_2px_0_var(--shadow-c)]">J{{ i + 1 }}</span>
					</div>
					<div class="p-4">
						<h3 class="text-[1.4rem] leading-tight font-bold tracking-tight">{{ it.title }}</h3>
						<p class="mt-2 text-sm leading-relaxed text-muted">{{ it.text }}</p>
					</div>
				</li>
			</ul>
		</div>
		<div class="mx-auto max-w-[88rem] px-4 sm:px-8" aria-hidden="true">
			<div class="h-2 border-2 border-line bg-surface"><div class="h-full bg-fg" :style="{ width: 12 + progress * 88 + '%' }"></div></div>
		</div>
	</section>
</template>
