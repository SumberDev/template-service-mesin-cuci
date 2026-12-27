<script setup>
/** Daftar: wizard 3 langkah (usaha, pemilik, konfirmasi). Tampilan saja (demo). */
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import Input from '../../lib/components/Input.vue';
import Checkbox from '../../lib/components/Checkbox.vue';
import Button from '../../lib/components/Button.vue';
import { toast } from '../../lib/stores/toast.js';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('auth.register.title')} · ${t('brand.name')}`);
const router = useRouter();
const step = ref(1);
const f = reactive({ biz: '', city: 'Semarang', name: '', email: '', password: '', agree: false });
const e = reactive({ biz: '', name: '', email: '', password: '', agree: '' });
const loading = ref(false);

function next() {
	if (step.value === 1) {
		e.biz = f.biz.trim().length >= 3 ? '' : t('validation.required');
		if (e.biz) return;
	} else if (step.value === 2) {
		e.name = f.name.trim().length >= 3 ? '' : t('validation.required');
		e.email = /^\S+@\S+\.\S+$/.test(f.email) ? '' : t('validation.email');
		e.password = f.password.length >= 6 ? '' : t('validation.minPassword', { min: 6 });
		if (e.name || e.email || e.password) return;
	}
	step.value++;
}
function submit() {
	e.agree = f.agree ? '' : t('validation.agree');
	if (e.agree) return;
	loading.value = true;
	setTimeout(() => {
		toast.success(t('auth.register.ok'));
		router.push('/dashboard');
	}, 600);
}
</script>

<template>
	<div class="sticker">
		<div class="flex items-center justify-between gap-3 border-b-[3px] border-line bg-fg px-4 py-2.5 text-page">
			<p class="tek">{{ t('auth.plate') }}</p>
			<p class="tek num">{{ t('auth.register.step', { n: step }) }}</p>
		</div>
		<form class="p-4 sm:p-6" novalidate @submit.prevent="step < 3 ? next() : submit()">
			<ol class="mb-5 grid grid-cols-3 gap-2" :aria-label="t('auth.register.steps')">
				<li v-for="n in 3" :key="n" :aria-current="step === n ? 'step' : undefined" :class="['border-2 border-line px-2 py-2 text-center font-mono text-[11px] font-bold tracking-wider uppercase', step >= n ? 'bg-primary text-primary-fg' : 'bg-surface']">{{ t(`auth.register.s${n}`) }}</li>
			</ol>
			<h1 class="text-3xl leading-tight font-bold sm:text-4xl">{{ t(`auth.register.h${step}`) }}</h1>
			<div v-if="step === 1" class="mt-5 grid gap-4 sm:grid-cols-2">
				<Input v-model="f.biz" :label="t('auth.register.biz')" :error="e.biz" required class="sm:col-span-2" />
				<Input v-model="f.city" :label="t('auth.register.city')" />
			</div>
			<div v-else-if="step === 2" class="mt-5 grid gap-4">
				<Input v-model="f.name" :label="t('auth.register.owner')" :error="e.name" autocomplete="name" required />
				<Input v-model="f.email" :label="t('form.email')" type="email" :error="e.email" autocomplete="email" required />
				<Input v-model="f.password" :label="t('form.password')" type="password" :error="e.password" autocomplete="new-password" required />
			</div>
			<div v-else class="mt-5 grid gap-4">
				<dl class="grid gap-px border-[3px] border-line bg-line text-sm">
					<div v-for="[k, v] in [['auth.register.biz', f.biz], ['auth.register.city', f.city], ['auth.register.owner', f.name], ['form.email', f.email]]" :key="k" class="grid grid-cols-[8rem_1fr] gap-3 bg-surface px-3 py-2"><dt class="tek">{{ t(k) }}</dt><dd class="min-w-0 font-semibold break-words">{{ v }}</dd></div>
				</dl>
				<Checkbox v-model="f.agree" :label="t('auth.register.agree')" :error="e.agree" />
			</div>
			<div class="mt-6 flex flex-wrap gap-3">
				<Button v-if="step > 1" variant="outline" size="lg" @click="step--">{{ t('action.back') }}</Button>
				<Button type="submit" variant="ink" size="lg" class="flex-1" :loading="loading">{{ step < 3 ? t('action.next') : t('auth.register.submit') }}</Button>
			</div>
			<p class="mt-4 text-sm">{{ t('auth.haveAccount') }} <a :href="link('/login')" class="inline-flex min-h-11 items-center font-bold underline underline-offset-4">{{ t('auth.login.link') }}</a></p>
		</form>
	</div>
</template>
