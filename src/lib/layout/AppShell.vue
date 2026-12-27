<script setup>
/** Kerangka dashboard: bar atas (modul) + sidebar sub-menu + konten lebar penuh. */
import { onBeforeUnmount, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import Sidebar from './Sidebar.vue';
import Navbar from './Navbar.vue';
import Breadcrumb from './Breadcrumb.vue';
import { ui } from '../stores/ui.js';
import { t } from '../i18n/index.js';

const route = useRoute();
watch(
	() => route.fullPath,
	() => ui.closeMobile()
);

/** @param {KeyboardEvent} e */
function onKey(e) {
	if (e.key === 'Escape' && ui.mobileOpen) ui.closeMobile();
}
onMounted(() => window.addEventListener('keydown', onKey));
onBeforeUnmount(() => window.removeEventListener('keydown', onKey));
</script>

<template>
	<a
		href="#main"
		class="sr-only z-[60] rounded-[4px] border-2 border-line bg-fg text-page focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-4 focus:py-2"
		>{{ t('a11y.skipToContent') }}</a
	>
	<div class="flex min-h-dvh flex-col">
		<Navbar />
		<div class="flex min-w-0 flex-1">
			<Sidebar />
			<main id="main" class="min-w-0 flex-1 px-3 py-5 sm:px-5 lg:px-6 lg:py-6">
				<Breadcrumb class="mb-3" />
				<slot />
			</main>
		</div>
	</div>
</template>
