<script setup>
/** <Checkbox v-model="agree" :label="t('nav.orders')" /> */
import { computed, useAttrs, useId } from 'vue';
import { Check } from '@lucide/vue';

defineOptions({ inheritAttrs: false });
const checked = defineModel({ type: Boolean, default: false });
const props = defineProps({
	label: { type: String, default: undefined },
	id: { type: String, default: undefined },
	error: { type: String, default: undefined }
});
const attrs = useAttrs();
const uid = useId();
const boxId = computed(() => props.id ?? uid);
const rest = computed(() => {
	const { class: _c, style: _s, ...other } = attrs;
	return other;
});
</script>

<template>
	<div :class="['flex flex-col gap-1', attrs.class]" :style="attrs.style">
		<label :for="boxId" class="flex min-h-10 cursor-pointer items-center gap-3 text-sm text-fg">
			<span class="relative grid size-6 shrink-0 place-items-center">
				<input :id="boxId" v-model="checked" type="checkbox" class="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-[3px] border-2 border-line bg-surface checked:bg-primary" v-bind="rest" />
				<Check class="pointer-events-none relative size-4 text-primary-fg opacity-0 peer-checked:opacity-100" stroke-width="3.5" aria-hidden="true" />
			</span>
			<span v-if="label">{{ label }}</span>
		</label>
		<p v-if="error" class="text-xs font-semibold text-bad">{{ error }}</p>
	</div>
</template>
