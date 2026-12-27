<script setup>
/** Lencana status berbingkai. <Badge tone="success">{{ t('status.selesai') }}</Badge> */
defineProps({
	/** @type {import('vue').PropType<'neutral'|'primary'|'accent'|'success'|'warning'|'danger'|'info'>} */
	tone: { type: String, default: 'neutral' },
	dot: { type: Boolean, default: false }
});

const tones = {
	neutral: 'bg-surface-2 text-fg',
	primary: 'bg-primary-soft text-primary-soft-fg',
	accent: 'bg-accent text-accent-fg',
	success: 'bg-ok-soft text-ok',
	warning: 'bg-warn-soft text-warn',
	danger: 'bg-bad-soft text-bad',
	info: 'bg-info-soft text-info'
};
</script>

<template>
	<span
		:class="[
			'inline-flex items-center gap-1.5 rounded-[3px] border-2 border-line px-2 py-0.5 font-mono text-[11px] font-bold tracking-wider whitespace-nowrap uppercase',
			tones[tone] ?? tones.neutral
		]"
	>
		<span v-if="dot" class="size-1.5 bg-current" aria-hidden="true"></span>
		<slot />
	</span>
</template>
