<script setup>
import Button from '../lib/components/Button.vue';
import { t } from '../lib/i18n/index.js';
import { link } from '../lib/utils/paths.js';
import { useTitle } from '../lib/utils/head.js';

useTitle(() => `${t('notfound.title')} · ${t('brand.name')}`);
</script>

<template>
	<main id="main" class="band-a kertas grid min-h-dvh place-items-center p-4">
		<div class="sticker max-w-md p-6">
			<p class="kode !text-base">E404</p>
			<h1 class="mt-4 text-4xl leading-none font-bold">{{ t('notfound.title') }}</h1>
			<p class="mt-3 text-sm">{{ t('notfound.text') }}</p>
			<Button :href="link('/')" variant="ink" class="mt-5">{{ t('notfound.cta') }}</Button>
		</div>
	</main>
</template>
