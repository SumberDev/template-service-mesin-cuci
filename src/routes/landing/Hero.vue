<script setup>
import { ArrowDown } from '@lucide/vue';
import ThreeCanvas from '../../lib/three/ThreeCanvas.vue';
import NotaArt from './NotaArt.vue';
import Button from '../../lib/components/Button.vue';
import { t } from '../../lib/i18n/index.js';

const loadScene = () => import('../../lib/three/scenes/nota.js');
</script>

<template>
	<section class="band-a border-b-[3px] border-line" aria-labelledby="hero-title">
		<div class="mx-auto max-w-[88rem] px-4 pt-7 pb-8 sm:px-8 md:pt-10 md:pb-12">
			<p class="tek flex flex-wrap gap-x-5 gap-y-1">
				<span>{{ t('l.hero.plate') }}</span><span>{{ t('l.hero.since') }}</span>
			</p>
			<div class="mt-5 grid items-end gap-8 xl:grid-cols-[1fr_23rem] xl:gap-10">
				<h1 id="hero-title" class="font-display text-[clamp(2.9rem,9.4vw,8rem)] leading-[0.94] font-bold tracking-[-0.035em] text-fg">
					<span class="tek mb-3 block !text-xs !tracking-[0.2em] sm:!text-sm" style="font-family: var(--font-mono)">{{ t('l.hero.kicker') }}</span>
					{{ t('l.hero.h1a') }}
					<span class="relative inline-block ml-[0.1em] h-[1.14em] w-[1em] align-[-0.16em]" aria-hidden="true">
						<span class="absolute top-[-8%] left-[-5%] h-[190%] w-[200%]">
							<ThreeCanvas :load="loadScene" :label="t('l.hero.visual')" :delay="2500" class="size-full">
								<template #fallback><NotaArt /></template>
							</ThreeCanvas>
						</span>
					</span>
					{{ t('l.hero.h1b') }}
				</h1>
				<div class="sticker max-w-xl p-4 sm:p-5 xl:max-w-none" style="animation-delay: 0.12s">
					<p class="text-[15px] leading-relaxed sm:text-base">{{ t('l.hero.lead') }}</p>
					<div class="mt-4 flex flex-wrap gap-3">
						<Button href="#panggil" variant="ink" size="lg">{{ t('l.hero.cta') }}</Button>
						<Button href="#tarif" variant="outline" size="lg">{{ t('l.hero.cta2') }} <ArrowDown class="size-4" aria-hidden="true" /></Button>
					</div>
				</div>
			</div>
		</div>
		<ul class="tek flex flex-wrap border-t-[3px] border-line">
			<li v-for="k in ['hours', 'check', 'warranty']" :key="k" class="min-w-0 flex-1 basis-56 border-b-2 border-line-soft px-4 py-3 sm:px-8 [&:not(:last-child)]:sm:border-r-[3px] [&:not(:last-child)]:sm:border-r-line">
				{{ t(`l.hero.strip.${k}`) }}
			</li>
		</ul>
	</section>
</template>
