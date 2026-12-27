<script setup>
/** Satu kutipan besar yang bisa diganti; foto kos/laundry di samping. */
import { computed, ref } from 'vue';
import Foto from '../../lib/components/Foto.vue';
import { t, tm } from '../../lib/i18n/index.js';

const items = computed(() => tm('l.reviews.items'));
const cur = ref(0);
const it = computed(() => items.value[cur.value] ?? { quote: '', name: '', meta: '', kode: '' });
function onKey(e, i) {
	const n = items.value.length;
	if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
	cur.value = (i + (e.key === 'ArrowRight' ? 1 : n - 1)) % n;
	document.getElementById(`rev-${cur.value}`)?.focus();
}
</script>

<template>
	<section id="ulasan" class="band-c border-b-[3px] border-line py-12 sm:py-16" aria-labelledby="ulasan-title">
		<div class="mx-auto grid max-w-[88rem] gap-10 px-4 sm:px-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
			<div class="min-w-0">
				<p class="tek">{{ t('l.reviews.plate') }}</p>
				<h2 id="ulasan-title" class="sr-only">{{ t('l.reviews.title') }}</h2>
				<figure class="mt-6" aria-live="polite">
					<blockquote :key="cur" class="font-display text-[clamp(1.65rem,4.2vw,3.6rem)] leading-[1.12] font-medium tracking-[-0.02em] italic">
						&ldquo;{{ it.quote }}&rdquo;
					</blockquote>
					<figcaption class="mt-6 flex flex-wrap items-center gap-3">
						<span class="kode !border-block-c-fg !bg-transparent !text-block-c-fg">{{ it.kode }}</span>
						<span class="font-bold">{{ it.name }}</span>
						<span class="tek opacity-90">{{ it.meta }}</span>
					</figcaption>
				</figure>
				<div role="tablist" :aria-label="t('l.reviews.title')" class="mt-8 flex flex-wrap gap-2">
					<button
						v-for="(r, i) in items"
						:id="`rev-${i}`"
						:key="i"
						role="tab"
						type="button"
						:aria-selected="cur === i"
						:tabindex="cur === i ? 0 : -1"
						:class="['min-h-11 rounded-[4px] border-2 px-3 text-sm font-bold', cur === i ? 'border-block-c-fg bg-block-c-fg text-block-c' : 'border-block-c-fg/60 hover:border-block-c-fg']"
						@click="cur = i"
						@keydown="onKey($event, i)"
					>
						{{ r.name }}
					</button>
				</div>
			</div>
			<figure class="self-start">
				<div class="aspect-[4/5] overflow-hidden border-[3px] border-block-c-fg shadow-[7px_7px_0_var(--accent)]">
					<Foto n="02" :alt="t('l.reviews.photoAlt')" sizes="(min-width: 1024px) 352px, 90vw" class="object-[72%_50%]" />
				</div>
				<figcaption class="tek mt-4">{{ t('l.reviews.photoCap') }}</figcaption>
			</figure>
		</div>
	</section>
</template>
