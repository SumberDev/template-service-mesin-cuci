<script setup>
/** Daftar tarif bergaya papan harga: tab tipe mesin, baris bertitik-titik, zona transport. */
import { computed, ref } from 'vue';
import { TARIF, LANDING_TARIF, ZONES, ZONE_PRICE, MACHINE_TYPES } from '../../lib/data/mesin.js';
import { formatRupiah } from '../../lib/utils/format.js';
import { t } from '../../lib/i18n/index.js';

const type = ref('top');
const rows = computed(() =>
	LANDING_TARIF.map((k) => TARIF.find((x) => x.key === k)).filter((r) => r && r[type.value] != null)
);
const idOf = (k) => `tab-${k}`;
function onKey(e, i) {
	const n = MACHINE_TYPES.length;
	if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
	const next = (i + (e.key === 'ArrowRight' ? 1 : n - 1)) % n;
	type.value = MACHINE_TYPES[next];
	document.getElementById(idOf(MACHINE_TYPES[next]))?.focus();
}
</script>

<template>
	<section id="tarif" class="band-b border-b-[3px] border-line py-12 sm:py-16" aria-labelledby="tarif-title">
		<div class="mx-auto max-w-[88rem] px-4 sm:px-8">
			<p class="tek">{{ t('l.price.plate') }}</p>
			<h2 id="tarif-title" class="mt-3 max-w-4xl text-[clamp(2rem,5vw,4rem)] leading-[1] font-bold tracking-[-0.03em]">{{ t('l.price.title') }}</h2>

			<div class="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-8">
				<div class="sticker min-w-0">
					<div role="tablist" :aria-label="t('l.price.tabs')" class="flex border-b-[3px] border-line">
						<button
							v-for="(k, i) in MACHINE_TYPES"
							:id="idOf(k)"
							:key="k"
							role="tab"
							type="button"
							:aria-selected="type === k"
							aria-controls="tarif-panel"
							:tabindex="type === k ? 0 : -1"
							:class="['min-h-14 flex-1 px-2 text-sm font-bold sm:text-base', i < 2 ? 'border-r-[3px] border-line' : '', type === k ? 'bg-fg text-page' : 'bg-surface hover:bg-surface-2']"
							@click="type = k"
							@keydown="onKey($event, i)"
						>
							{{ t(`machine.${k}`) }}
						</button>
					</div>
					<div id="tarif-panel" role="tabpanel" :aria-labelledby="idOf(type)" class="p-4 sm:p-6">
						<ul>
							<li v-for="r in rows" :key="r.key" class="flex items-end gap-2 py-2.5">
								<span class="min-w-0 text-[15px] font-semibold sm:text-base">{{ t(`tarif.item.${r.key}`) }}</span>
								<span class="mb-1.5 min-w-4 flex-1 border-b-[3px] border-dotted border-line" aria-hidden="true"></span>
								<span class="num shrink-0 text-base font-bold sm:text-lg">{{ formatRupiah(r[type]) }}</span>
							</li>
						</ul>
						<p class="tek mt-4 border-t-[3px] border-line pt-3">{{ t('l.price.note') }}</p>
					</div>
				</div>

				<aside class="sticker h-fit self-start bg-surface" :aria-label="t('l.price.zones')">
					<h3 class="tek border-b-[3px] border-line bg-fg px-4 py-3 text-page" style="font-family: var(--font-mono); font-size: 0.75rem; font-weight: 600">{{ t('l.price.zones') }}</h3>
					<ul class="divide-y-2 divide-line-soft">
						<li v-for="z in ZONES" :key="z" class="flex items-center gap-3 px-4 py-3">
							<span class="kode !text-sm">{{ z }}</span>
							<span class="min-w-0 flex-1 text-sm">{{ t(`l.price.zone${z}`) }}</span>
							<span class="num font-bold">{{ formatRupiah(ZONE_PRICE[z]) }}</span>
						</li>
					</ul>
					<p class="border-t-[3px] border-line px-4 py-3 text-sm text-muted">{{ t('l.price.zoneNote') }}</p>
				</aside>
			</div>
		</div>
	</section>
</template>
