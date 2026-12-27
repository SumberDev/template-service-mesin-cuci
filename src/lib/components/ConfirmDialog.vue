<script setup>
/** Konfirmasi hapus. <ConfirmDialog v-model:open="x" :item="nama" @confirm="hapus" /> */
import Modal from './Modal.vue';
import Button from './Button.vue';
import { t } from '../i18n/index.js';

const open = defineModel('open', { type: Boolean, default: false });
defineProps({ item: { type: String, default: '' } });
const emit = defineEmits(['confirm']);
</script>

<template>
	<Modal v-model:open="open" :title="t('confirm.deleteTitle')" size="sm">
		<p class="text-sm leading-relaxed">{{ t('confirm.deleteText', { item }) }}</p>
		<template #footer>
			<Button variant="outline" @click="open = false">{{ t('action.cancel') }}</Button>
			<Button variant="danger" @click="emit('confirm'); open = false">{{ t('action.delete') }}</Button>
		</template>
	</Modal>
</template>
