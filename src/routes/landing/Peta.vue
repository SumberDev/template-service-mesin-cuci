<script setup>
/** Peta jalan sederhana (SVG buatan sendiri, fiktif) dengan penanda bengkel. */
import { t } from '../../lib/i18n/index.js';
</script>

<template>
	<svg viewBox="0 0 480 340" class="block h-auto w-full" role="img" :aria-label="t('l.loc.mapAlt')" preserveAspectRatio="xMidYMid slice">
		<rect width="480" height="340" fill="var(--surface-2)" />
		<g stroke="var(--grid)" stroke-width="1"><path v-for="i in 20" :key="i" :d="`M${i * 24} 0V340`" /><path v-for="i in 14" :key="'h' + i" :d="`M0 ${i * 24}H480`" /></g>
		<path d="M-10 250C90 230 150 120 270 110S430 70 500 20" fill="none" stroke="var(--block-b)" stroke-width="34" />
		<path d="M-10 250C90 230 150 120 270 110S430 70 500 20" fill="none" stroke="var(--line)" stroke-width="3" stroke-dasharray="14 10" />
		<path d="M200 350V150M200 150L330 150L330 350M90 350V240M330 230H500" fill="none" stroke="var(--surface)" stroke-width="20" />
		<path d="M200 350V150M200 150L330 150L330 350M90 350V240M330 230H500" fill="none" stroke="var(--line)" stroke-width="2.5" />
		<rect x="344" y="168" width="64" height="44" fill="var(--block-a)" stroke="var(--line)" stroke-width="3" />
		<rect x="40" y="60" width="90" height="60" fill="var(--block-a)" stroke="var(--line)" stroke-width="3" opacity="0.7" />
		<rect x="368" y="260" width="80" height="54" fill="var(--block-a)" stroke="var(--line)" stroke-width="3" opacity="0.7" />
		<g transform="translate(250 186)">
			<path d="M0 0l-20-34a24 24 0 1 1 40 0z" fill="var(--bad)" stroke="var(--line)" stroke-width="3" />
			<circle cx="0" cy="-42" r="9" fill="var(--surface)" stroke="var(--line)" stroke-width="3" />
		</g>
		<g font-family="ui-monospace, monospace" font-size="11" font-weight="700" letter-spacing="1.2" fill="var(--fg)">
			<rect x="270" y="148" width="132" height="26" fill="var(--surface)" stroke="var(--line)" stroke-width="3" /><text x="280" y="166" class="uppercase">{{ t('l.loc.mapPin') }}</text>
			<text x="30" y="285" transform="rotate(-12 30 285)">{{ t('l.loc.mapRoad') }}</text>
			<text x="346" y="136">{{ t('l.loc.mapRoad2') }}</text>
		</g>
	</svg>
</template>
