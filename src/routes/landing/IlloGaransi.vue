<script setup>
/** Ilustrasi: lembar nota dengan stempel garansi 30 hari. */
import { t } from '../../lib/i18n/index.js';
</script>

<template>
	<svg viewBox="0 0 320 240" class="size-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
		<rect width="320" height="240" fill="var(--block-b)" />
		<g stroke="var(--grid)" stroke-width="1"><path v-for="i in 14" :key="i" :d="`M${i * 24} 0V240`" /><path v-for="i in 10" :key="'h' + i" :d="`M0 ${i * 24}H320`" /></g>
		<g transform="rotate(-4 160 120)">
			<rect x="82" y="26" width="156" height="190" fill="oklch(0.97 0.025 100)" stroke="var(--line)" stroke-width="4" />
			<rect x="98" y="46" width="70" height="8" fill="var(--line)" />
			<rect x="98" y="66" width="120" height="4" fill="var(--line)" opacity="0.6" />
			<rect x="98" y="80" width="104" height="4" fill="var(--line)" opacity="0.6" />
			<rect x="98" y="94" width="112" height="4" fill="var(--line)" opacity="0.6" />
			<path d="M98 120h124" stroke="var(--line)" stroke-width="3" stroke-dasharray="6 6" />
			<rect x="98" y="132" width="52" height="8" fill="var(--line)" />
			<rect x="98" y="196" width="110" height="3" fill="var(--line)" opacity="0.5" />
		</g>
		<g transform="rotate(-14 204 150)">
			<circle cx="204" cy="150" r="52" fill="var(--block-a)" stroke="var(--line)" stroke-width="5" />
			<circle cx="204" cy="150" r="42" fill="none" stroke="var(--line)" stroke-width="2" />
			<text x="204" y="150" text-anchor="middle" font-family="Lora Variable, Georgia, serif" font-size="40" font-weight="700" fill="var(--fg)">30</text>
			<text x="204" y="172" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" letter-spacing="2" fill="var(--fg)">{{ t('l.illo.day') }}</text>
		</g>
	</svg>
</template>
