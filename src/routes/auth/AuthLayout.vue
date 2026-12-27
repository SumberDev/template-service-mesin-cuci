<script setup>
/** Layout auth: bidang hijau penuh, pelat masuk di tengah. Pola "form kiri + panel kanan" sengaja tidak dipakai. */
import { ArrowLeft } from '@lucide/vue';
import Logo from '../../lib/layout/Logo.vue';
import ThemeToggle from '../../lib/layout/ThemeToggle.vue';
import LangToggle from '../../lib/layout/LangToggle.vue';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';
</script>

<template>
	<div class="band-a kertas flex min-h-dvh flex-col">
		<header class="flex items-center gap-2 border-b-[3px] border-line bg-block-a px-3 py-2 sm:px-6">
			<Logo responsive class="mr-auto" />
			<a :href="link('/')" class="inline-flex min-h-11 items-center gap-1.5 rounded-[4px] px-2 text-sm font-bold hover:bg-surface/60">
				<ArrowLeft class="size-4" aria-hidden="true" /><span class="hidden sm:inline">{{ t('auth.backToSite') }}</span><span class="sm:hidden">{{ t('auth.backShort') }}</span>
			</a>
			<LangToggle />
			<ThemeToggle />
		</header>
		<main id="main" class="grid flex-1 place-items-center px-3 py-8 sm:px-6">
			<div class="w-full max-w-2xl"><slot /></div>
		</main>
		<p class="tek border-t-[3px] border-line px-4 py-3 text-center">{{ t('auth.demoNote') }}</p>
	</div>
</template>
