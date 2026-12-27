<script setup>
/**
 * Panel bertepi tebal. title = label teknis singkat (1 sampai 4 kata). Tanpa deskripsi panjang.
 * <Card :title="t('nav.orders')" :tag="'E21'"><template #actions>...</template> isi </Card>
 */
defineProps({
	title: { type: String, default: undefined },
	tag: { type: String, default: undefined },
	padded: { type: Boolean, default: true },
	flat: { type: Boolean, default: false }
});
</script>

<template>
	<section :class="['min-w-0 bg-surface', flat ? 'border-[3px] border-line' : 'sticker']">
		<header v-if="title || $slots.actions" class="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-line px-4 py-2.5">
			<div class="flex min-w-0 items-center gap-2">
				<span v-if="tag" class="kode">{{ tag }}</span>
				<h2 v-if="title" class="tek !text-[12px] text-fg" style="font-family: var(--font-mono)">{{ title }}</h2>
			</div>
			<div v-if="$slots.actions" class="flex shrink-0 items-center gap-2"><slot name="actions" /></div>
		</header>
		<div :class="padded ? 'p-4' : ''">
			<slot />
		</div>
	</section>
</template>
