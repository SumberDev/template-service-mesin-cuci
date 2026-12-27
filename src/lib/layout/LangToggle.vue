<script setup>
/** Tombol ID/EN. data-testid="lang-toggle" WAJIB dipertahankan (dipakai QA). */
import { i18n, t } from '../i18n/index.js';
</script>

<template>
	<button
		type="button"
		data-testid="lang-toggle"
		class="inline-flex h-11 min-w-11 shrink-0 items-center justify-center rounded-[4px] border-2 border-line bg-surface px-2 font-mono text-xs font-bold tracking-wider text-fg shadow-[2px_2px_0_var(--shadow-c)] transition active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
		:aria-label="t('lang.switch')"
		:title="t('lang.switch')"
		@click="i18n.toggle()"
	>
		<span :class="i18n.locale === 'id' ? 'underline decoration-2 underline-offset-4' : 'opacity-60'">ID</span>
		<span class="px-0.5 opacity-60" aria-hidden="true">/</span>
		<span :class="i18n.locale === 'en' ? 'underline decoration-2 underline-offset-4' : 'opacity-60'">EN</span>
	</button>
</template>
