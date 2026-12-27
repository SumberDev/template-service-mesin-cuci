<script setup>
import { LogIn } from '@lucide/vue';
import Logo from '../../lib/layout/Logo.vue';
import ThemeToggle from '../../lib/layout/ThemeToggle.vue';
import LangToggle from '../../lib/layout/LangToggle.vue';
import Button from '../../lib/components/Button.vue';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';

const links = [
	['#janji', 'l.nav.promise'],
	['#tarif', 'l.nav.price'],
	['#ulasan', 'l.nav.reviews'],
	['#lokasi', 'l.nav.location'],
	['#tanya', 'l.nav.faq']
];
</script>

<template>
	<header class="sticky top-0 z-40 border-b-[3px] border-line bg-page">
		<div class="mx-auto flex h-[4.25rem] max-w-[88rem] items-center gap-2 px-3 sm:gap-3 sm:px-8">
			<Logo responsive class="mr-auto" />
			<nav :aria-label="t('a11y.mainNav')" class="hidden xl:block">
				<ul class="flex items-center gap-1">
					<li v-for="[href, key] in links" :key="href">
						<a :href="href" class="tek inline-flex h-11 items-center px-3 hover:underline hover:decoration-2 hover:underline-offset-4">{{ t(key) }}</a>
					</li>
				</ul>
			</nav>
			<LangToggle />
			<ThemeToggle />
			<Button href="#panggil" variant="primary" size="md" class="!px-3 sm:!px-4">
				<span class="sm:hidden">{{ t('l.nav.ctaShort') }}</span><span class="hidden sm:inline">{{ t('l.nav.cta') }}</span>
			</Button>
			<a
				:href="link('/login')"
				class="grid size-11 shrink-0 place-items-center rounded-[4px] text-fg hover:bg-surface-2 md:w-auto md:grid-flow-col md:gap-1.5 md:px-2 md:text-xs md:font-bold"
				:aria-label="t('l.nav.staff')"
			>
				<LogIn class="size-[18px]" aria-hidden="true" /><span class="tek hidden md:inline">{{ t('l.nav.staff') }}</span>
			</a>
		</div>
	</header>
</template>
