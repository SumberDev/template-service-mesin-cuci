<script setup>
/**
 * Modal berbasis <dialog> (fokus terkunci, Esc menutup, klik latar menutup, lapisan atas, gulir halaman terkunci).
 * <Modal v-model:open="open" :title="t('orders.add')">
 *   isi form
 *   <template #footer><Button ...>{{ t('action.save') }}</Button></template>
 * </Modal>
 */
import { ref, useId, watch, onMounted } from 'vue';
import { X } from '@lucide/vue';
import { t } from '../i18n/index.js';

const open = defineModel('open', { type: Boolean, default: false });
defineProps({
	title: { type: String, required: true },
	description: { type: String, default: undefined },
	/** @type {import('vue').PropType<'sm'|'md'|'lg'>} */
	size: { type: String, default: 'md' }
});
const emit = defineEmits(['close']);

/** @type {import('vue').Ref<HTMLDialogElement | null>} */
const dialog = ref(null);
const titleId = useId();
const widths = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl' };

function sync() {
	const d = dialog.value;
	if (!d) return;
	if (open.value && !d.open) d.showModal();
	else if (!open.value && d.open) d.close();
}
onMounted(sync);
watch(open, sync, { flush: 'post' });

function onClose() {
	open.value = false;
	emit('close');
}
/** @param {MouseEvent} e */
function onClick(e) {
	if (e.target === dialog.value) open.value = false;
}
</script>

<template>
	<dialog
		ref="dialog"
		:aria-labelledby="titleId"
		:class="[
			'm-auto w-[calc(100%-1.5rem)] rounded-[4px] border-[3px] border-line bg-surface p-0 text-fg shadow-[8px_8px_0_var(--shadow-c)] backdrop:bg-black/60',
			widths[size] ?? widths.md
		]"
		@close="onClose"
		@click="onClick"
	>
		<div v-if="open" class="flex max-h-[85dvh] flex-col">
			<header class="flex items-start justify-between gap-4 border-b-[3px] border-line bg-block-a px-4 py-3">
				<div class="min-w-0">
					<h2 :id="titleId" class="text-xl leading-tight font-bold">{{ title }}</h2>
					<p v-if="description" class="tek mt-1">{{ description }}</p>
				</div>
				<button
					type="button"
					class="-mr-1 grid size-10 shrink-0 place-items-center rounded-[4px] border-2 border-line bg-surface text-fg hover:bg-surface-2"
					:aria-label="t('action.close')"
					@click="open = false"
				>
					<X class="size-4" aria-hidden="true" />
				</button>
			</header>
			<div class="overflow-y-auto px-4 py-4">
				<slot />
			</div>
			<footer v-if="$slots.footer" class="flex flex-wrap justify-end gap-2 border-t-[3px] border-line bg-surface-2 px-4 py-3">
				<slot name="footer" />
			</footer>
		</div>
	</dialog>
</template>
