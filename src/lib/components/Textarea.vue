<script setup>
/** <Textarea v-model="note" :label="t('nav.orders')" :rows="3" /> */
import { computed, useAttrs, useId } from 'vue';

defineOptions({ inheritAttrs: false });
const value = defineModel({ type: String, default: '' });
const props = defineProps({
	label: { type: String, default: undefined },
	id: { type: String, default: undefined },
	hint: { type: String, default: undefined },
	error: { type: String, default: undefined }
});
const attrs = useAttrs();
const uid = useId();
const areaId = computed(() => props.id ?? uid);
const rest = computed(() => {
	const { class: _c, style: _s, ...other } = attrs;
	return other;
});
</script>

<template>
	<div :class="['flex flex-col gap-1.5', attrs.class]" :style="attrs.style">
		<label v-if="label" :for="areaId" class="tek text-fg">{{ label }}</label>
		<textarea
			:id="areaId"
			v-model="value"
			:aria-invalid="error ? 'true' : undefined"
			:class="[
				'min-h-24 w-full min-w-0 resize-y rounded-[4px] border-2 bg-surface px-3 py-2.5 text-sm text-fg outline-none placeholder:text-muted focus:shadow-[3px_3px_0_var(--ring)]',
				error ? 'border-bad' : 'border-line'
			]"
			v-bind="rest"
		></textarea>
		<p v-if="error" class="text-xs font-semibold text-bad">{{ error }}</p>
		<p v-else-if="hint" class="text-xs text-muted">{{ hint }}</p>
	</div>
</template>
