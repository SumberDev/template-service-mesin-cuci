<script setup>
/** Logo Giman Service: stiker drum mesin cuci + nama usaha. */
import { t } from '../i18n/index.js';
import { link } from '../utils/paths.js';

defineProps({
	href: { type: String, default: () => link('/') },
	compact: { type: Boolean, default: false },
	responsive: { type: Boolean, default: false }
});
</script>

<template>
	<a :href="href" class="flex min-w-0 items-center gap-2.5 text-fg">
		<span class="grid size-10 shrink-0 place-items-center rounded-[4px] border-[3px] text-fg border-line bg-surface shadow-[3px_3px_0_var(--shadow-c)]" aria-hidden="true">
			<svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2.4">
				<circle cx="12" cy="12" r="8.5" />
				<circle cx="12" cy="12" r="4" />
				<path d="M8.5 12h7" stroke-linecap="round" />
			</svg>
		</span>
		<span :class="['flex min-w-0 flex-col leading-none', compact ? 'sr-only' : '', responsive ? 'sr-only min-[520px]:not-sr-only' : '']">
			<span class="truncate font-display text-xl font-bold tracking-tight">{{ t('brand.name') }}</span>
			<span class="tek mt-1 truncate !text-[10px]">{{ t('brand.tag') }}</span>
		</span>
	</a>
</template>
