<script setup>
/** Jejak halaman: Beranda / Modul / Halaman. */
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { t } from '../i18n/index.js';
import { link } from '../utils/paths.js';
import { moduleFor, NAV_LABELS } from '../config/nav.js';

const route = useRoute();
const crumbs = computed(() => {
	const path = route.path.length > 1 ? route.path.replace(/\/$/, '') : route.path;
	const m = moduleFor(path);
	const out = [{ href: link('/dashboard'), label: t('nav.home') }];
	if (m.id !== 'kokpit') out.push({ href: link(m.href), label: t(m.label) });
	out.push({ label: t(NAV_LABELS[path] ?? 'nav.dashboard') });
	return out;
});
</script>

<template>
	<nav :aria-label="t('a11y.breadcrumb')" class="min-w-0">
		<ol class="flex min-w-0 flex-wrap items-center gap-1.5 font-mono text-[11px] tracking-wider uppercase">
			<li v-for="(c, i) in crumbs" :key="i" class="flex min-w-0 items-center gap-1.5">
				<span v-if="i > 0" aria-hidden="true">/</span>
				<span v-if="i === crumbs.length - 1" class="truncate font-bold" aria-current="page">{{ c.label }}</span>
				<a v-else :href="c.href" class="truncate underline-offset-2 hover:underline">{{ c.label }}</a>
			</li>
		</ol>
	</nav>
</template>
