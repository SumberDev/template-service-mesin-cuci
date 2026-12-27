<script setup>
import { computed, reactive, ref } from 'vue';
import { Plus, Pencil, Trash2, PackagePlus } from '@lucide/vue';
import PageHeader from '../../lib/components/PageHeader.vue';
import Card from '../../lib/components/Card.vue';
import Button from '../../lib/components/Button.vue';
import Badge from '../../lib/components/Badge.vue';
import DataTable from '../../lib/components/DataTable.vue';
import Modal from '../../lib/components/Modal.vue';
import ConfirmDialog from '../../lib/components/ConfirmDialog.vue';
import Input from '../../lib/components/Input.vue';
import Select from '../../lib/components/Select.vue';
import HBar from '../../lib/charts/HBar.vue';
import Donut from '../../lib/charts/Donut.vue';
import StackBar from '../../lib/charts/StackBar.vue';
import { makeParts, PART_CATS } from '../../lib/data/mesin.js';
import { formatRupiah, formatRupiahShort } from '../../lib/utils/format.js';
import { toast } from '../../lib/stores/toast.js';
import { t } from '../../lib/i18n/index.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('nav.parts')} · ${t('brand.name')}`);
const rows = ref(makeParts());
const fCat = ref('all');
const fState = ref('all');
const stateOf = (r) => (r.stock === 0 ? 'out' : r.stock <= r.min ? 'low' : 'ok');
const TONE = { ok: 'success', low: 'warning', out: 'danger' };

const filtered = computed(() => rows.value.filter((r) => (fCat.value === 'all' || r.cat === fCat.value) && (fState.value === 'all' || stateOf(r) === fState.value)));
const columns = computed(() => [
	{ key: 'id', label: t('parts.col.id'), sortable: true, hideBelow: 'md' },
	{ key: 'name', label: t('parts.col.name'), sortable: true },
	{ key: 'cat', label: t('parts.col.cat'), sortable: true, hideBelow: 'lg' },
	{ key: 'stock', label: t('parts.col.stock'), sortable: true },
	{ key: 'min', label: t('parts.col.min'), sortable: true, align: 'right', hideBelow: 'md' },
	{ key: 'price', label: t('parts.col.price'), sortable: true, align: 'right' },
	{ key: 'rack', label: t('parts.col.rack'), hideBelow: 'lg' }
]);
const catOpts = computed(() => [{ value: 'all', label: t('parts.filter.allCat') }, ...PART_CATS.map((c) => ({ value: c, label: t(`parts.cat.${c}`) }))]);
const catFormOpts = computed(() => PART_CATS.map((c) => ({ value: c, label: t(`parts.cat.${c}`) })));
const stateOpts = computed(() => ['all', 'ok', 'low', 'out'].map((s) => ({ value: s, label: t(`parts.state.${s}`) })));
const typeOpts = computed(() => ['semua', 'top', 'front', 'twin'].map((k) => ({ value: k, label: k === 'semua' ? t('parts.allTypes') : t(`machine.${k}`) })));

