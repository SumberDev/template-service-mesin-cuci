<script setup>
import { reactive } from 'vue';
import PageHeader from '../../lib/components/PageHeader.vue';
import Card from '../../lib/components/Card.vue';
import Input from '../../lib/components/Input.vue';
import Textarea from '../../lib/components/Textarea.vue';
import Switch from '../../lib/components/Switch.vue';
import Button from '../../lib/components/Button.vue';
import { toast } from '../../lib/stores/toast.js';
import { t } from '../../lib/i18n/index.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('nav.settings')} · ${t('brand.name')}`);
const f = reactive({ name: 'Giman Service', phone: '0812-3300-2811', address: 'Jl. Gajahmungkur Raya No. 28, Semarang', open: '07.30', close: '17.00', note: 'Cek Rp 50.000, dipotong bila lanjut servis.' });
const n = reactive({ newOrder: true, lowStock: true, warranty: false, daily: true });
const err = reactive({ name: '' });
function save() {
	err.name = f.name.trim().length >= 3 ? '' : t('validation.required');
	if (!err.name) toast.success(t('toast.saved'));
}
</script>

<template>
	<PageHeader :title="t('nav.settings')" tag="S" />
	<form class="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]" novalidate @submit.prevent="save">
		<Card :title="t('settings.profile')" tag="S1">
			<div class="grid gap-4 sm:grid-cols-2">
				<Input v-model="f.name" :label="t('settings.bizName')" :error="err.name" required />
				<Input v-model="f.phone" :label="t('form.phone')" inputmode="tel" />
				<Input v-model="f.address" :label="t('form.address')" class="sm:col-span-2" />
				<Input v-model="f.open" :label="t('settings.open')" />
				<Input v-model="f.close" :label="t('settings.close')" />
				<Textarea v-model="f.note" :label="t('settings.note')" class="sm:col-span-2" />
			</div>
		</Card>
		<Card :title="t('settings.notify')" tag="S2">
			<div class="divide-y-2 divide-line-soft">
				<Switch v-model="n.newOrder" :label="t('settings.n.newOrder')" />
				<Switch v-model="n.lowStock" :label="t('settings.n.lowStock')" />
				<Switch v-model="n.warranty" :label="t('settings.n.warranty')" />
				<Switch v-model="n.daily" :label="t('settings.n.daily')" />
			</div>
		</Card>
		<div class="lg:col-span-2"><Button type="submit" variant="ink" size="lg">{{ t('action.saveChanges') }}</Button></div>
	</form>
</template>
