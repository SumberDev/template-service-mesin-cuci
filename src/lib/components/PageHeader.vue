<script setup>
/** Judul halaman dashboard: kode + judul pendek + aksi. Tanpa paragraf. */
defineProps({
	title: { type: String, required: true },
	tag: { type: String, default: undefined }
});
</script>

<template>
	<div class="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
		<div class="flex min-w-0 items-center gap-3">
			<span v-if="tag" class="kode !text-sm">{{ tag }}</span>
			<h1 class="text-3xl leading-none font-bold tracking-tight text-fg sm:text-4xl">{{ title }}</h1>
		</div>
		<div v-if="$slots.actions" class="flex flex-wrap items-center gap-2"><slot name="actions" /></div>
	</div>
</template>
