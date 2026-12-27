<script setup>
import { computed } from 'vue';
import { Phone, MapPin } from '@lucide/vue';
import Peta from './Peta.vue';
import { t, tm } from '../../lib/i18n/index.js';

const hours = computed(() => tm('l.loc.hours'));
const team = computed(() => tm('l.loc.team'));
</script>

<template>
	<section id="lokasi" class="border-b-[3px] border-line py-12 sm:py-16" aria-labelledby="lokasi-title">
		<div class="mx-auto max-w-[88rem] px-4 sm:px-8">
			<p class="tek">{{ t('l.loc.plate') }}</p>
			<h2 id="lokasi-title" class="mt-3 max-w-3xl text-[clamp(2rem,5vw,4rem)] leading-[1] font-bold tracking-[-0.03em]">{{ t('l.loc.title') }}</h2>
			<div class="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8">
				<div class="sticker overflow-hidden lg:col-span-7"><Peta /></div>
				<div class="grid content-start gap-6 lg:col-span-5">
					<address class="sticker p-4 not-italic sm:p-5">
						<p class="flex gap-3"><MapPin class="mt-1 size-5 shrink-0" aria-hidden="true" /><span class="font-semibold">{{ t('l.loc.address') }}</span></p>
						<p class="mt-3 flex gap-3"><Phone class="mt-0.5 size-5 shrink-0" aria-hidden="true" /><span class="num font-semibold">0812-3300-2811</span></p>
					</address>
					<div class="sticker">
						<h3 class="tek border-b-[3px] border-line bg-block-a px-4 py-2.5" style="font-family: var(--font-mono); font-size: 0.75rem; font-weight: 600">{{ t('l.loc.hoursTitle') }}</h3>
						<ul class="divide-y-2 divide-line-soft text-sm">
							<li v-for="(h, i) in hours" :key="i" class="flex justify-between gap-4 px-4 py-2" :class="h.closed ? 'text-muted' : ''">
								<span>{{ h.day }}</span><span class="num font-semibold">{{ h.time }}</span>
							</li>
						</ul>
					</div>
				</div>
			</div>
			<ul class="mt-8 grid gap-4 md:grid-cols-3">
				<li v-for="(p, i) in team" :key="i" class="sticker-sm flex items-center gap-4 p-4">
					<span class="grid size-12 shrink-0 place-items-center border-2 border-line bg-block-a font-display text-lg font-bold" aria-hidden="true">{{ p.name.split(' ').map((x) => x[0]).slice(0, 2).join('') }}</span>
					<div class="min-w-0"><p class="font-bold">{{ p.name }}</p><p class="text-sm text-muted">{{ p.role }}</p></div>
				</li>
			</ul>
		</div>
	</section>
</template>
