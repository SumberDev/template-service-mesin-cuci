<script setup>
/** Ilustrasi: drum mesin cuci berputar, panah siklus cuci, bilas, peras. */
import { t } from '../../lib/i18n/index.js';
</script>

<template>
	<svg viewBox="0 0 320 240" class="size-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
		<rect width="320" height="240" fill="var(--block-a)" />
		<g stroke="var(--grid)" stroke-width="1"><path v-for="i in 14" :key="i" :d="`M${i * 24} 0V240`" /><path v-for="i in 10" :key="'h' + i" :d="`M0 ${i * 24}H320`" /></g>
		<rect x="70" y="26" width="180" height="196" rx="6" fill="var(--surface)" stroke="var(--line)" stroke-width="5" />
		<rect x="70" y="26" width="180" height="34" fill="var(--surface-2)" stroke="var(--line)" stroke-width="5" />
		<circle cx="96" cy="43" r="6" fill="var(--line)" /><circle cx="116" cy="43" r="6" fill="var(--line)" />
		<rect x="190" y="37" width="46" height="12" fill="var(--line)" />
		<circle cx="160" cy="140" r="62" fill="var(--block-c)" stroke="var(--line)" stroke-width="6" />
		<circle cx="160" cy="140" r="48" fill="none" stroke="var(--c5)" stroke-width="4" stroke-dasharray="14 10" />
		<path d="M118 150c14 12 28-8 42 0s28 8 42-4" fill="none" stroke="var(--accent)" stroke-width="6" stroke-linecap="round" />
		<g font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="var(--fg)" letter-spacing="1.5">
			<text x="84" y="208">{{ t('l.illo.wash') }}</text><text x="140" y="208">{{ t('l.illo.rinse') }}</text><text x="198" y="208">{{ t('l.illo.spin') }}</text>
		</g>
	</svg>
</template>
