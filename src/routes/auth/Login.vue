<script setup>
/** Login "pilih peran": pemilik masuk dengan email, staf dengan PIN 6 digit + keypad. Tampilan saja (demo). */
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { Store, Calculator, Wrench, Delete, ArrowLeft, Mail } from '@lucide/vue';
import Input from '../../lib/components/Input.vue';
import Select from '../../lib/components/Select.vue';
import Button from '../../lib/components/Button.vue';
import { toast } from '../../lib/stores/toast.js';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('auth.login.title')} · ${t('brand.name')}`);
const router = useRouter();

const roles = [
	{ id: 'owner', code: 'P', icon: Store },
	{ id: 'admin', code: 'K', icon: Calculator },
	{ id: 'tech', code: 'T', icon: Wrench }
];
const role = ref(null);
const email = ref('giman@gimanservice.test');
const password = ref('');
const pin = ref('');
const staff = ref('sekar');
const error = ref('');
const loading = ref(false);

const staffOpts = computed(() =>
	role.value === 'tech'
		? [{ value: 'wawan', label: 'Wawan Hartono' }, { value: 'yudha', label: 'Yudha Prasetyo' }]
		: [{ value: 'sekar', label: 'Sekar Ayuningtyas' }, { value: 'rina', label: 'Rina Kusuma' }]
);
function pick(id) {
	role.value = id;
	staff.value = id === 'tech' ? 'wawan' : 'sekar';
	error.value = '';
	pin.value = '';
}
function press(d) {
	if (pin.value.length < 6) pin.value += d;
	error.value = '';
}
function enter() {
	error.value = '';
	if (role.value === 'owner') {
		if (!/^\S+@\S+\.\S+$/.test(email.value)) return (error.value = t('validation.email'));
		if (password.value.length < 6) return (error.value = t('validation.minPassword', { min: 6 }));
	} else if (pin.value.length !== 6) return (error.value = t('auth.pin.short'));
	loading.value = true;
	setTimeout(() => {
		loading.value = false;
		toast.success(t('auth.login.ok'));
		router.push('/dashboard');
	}, 600);
}
</script>

<template>
	<div class="sticker">
		<div class="flex items-center justify-between gap-3 border-b-[3px] border-line bg-fg px-4 py-2.5 text-page">
			<p class="tek">{{ t('auth.plate') }}</p>
			<p class="tek">{{ role ? t('auth.step2') : t('auth.step1') }}</p>
		</div>

		<div v-if="!role" class="p-4 sm:p-6">
			<h1 class="text-3xl leading-tight font-bold sm:text-4xl">{{ t('auth.login.title') }}</h1>
			<ul class="mt-5 grid gap-3 sm:grid-cols-3">
				<li v-for="r in roles" :key="r.id">
					<button
						type="button"
						class="group flex min-h-28 w-full flex-col items-start justify-between gap-3 rounded-[4px] border-[3px] border-line bg-surface p-3 text-left shadow-[4px_4px_0_var(--shadow-c)] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-primary-soft active:translate-x-1 active:translate-y-1 active:shadow-none sm:min-h-44"
						@click="pick(r.id)"
					>
						<span class="flex w-full items-center justify-between"><span class="kode">{{ r.code }}</span><component :is="r.icon" class="size-6" aria-hidden="true" /></span>
						<span><span class="block text-xl font-bold">{{ t(`auth.role.${r.id}`) }}</span><span class="mt-0.5 block text-sm text-muted">{{ t(`auth.role.${r.id}Hint`) }}</span></span>
					</button>
				</li>
			</ul>
			<p class="mt-5 text-sm">
				{{ t('auth.noAccount') }} <a :href="link('/register')" class="inline-flex min-h-11 items-center font-bold underline underline-offset-4">{{ t('auth.register.link') }}</a>
			</p>
		</div>

		<form v-else class="p-4 sm:p-6" novalidate @submit.prevent="enter">
			<button type="button" class="mb-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold underline underline-offset-4" @click="role = null"><ArrowLeft class="size-4" aria-hidden="true" />{{ t('auth.changeRole') }}</button>
			<h1 class="text-3xl leading-tight font-bold sm:text-4xl">{{ t(`auth.role.${role}`) }}</h1>

			<div v-if="role === 'owner'" class="mt-5 grid gap-4">
				<Input v-model="email" :label="t('form.email')" type="email" :icon="Mail" autocomplete="email" required />
				<Input v-model="password" :label="t('form.password')" type="password" autocomplete="current-password" required />
				<a :href="link('/forgot-password')" class="inline-flex min-h-11 w-fit items-center text-sm font-bold underline underline-offset-4">{{ t('auth.forgot.link') }}</a>
			</div>

			<div v-else class="mt-5 grid gap-4 sm:grid-cols-[1fr_16rem] sm:items-start">
				<div class="grid gap-4">
					<Select v-model="staff" :label="t('auth.pin.who')" :options="staffOpts" />
					<div>
						<p class="tek mb-2">{{ t('auth.pin.label') }}</p>
						<div class="flex gap-2" role="img" :aria-label="t('auth.pin.entered', { n: pin.length })">
							<span v-for="i in 6" :key="i" class="grid h-12 flex-1 place-items-center border-[3px] border-line bg-surface text-2xl font-bold" aria-hidden="true">{{ i <= pin.length ? '•' : '' }}</span>
						</div>
					</div>
				</div>
				<div class="grid grid-cols-3 gap-2" role="group" :aria-label="t('auth.pin.keypad')">
					<button v-for="d in ['1', '2', '3', '4', '5', '6', '7', '8', '9']" :key="d" type="button" class="h-12 rounded-[4px] border-2 border-line bg-surface text-xl font-bold shadow-[2px_2px_0_var(--shadow-c)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none" @click="press(d)">{{ d }}</button>
					<button type="button" class="grid h-12 place-items-center rounded-[4px] border-2 border-line bg-surface-2 shadow-[2px_2px_0_var(--shadow-c)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none" :aria-label="t('auth.pin.clear')" @click="pin = ''"><Delete class="size-5" aria-hidden="true" /></button>
					<button type="button" class="h-12 rounded-[4px] border-2 border-line bg-surface text-xl font-bold shadow-[2px_2px_0_var(--shadow-c)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none" @click="press('0')">0</button>
					<button type="button" class="grid h-12 place-items-center rounded-[4px] border-2 border-line bg-surface-2 font-mono text-xs font-bold shadow-[2px_2px_0_var(--shadow-c)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none" :aria-label="t('auth.pin.back')" @click="pin = pin.slice(0, -1)">&lsaquo;</button>
				</div>
			</div>

			<p v-if="error" class="mt-4 border-2 border-line bg-bad-soft px-3 py-2 text-sm font-bold text-bad" role="alert">{{ error }}</p>
			<Button type="submit" variant="ink" size="lg" block class="mt-5" :loading="loading">{{ t('auth.login.submit') }}</Button>
		</form>
	</div>
</template>