const low = computed(() => rows.value.filter((r) => r.stock <= r.min).sort((a, b) => a.stock / a.min - b.stock / b.min).slice(0, 5).map((r) => ({ label: r.name, value: r.stock, display: `${r.stock}/${r.min}`, color: r.stock === 0 ? 'var(--bad)' : 'var(--c2)' })));
const valueByCat = computed(() => PART_CATS.map((c, i) => ({ key: c, label: t(`parts.cat.${c}`), value: Math.round(rows.value.filter((r) => r.cat === c).reduce((s, r) => s + r.stock * r.price, 0) / 100000) / 10, color: ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)'][i] })));
const totalValue = computed(() => rows.value.reduce((s, r) => s + r.stock * r.price, 0));
const stateBar = computed(() => ['ok', 'low', 'out'].map((s) => ({ key: s, label: t(`parts.state.${s}`), value: rows.value.filter((r) => stateOf(r) === s).length, color: { ok: 'var(--c1)', low: 'var(--c2)', out: 'var(--bad)' }[s] })));

const open = ref(false);
const editing = ref(null);
const f = reactive({});
const err = reactive({});
const askDelete = ref(false);
const target = ref(null);
const blank = () => ({ name: '', cat: 'motor', type: 'top', stock: 5, min: 3, cost: 0, price: 100000, rack: 'R1-A', used30: 0 });
function openNew() {
	editing.value = null;
	Object.assign(f, blank());
	err.name = err.price = '';
	open.value = true;
}
function openEdit(r) {
	editing.value = r.id;
	Object.assign(f, r);
	err.name = err.price = '';
	open.value = true;
}
function save() {
	err.name = f.name.trim().length >= 3 ? '' : t('validation.required');
	err.price = Number(f.price) > 0 ? '' : t('validation.positive');
	if (err.name || err.price) return;
	const rec = { ...f, stock: Number(f.stock), min: Number(f.min), price: Number(f.price), cost: Math.round((Number(f.price) * 0.72) / 500) * 500 };
	if (editing.value) {
		rows.value = rows.value.map((r) => (r.id === editing.value ? { ...r, ...rec } : r));
		toast.success(t('toast.updated'));
	} else {
		const n = Math.max(...rows.value.map((r) => Number(r.id.slice(2)))) + 1;
		rows.value = [{ ...rec, id: `P-${String(n).padStart(3, '0')}` }, ...rows.value];
		toast.success(t('toast.created'));
	}
	open.value = false;
}
function restock(r) {
	rows.value = rows.value.map((x) => (x.id === r.id ? { ...x, stock: x.stock + 5 } : x));
	toast.success(t('parts.restocked', { name: r.name }));
}
function remove() {
	rows.value = rows.value.filter((r) => r.id !== target.value.id);
	toast.success(t('toast.deleted'));
}
</script>

<template>
	<PageHeader :title="t('nav.parts')" tag="P">
		<template #actions>
			<Button data-testid="open-modal" variant="ink" @click="openNew"><Plus class="size-4" aria-hidden="true" />{{ t('parts.add') }}</Button>
		</template>
	</PageHeader>

	<div class="mb-4 grid gap-4 md:grid-cols-3">
		<Card :title="t('parts.strip.low')"><HBar :items="low" :aria-label="t('parts.strip.low')" /></Card>
		<Card :title="t('parts.strip.value')"><Donut :data="valueByCat" :size="96" :center-value="formatRupiahShort(totalValue)" :center-label="t('parts.strip.valueLabel')" :aria-label="t('parts.strip.value')" /></Card>
		<Card :title="t('parts.strip.state')"><StackBar :data="stateBar" :aria-label="t('parts.strip.state')" /></Card>
	</div>

	<DataTable :rows="filtered" :columns="columns" :search-keys="['id', 'name', 'rack']" :search-placeholder="t('parts.search')">
		<template #toolbar>
			<Select v-model="fCat" :options="catOpts" :aria-label="t('parts.col.cat')" class="w-44" />
			<Select v-model="fState" :options="stateOpts" :aria-label="t('parts.col.stock')" class="w-44" />
		</template>
		<template #cell="{ row, col }">
			<template v-if="col.key === 'id'"><span class="font-mono text-xs font-bold">{{ row.id }}</span></template>
			<template v-else-if="col.key === 'name'"><span class="block font-semibold">{{ row.name }}</span><span class="block text-xs text-muted">{{ row.type === 'semua' ? t('parts.allTypes') : t(`machine.${row.type}`) }}</span></template>
			<template v-else-if="col.key === 'cat'">{{ t(`parts.cat.${row.cat}`) }}</template>
			<template v-else-if="col.key === 'stock'">
				<span class="flex items-center gap-2"><span class="num w-6 text-right font-bold">{{ row.stock }}</span><Badge :tone="TONE[stateOf(row)]">{{ t(`parts.state.${stateOf(row)}`) }}</Badge></span>
			</template>
			<template v-else-if="col.key === 'min'"><span class="num">{{ row.min }}</span></template>
			<template v-else-if="col.key === 'price'"><span class="num font-semibold">{{ formatRupiah(row.price) }}</span></template>
			<template v-else>{{ row[col.key] }}</template>
		</template>
		<template #actions="{ row }">
			<Button variant="ghost" size="icon" :aria-label="t('parts.restock')" :title="t('parts.restock')" @click="restock(row)"><PackagePlus class="size-4" aria-hidden="true" /></Button>
			<Button variant="ghost" size="icon" :aria-label="t('action.edit')" @click="openEdit(row)"><Pencil class="size-4" aria-hidden="true" /></Button>
			<Button variant="ghost" size="icon" :aria-label="t('action.delete')" @click="target = row; askDelete = true"><Trash2 class="size-4" aria-hidden="true" /></Button>
		</template>
	</DataTable>

	<Modal v-model:open="open" :title="editing ? t('parts.edit') : t('parts.add')" :description="editing ?? ''" size="lg">
		<form id="part-form" class="grid gap-4 sm:grid-cols-2" novalidate @submit.prevent="save">
			<Input v-model="f.name" :label="t('parts.col.name')" :error="err.name" class="sm:col-span-2" required />
			<Select v-model="f.cat" :label="t('parts.col.cat')" :options="catFormOpts" />
			<Select v-model="f.type" :label="t('parts.col.type')" :options="typeOpts" />
			<Input v-model="f.stock" :label="t('parts.col.stock')" type="number" min="0" />
			<Input v-model="f.min" :label="t('parts.col.min')" type="number" min="0" />
			<Input v-model="f.price" :label="t('parts.col.price')" type="number" min="0" step="5000" :error="err.price" />
			<Input v-model="f.rack" :label="t('parts.col.rack')" />
		</form>
		<template #footer>
			<Button variant="outline" @click="open = false">{{ t('action.cancel') }}</Button>
			<Button type="submit" form="part-form" variant="ink">{{ t('action.save') }}</Button>
		</template>
	</Modal>
	<ConfirmDialog v-model:open="askDelete" :item="target?.name ?? ''" @confirm="remove" />
</template>
