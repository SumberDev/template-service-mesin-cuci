<script setup>
import { ref } from 'vue';
import { Mail } from '@lucide/vue';
import Input from '../../lib/components/Input.vue';
import Button from '../../lib/components/Button.vue';
import { t } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('auth.forgot.title')} · ${t('brand.name')}`);
const email = ref('');
const error = ref('');
const sent = ref(false);
const loading = ref(false);
function submit() {
	error.value = /^\S+@\S+\.\S+$/.test(email.value) ? '' : t('validation.email');
	if (error.value) return;
	loading.value = true;
	setTimeout(() => {
		loading.value = false;
		sent.value = true;
	}, 600);
}
</script>

<template>
	<div class="sticker max-w-lg">
		<div class="border-b-[3px] border-line bg-fg px-4 py-2.5 text-page"><p class="tek">{{ t('auth.plate') }}</p></div>
		<form class="p-4 sm:p-6" novalidate @submit.prevent="submit">
			<h1 class="text-3xl leading-tight font-bold sm:text-4xl">{{ t('auth.forgot.title') }}</h1>
			<p v-if="sent" class="mt-5 border-[3px] border-line bg-ok-soft p-3 text-sm font-bold text-ok" role="status">{{ t('auth.forgot.sent', { email }) }}</p>
			<div v-else class="mt-5 grid gap-4">
				<Input v-model="email" :label="t('form.email')" type="email" :icon="Mail" :error="error" autocomplete="email" required />
				<Button type="submit" variant="ink" size="lg" :loading="loading">{{ t('auth.forgot.submit') }}</Button>
			</div>
			<a :href="link('/login')" class="mt-4 inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-4">{{ t('auth.forgot.back') }}</a>
		</form>
	</div>
</template>
