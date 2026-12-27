<script setup>
/**
 * Tombol serbaguna. Dengan `href` dirender sebagai <a>.
 * <Button variant="primary" size="md" @click="...">{{ t('action.save') }}</Button>
 * <Button :href="link('/login')" variant="secondary">...</Button>
 * Atribut lain (data-testid, aria-label, title, form, @click) diteruskan ke elemen akar.
 */
import { computed, useAttrs } from 'vue';
import { LoaderCircle } from '@lucide/vue';

defineOptions({ inheritAttrs: false });

const props = defineProps({
	/** @type {import('vue').PropType<'primary'|'ink'|'secondary'|'ghost'|'accent'|'danger'|'outline'>} */
	variant: { type: String, default: 'primary' },
	/** @type {import('vue').PropType<'sm'|'md'|'lg'|'icon'>} */
	size: { type: String, default: 'md' },
	href: { type: String, default: undefined },
	/** @type {import('vue').PropType<'button'|'submit'|'reset'>} */
	type: { type: String, default: 'button' },
	loading: { type: Boolean, default: false },
	disabled: { type: Boolean, default: false },
	block: { type: Boolean, default: false }
});
const attrs = useAttrs();

const variants = {
	primary:
		'border-2 border-line bg-primary text-primary-fg shadow-[3px_3px_0_var(--shadow-c)] hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0_var(--shadow-c)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none',
	ink: 'border-2 border-line bg-fg text-page shadow-[3px_3px_0_var(--shadow-c)] hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0_var(--shadow-c)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none',
	accent:
		'border-2 border-line bg-accent text-accent-fg shadow-[3px_3px_0_var(--shadow-c)] hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0_var(--shadow-c)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none',
	secondary: 'border-2 border-line bg-surface-2 text-fg shadow-[3px_3px_0_var(--shadow-c)] hover:-translate-x-px hover:-translate-y-px active:translate-x-[3px] active:translate-y-[3px] active:shadow-none',
	outline:
		'border-2 border-line bg-surface text-fg shadow-[3px_3px_0_var(--shadow-c)] hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0_var(--shadow-c)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none',
	ghost: 'border-2 border-transparent text-fg hover:border-line hover:bg-surface-2',
	danger:
		'border-2 border-line bg-bad text-page shadow-[3px_3px_0_var(--shadow-c)] hover:-translate-x-px hover:-translate-y-px active:translate-x-[3px] active:translate-y-[3px] active:shadow-none'
};
const sizes = {
	sm: 'h-10 gap-1.5 rounded-[4px] px-3 text-[13px]',
	md: 'h-11 gap-2 rounded-[4px] px-4 text-sm',
	lg: 'h-[3.25rem] gap-2 rounded-[4px] px-6 text-base',
	icon: 'size-11 rounded-[4px]'
};

const klass = computed(() => (typeof attrs.class === 'string' ? attrs.class : ''));
const rest = computed(() => {
	const { class: _c, ...other } = attrs;
	return other;
});
// Kelas `hidden` dari pemanggil (mis. "hidden sm:inline-flex") harus menang atas display bawaan.
const classes = computed(() =>
	[
		/(^|\s)hidden(\s|$)/.test(klass.value) ? '' : 'inline-flex',
		'shrink-0 items-center justify-center font-bold whitespace-nowrap transition-[transform,box-shadow,background-color] duration-150 select-none',
		'disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50',
		variants[props.variant] ?? variants.primary,
		sizes[props.size] ?? sizes.md,
		props.block ? 'w-full' : '',
		klass.value
	].join(' ')
);
</script>

<template>
	<a v-if="href" :href="href" :class="classes" :aria-disabled="disabled || undefined" v-bind="rest">
		<slot />
	</a>
	<button
		v-else
		:type="type"
		:class="classes"
		:disabled="disabled || loading"
		:aria-busy="loading || undefined"
		v-bind="rest"
	>
		<LoaderCircle v-if="loading" class="size-4 animate-spin" aria-hidden="true" />
		<slot />
	</button>
</template>
