<script setup>
/**
 * Sidebar = sub-menu modul aktif + legenda kode keluhan. Desktop: bisa disembunyikan (rel 56px). Mobile: drawer.
 * data-testid="sidebar" + data-state WAJIB dipertahankan (dipakai QA).
 */
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { X } from '@lucide/vue';
import { moduleFor } from '../config/nav.js';
import { KODE } from '../data/mesin.js';
import { ui } from '../stores/ui.js';
import { t } from '../i18n/index.js';
import { link } from '../utils/paths.js';

const route = useRoute();
const current = computed(() => (route.path.length > 1 ? route.path.replace(/\/$/, '') : route.path));
const mod = computed(() => moduleFor(current.value));
const counts = { E11: 15, E21: 22, E31: 34, E41: 8, E51: 19, E61: 12 };
</script>

<template>
	<button
		v-if="ui.mobileOpen && !ui.desktop"
		type="button"
		class="fixed inset-0 z-40 bg-black/60 lg:hidden"
		:aria-label="t('a11y.closeMenu')"
		@click="ui.closeMobile()"
	></button>

	<aside
		id="app-sidebar"
		data-testid="sidebar"
		:data-state="ui.sidebarState"
		:inert="!ui.desktop && !ui.mobileOpen"
		:aria-label="t('a11y.sidebar')"
		:class="[
			'fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r-[3px] border-line bg-surface transition-[translate,width] duration-200 ease-out',
			ui.mobileOpen ? 'translate-x-0 shadow-[8px_0_0_var(--shadow-c)]' : '-translate-x-full',
			'lg:sticky lg:top-[4.25rem] lg:z-20 lg:h-[calc(100dvh-4.25rem)] lg:w-60 lg:shrink-0 lg:translate-x-0 lg:shadow-none lg:sidebar-collapsed:w-16'
		]"
	>
		<div class="flex h-14 shrink-0 items-center justify-between gap-2 border-b-[3px] border-line px-4 lg:hidden">
			<span class="tek">{{ t(mod.label) }}</span>
			<button type="button" class="grid size-10 place-items-center rounded-[4px] border-2 border-line" :aria-label="t('a11y.closeMenu')" @click="ui.closeMobile()">
				<X class="size-5" aria-hidden="true" />
			</button>
		</div>

		<nav class="px-3 pt-4 lg:sidebar-collapsed:px-2" :aria-label="t(mod.label)">
			<p class="tek mb-2 px-1 text-muted lg:sidebar-collapsed:sr-only">{{ t(mod.label) }}</p>
			<ul class="grid grid-cols-1 gap-1.5">
				<li v-for="item in mod.items" :key="item.href">
					<a
						:href="link(item.href)"
						:title="t(item.label)"
						:aria-current="current === item.href ? 'page' : undefined"
						:class="[
							'flex h-11 items-center gap-3 rounded-[4px] border-2 px-3 text-sm font-bold transition lg:sidebar-collapsed:justify-center lg:sidebar-collapsed:px-0',
							current === item.href ? 'border-line bg-primary text-primary-fg shadow-[3px_3px_0_var(--shadow-c)]' : 'border-transparent text-fg hover:border-line hover:bg-surface-2'
						]"
					>
						<component :is="item.icon" class="size-[18px] shrink-0" aria-hidden="true" />
						<span class="min-w-0 flex-1 truncate lg:sidebar-collapsed:sr-only">{{ t(item.label) }}</span>
					</a>
				</li>
			</ul>
		</nav>

		<section class="mt-6 min-h-0 flex-1 overflow-y-auto px-3 pb-4 lg:sidebar-collapsed:hidden" :aria-label="t('kode.title')">
			<p class="tek mb-2 border-t-[3px] border-line px-1 pt-4 text-muted">{{ t('kode.title') }}</p>
			<ul class="grid gap-1.5">
				<li v-for="k in KODE" :key="k" class="flex items-center gap-2 text-xs">
					<span class="kode">{{ k }}</span>
					<span class="min-w-0 flex-1 truncate">{{ t(`kode.${k}`) }}</span>
					<span class="num font-bold">{{ counts[k] }}</span>
				</li>
			</ul>
		</section>
	</aside>
</template>
