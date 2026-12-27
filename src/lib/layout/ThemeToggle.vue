<script setup>
/** Tombol terang/gelap. data-testid="theme-toggle" WAJIB dipertahankan (dipakai QA). */
import { Sun, Moon } from '@lucide/vue';
import { theme } from '../stores/theme.js';
import { t } from '../i18n/index.js';
</script>

<template>
	<button
		type="button"
		data-testid="theme-toggle"
		class="grid size-11 shrink-0 place-items-center rounded-[4px] border-2 border-line bg-surface text-fg shadow-[2px_2px_0_var(--shadow-c)] transition active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
		:aria-label="theme.dark ? t('theme.toLight') : t('theme.toDark')"
		:title="theme.dark ? t('theme.toLight') : t('theme.toDark')"
		@click="theme.toggle()"
	>
		<Sun class="size-[18px] dark:hidden" aria-hidden="true" />
		<Moon class="hidden size-[18px] dark:block" aria-hidden="true" />
	</button>
</template>
