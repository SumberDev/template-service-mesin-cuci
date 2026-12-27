<script setup>
/** <Switch v-model="on" :label="t('nav.orders')" /> */
import { useAttrs, useId } from 'vue';

defineOptions({ inheritAttrs: false });
const on = defineModel({ type: Boolean, default: false });
defineProps({ label: { type: String, default: undefined } });
const attrs = useAttrs();
const uid = useId();
</script>

<template>
	<label :for="uid" :class="['flex min-h-11 cursor-pointer items-center justify-between gap-4 text-sm text-fg', attrs.class]">
		<span v-if="label">{{ label }}</span>
		<span class="relative inline-flex h-7 w-12 shrink-0">
			<input :id="uid" v-model="on" type="checkbox" role="switch" class="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-[4px] border-2 border-line bg-surface-2 checked:bg-primary" />
			<span class="pointer-events-none absolute top-1 left-1 size-5 rounded-[2px] border-2 border-line bg-surface transition-transform peer-checked:translate-x-5" aria-hidden="true"></span>
		</span>
	</label>
</template>
