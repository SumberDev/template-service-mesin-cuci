import { onBeforeUnmount, onMounted, ref } from 'vue';

/** Lebar elemen (px) yang reaktif, supaya SVG digambar sesuai ukuran asli (teks tidak ikut mengecil). */
export function useWidth(initial = 320) {
	const el = ref(null);
	const width = ref(initial);
	let ro;
	onMounted(() => {
		if (!el.value) return;
		width.value = el.value.clientWidth || initial;
		ro = new ResizeObserver(() => {
			width.value = el.value?.clientWidth || initial;
		});
		ro.observe(el.value);
	});
	onBeforeUnmount(() => ro?.disconnect());
	return { el, width };
}

/** Tooltip sederhana: posisi relatif terhadap pembungkus chart. */
export function useTip() {
	const tip = ref(null);
	/** @param {MouseEvent|PointerEvent} e @param {string} text @param {HTMLElement} host */
	const show = (e, text, host) => {
		const r = host.getBoundingClientRect();
		tip.value = { x: Math.min(Math.max(e.clientX - r.left, 60), r.width - 60), y: e.clientY - r.top, text };
	};
	const hide = () => (tip.value = null);
	return { tip, show, hide };
}

/** Warna sel heatmap: satu hue, terang ke gelap (campuran dengan permukaan). */
export function heat(v, max) {
	if (!v) return 'color-mix(in oklab, var(--surface-2) 100%, transparent)';
	const p = 18 + Math.round((v / Math.max(1, max)) * 82);
	return `color-mix(in oklab, var(--c1) ${p}%, var(--surface))`;
}
