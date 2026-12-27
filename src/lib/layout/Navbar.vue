<script setup>
/** Bar atas dashboard: modul utama sebagai tab. data-testid="sidebar-toggle" WAJIB dipertahankan (dipakai QA). */
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { Menu, PanelLeftClose, PanelLeftOpen, LogOut } from '@lucide/vue';
import Logo from './Logo.vue';
import ThemeToggle from './ThemeToggle.vue';
import LangToggle from './LangToggle.vue';
import { MODULES, moduleFor } from '../config/nav.js';
import { ui } from '../stores/ui.js';
import { t } from '../i18n/index.js';
import { link } from '../utils/paths.js';

const route = useRoute();
const active = computed(() => moduleFor(route.path).id);
</script>

<template>
	<header class="sticky top-0 z-30 flex flex-wrap items-center gap-x-2 gap-y-1.5 border-b-[3px] border-line bg-block-a px-3 pt-2 pb-2 sm:px-4 lg:flex-nowrap lg:gap-x-4 lg:py-2">
		<button
			type="button"
			data-testid="sidebar-toggle"
			class="grid size-11 shrink-0 place-items-center rounded-[4px] border-2 border-line bg-surface text-fg shadow-[2px_2px_0_var(--shadow-c)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
			aria-controls="app-sidebar"
			:aria-expanded="ui.desktop ? !ui.collapsed : ui.mobileOpen"
			:aria-label="t('a11y.toggleSidebar')"
			@click="ui.toggleSidebar()"
		>
			<Menu class="size-5 lg:hidden" aria-hidden="true" />
			<PanelLeftClose class="hidden size-5 lg:block lg:sidebar-collapsed:hidden" aria-hidden="true" />
			<PanelLeftOpen class="hidden size-5 lg:sidebar-collapsed:block" aria-hidden="true" />
		</button>

		<Logo responsive :href="link('/dashboard')" class="mr-auto lg:mr-0" />

		<nav :aria-label="t('a11y.mainNav')" class="scroll-x order-last -mx-3 w-[calc(100%+1.5rem)] overflow-x-auto px-3 lg:order-none lg:mx-0 lg:w-auto lg:flex-1 lg:overflow-visible lg:px-0">
			<ul class="flex w-max gap-1.5 pb-1 lg:pb-0">
				<li v-for="m in MODULES" :key="m.id">
					<a
						:href="link(m.href)"
						:aria-current="active === m.id ? 'page' : undefined"
						:class="[
							'flex h-11 items-center gap-2 rounded-[4px] border-2 px-3 text-sm font-bold whitespace-nowrap transition',
							active === m.id ? 'border-line bg-fg text-page shadow-[3px_3px_0_var(--shadow-c)]' : 'border-transparent text-fg hover:border-line hover:bg-surface'
						]"
					>
						<component :is="m.icon" class="size-4" aria-hidden="true" />{{ t(m.label) }}
					</a>
				</li>
			</ul>
		</nav>

		<div class="flex shrink-0 items-center gap-1.5">
			<LangToggle />
			<ThemeToggle />
			<a
				:href="link('/login')"
				class="grid size-11 place-items-center rounded-[4px] border-2 border-line bg-surface text-fg shadow-[2px_2px_0_var(--shadow-c)] sm:w-auto sm:grid-flow-col sm:gap-2 sm:px-3 sm:text-sm sm:font-bold"
				:aria-label="t('navbar.logout')"
			>
				<LogOut class="size-[18px]" aria-hidden="true" /><span class="hidden sm:inline">{{ t('navbar.logout') }}</span>
			</a>
		</div>
	</header>
</template>
