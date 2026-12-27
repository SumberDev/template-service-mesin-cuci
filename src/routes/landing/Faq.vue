<script setup>
import { computed } from 'vue';
import { Plus } from '@lucide/vue';
import { t, tm } from '../../lib/i18n/index.js';

const items = computed(() => tm('l.faq.items'));
</script>

<template>
	<section id="tanya" class="band-b border-b-[3px] border-line py-12 sm:py-16" aria-labelledby="tanya-title">
		<div class="mx-auto grid max-w-[88rem] gap-8 px-4 sm:px-8 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-14">
			<div>
				<p class="tek">{{ t('l.faq.plate') }}</p>
				<h2 id="tanya-title" class="mt-3 text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] font-bold tracking-[-0.03em]">{{ t('l.faq.title') }}</h2>
			</div>
			<div class="grid gap-3">
				<details v-for="(q, i) in items" :key="i" class="group sticker-sm">
					<summary class="flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-3 font-bold marker:content-none [&::-webkit-details-marker]:hidden">
						<span class="kode shrink-0">Q{{ i + 1 }}</span>
						<span class="min-w-0 flex-1 text-[15px] sm:text-base">{{ q.q }}</span>
						<Plus class="size-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true" />
					</summary>
					<p class="border-t-2 border-line-soft px-4 py-3 text-sm leading-relaxed sm:text-[15px]">{{ q.a }}</p>
				</details>
			</div>
		</div>
	</section>
</template>
