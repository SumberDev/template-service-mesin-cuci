<script setup>
import LandingHeader from './landing/LandingHeader.vue';
import Hero from './landing/Hero.vue';
import JanjiRail from './landing/JanjiRail.vue';
import TarifBoard from './landing/TarifBoard.vue';
import Ulasan from './landing/Ulasan.vue';
import PanggilForm from './landing/PanggilForm.vue';
import Lokasi from './landing/Lokasi.vue';
import Faq from './landing/Faq.vue';
import Logo from '../lib/layout/Logo.vue';
import { t } from '../lib/i18n/index.js';
import { link } from '../lib/utils/paths.js';
import { useTitle } from '../lib/utils/head.js';

useTitle(() => t('meta.title'));
</script>

<template>
	<a href="#main" class="sr-only z-[60] border-2 border-line bg-fg text-page focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-4 focus:py-2">{{ t('a11y.skipToContent') }}</a>
	<LandingHeader />
	<main id="main">
		<Hero />
		<JanjiRail />
		<TarifBoard />
		<Ulasan />
		<PanggilForm />
		<Lokasi />
		<Faq />
	</main>
	<footer class="band-c">
		<div class="mx-auto grid max-w-[88rem] gap-8 px-4 py-10 sm:px-8 md:grid-cols-[1fr_auto_auto] md:gap-14">
			<div>
				<Logo class="!text-block-c-fg" />
				<p class="mt-4 max-w-xs text-sm leading-relaxed">{{ t('l.footer.about') }}</p>
			</div>
			<div class="text-sm leading-relaxed">
				<p class="tek mb-2">{{ t('l.footer.visit') }}</p>
				<p>{{ t('l.loc.address') }}</p>
				<p class="num mt-1">0812-3300-2811</p>
				<p class="mt-1">{{ t('l.footer.hours') }}</p>
			</div>
			<div class="text-sm">
				<p class="tek mb-2">{{ t('l.footer.social') }}</p>
				<p>{{ t('l.footer.insta') }}</p>
				<p>{{ t('l.footer.fb') }}</p>
				<a :href="link('/login')" class="mt-3 inline-flex min-h-11 items-center font-bold underline underline-offset-4">{{ t('l.nav.staff') }}</a>
			</div>
		</div>
		<div class="border-t-2 border-block-c-fg/40">
			<p class="tek mx-auto max-w-[88rem] px-4 py-4 sm:px-8">
				{{ t('l.footer.credit') }} <a data-i18n-ignore href="https://sumberdev.com" class="underline underline-offset-4" rel="noopener">SumberDev</a>
			</p>
		</div>
	</footer>
</template>
