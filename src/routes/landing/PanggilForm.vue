<script setup>
/** Form panggil teknisi (demo) + panel kursor cair. */
import { computed, reactive, ref } from 'vue';
import { CircleCheck } from '@lucide/vue';
import Input from '../../lib/components/Input.vue';
import Select from '../../lib/components/Select.vue';
import Button from '../../lib/components/Button.vue';
import Modal from '../../lib/components/Modal.vue';
import FluidPanel from './FluidPanel.vue';
import { KODE, MACHINE_TYPES } from '../../lib/data/mesin.js';
import { toast } from '../../lib/stores/toast.js';
import { t } from '../../lib/i18n/index.js';

const f = reactive({ name: '', phone: '', address: '', type: 'top', kode: 'E31', slot: 'today' });
const errors = reactive({ name: '', phone: '', address: '' });
const loading = ref(false);
const done = ref(false);
const ticket = ref('');

const typeOpts = computed(() => MACHINE_TYPES.map((k) => ({ value: k, label: t(`machine.${k}`) })));
const kodeOpts = computed(() => KODE.map((k) => ({ value: k, label: `${k} ${t(`kode.${k}`)}` })));
const slotOpts = computed(() => ['today', 'tomorrow', 'saturday'].map((k) => ({ value: k, label: t(`l.form.slot.${k}`) })));

function validate() {
	errors.name = f.name.trim().length >= 3 ? '' : t('validation.required');
	errors.phone = /^08\d{8,11}$/.test(f.phone.replace(/[\s-]/g, '')) ? '' : t('validation.phone');
	errors.address = f.address.trim().length >= 8 ? '' : t('validation.required');
	return !errors.name && !errors.phone && !errors.address;
}
function submit() {
	if (!validate()) return;
	loading.value = true;
	setTimeout(() => {
		loading.value = false;
		ticket.value = `OP-${String(1000 + (f.name.length * 37 + f.phone.length * 11) % 900).padStart(4, '0')}`;
		done.value = true;
		toast.success(t('l.form.toast'));
	}, 700);
}
function reset() {
	Object.assign(f, { name: '', phone: '', address: '', type: 'top', kode: 'E31', slot: 'today' });
}
</script>

<template>
	<section id="panggil" class="band-a border-b-[3px] border-line py-12 sm:py-16" aria-labelledby="panggil-title">
		<div class="mx-auto grid max-w-[88rem] gap-8 px-4 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
			<div class="min-w-0">
				<p class="tek">{{ t('l.form.plate') }}</p>
				<h2 id="panggil-title" class="mt-3 text-[clamp(2rem,5vw,4rem)] leading-[1] font-bold tracking-[-0.03em]">{{ t('l.form.title') }}</h2>
				<form class="sticker mt-6 grid gap-4 p-4 sm:grid-cols-2 sm:p-6" novalidate @submit.prevent="submit">
					<Input v-model="f.name" :label="t('l.form.name')" :error="errors.name" autocomplete="name" required class="sm:col-span-1" />
					<Input v-model="f.phone" :label="t('l.form.phone')" :error="errors.phone" type="tel" inputmode="tel" autocomplete="tel" required />
					<Input v-model="f.address" :label="t('l.form.address')" :error="errors.address" autocomplete="street-address" required class="sm:col-span-2" />
					<Select v-model="f.type" :label="t('l.form.type')" :options="typeOpts" />
					<Select v-model="f.kode" :label="t('l.form.kode')" :options="kodeOpts" />
					<Select v-model="f.slot" :label="t('l.form.slot.label')" :options="slotOpts" class="sm:col-span-2" />
					<div class="flex flex-wrap items-center gap-3 sm:col-span-2">
						<Button type="submit" variant="ink" size="lg" :loading="loading">{{ t('l.form.submit') }}</Button>
						<p class="tek min-w-0 flex-1 basis-48">{{ t('l.form.demo') }}</p>
					</div>
				</form>
			</div>
			<FluidPanel class="sticker order-first h-44 !bg-transparent lg:order-none lg:h-auto lg:min-h-[28rem]">
				<div class="absolute right-3 bottom-3 left-3 border-[3px] border-line bg-surface p-3 sm:right-auto sm:max-w-xs sm:p-4">
					<p class="kode mb-2">E00</p>
					<p class="font-display text-xl leading-tight font-bold sm:text-2xl">{{ t('l.form.sticker') }}</p>
				</div>
			</FluidPanel>
		</div>

		<Modal v-model:open="done" :title="t('l.form.doneTitle')" :description="ticket" size="sm" @close="reset">
			<div class="flex items-start gap-3">
				<CircleCheck class="mt-0.5 size-6 shrink-0 text-ok" aria-hidden="true" />
				<p class="text-sm leading-relaxed">{{ t('l.form.doneText', { slot: t(`l.form.slot.${f.slot}`), phone: f.phone }) }}</p>
			</div>
			<template #footer><Button variant="ink" @click="done = false">{{ t('action.close') }}</Button></template>
		</Modal>
	</section>
</template>
