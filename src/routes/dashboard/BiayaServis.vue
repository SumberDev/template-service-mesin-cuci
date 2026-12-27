<script setup>
import { computed, reactive, ref } from 'vue';
import { Plus, Pencil, Trash2 } from '@lucide/vue';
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
import MiniBars from '../../lib/charts/MiniBars.vue';
import { TARIF, TARIF_CATS, ZONES, ZONE_PRICE, MACHINE_TYPES } from '../../lib/data/mesin.js';
import { formatRupiah, formatRupiahShort } from '../../lib/utils/format.js';
import { toast } from '../../lib/stores/toast.js';
import { t } from '../../lib/i18n/index.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('nav.tarif')} · ${t('brand.name')}`);
const rows = ref(TARIF.map((r) => ({ ...r })));
const fCat = ref('all');
const nameOf = (r) => (r.key.startsWith('custom') ? r.label : t(`tarif.item.${r.key}`));
const avg = (list) => (list.length ? Math.round(list.reduce((s, v) => s + v, 0) / list.length / 1000) * 1000 : 0);

const filtered = computed(() => rows.value.filter((r) => fCat.value === 'all' || r.cat === fCat.value).map((r) => ({ ...r, label: nameOf(r) })));
const columns = computed(() => [
	{ key: 'id', label: t('tarif.col.id'), sortable: true, hideBelow: 'md' },
	{ key: 'label', label: t('tarif.col.name'), sortable: true },
	{ key: 'cat', label: t('tarif.col.cat'), sortable: true, hideBelow: 'lg' },
	{ key: 'top', label: t('machine.top'), sortable: true, align: 'right' },
	{ key: 'front', label: t('machine.front'), sortable: true, align: 'right' },
	{ key: 'twin', label: t('machine.twin'), sortable: true, align: 'right' },
	{ key: 'minutes', label: t('tarif.col.minutes'), sortable: true, align: 'right', hideBelow: 'lg' },
	{ key: 'warranty', label: t('tarif.col.warranty'), sortable: true, align: 'right', hideBelow: 'lg' }
]);
const catOpts = computed(() => [{ value: 'all', label: t('tarif.filter.all') }, ...TARIF_CATS.map((c) => ({ value: c, label: t(`tarif.cat.${c}`) }))]);
const catFormOpts = computed(() => TARIF_CATS.map((c) => ({ value: c, label: t(`tarif.cat.${c}`) })));

const byCat = computed(() => TARIF_CATS.map((c) => ({ label: t(`tarif.cat.${c}`), value: avg(rows.value.filter((r) => r.cat === c).flatMap((r) => MACHINE_TYPES.map((k) => r[k]).filter((v) => v != null))), get display() { return formatRupiahShort(this.value); } })));
const byType = computed(() => MACHINE_TYPES.map((k) => ({ label: t(`machine.${k}`), value: avg(rows.value.map((r) => r[k]).filter((v) => v != null)), get display() { return formatRupiahShort(this.value); } })));
const zoneBars = computed(() => ZONES.map((z) => ZONE_PRICE[z] / 1000));

const open = ref(false);
const editing = ref(null);
const f = reactive({});
const err = reactive({});
const askDelete = ref(false);
const target = ref(null);
const price = (v) => (v == null || v === '' ? null : Number(v));
function openNew() {
	editing.value = null;
	Object.assign(f, { name: '', cat: 'part', top: 100000, front: '', twin: '', minutes: 45, warranty: 30 });
	err.name = err.top = '';
	open.value = true;
}
function openEdit(r) {
	editing.value = r.id;
	Object.assign(f, { ...r, name: nameOf(r), top: r.top ?? '', front: r.front ?? '', twin: r.twin ?? '' });
	err.name = err.top = '';
	open.value = true;
}
function save() {
	err.name = f.name.trim().length >= 3 ? '' : t('validation.required');
	const prices = [price(f.top), price(f.front), price(f.twin)];
	err.top = prices.some((p) => p != null && p > 0) ? '' : t('validation.positive');
	if (err.name || err.top) return;
	const rec = { cat: f.cat, top: prices[0], front: prices[1], twin: prices[2], minutes: Number(f.minutes), warranty: Number(f.warranty) };
	if (editing.value) {
		rows.value = rows.value.map((r) => (r.id === editing.value ? { ...r, ...rec } : r));
		toast.success(t('toast.updated'));
	} else {
		const n = Math.max(...rows.value.map((r) => Number(r.id.slice(2)))) + 1;
		rows.value = [{ ...rec, id: `T-${String(n).padStart(2, '0')}`, key: `custom${n}`, label: f.name }, ...rows.value];
		toast.success(t('toast.created'));
	}
	open.value = false;
}
function remove() {
	rows.value = rows.value.filter((r) => r.id !== target.value.id);
	toast.success(t('toast.deleted'));
}

</script>

<template>
	<PageHeader :title="t('nav.tarif')" tag="T">
		<template #actions>
			<Button data-testid="open-modal" variant="ink" @click="openNew"><Plus class="size-4" aria-hidden="true" />{{ t('tarif.add') }}</Button>
		</template>
	</PageHeader>

	<div class="mb-4 grid gap-4 md:grid-cols-3">
		<Card :title="t('tarif.strip.cat')"><HBar :items="byCat" :aria-label="t('tarif.strip.cat')" /></Card>
		<Card :title="t('tarif.strip.type')"><HBar :items="byType" color="var(--c2)" :aria-label="t('tarif.strip.type')" /></Card>
		<Card :title="t('tarif.strip.zone')">
			<MiniBars :data="zoneBars" :labels="ZONES" color="var(--c3)" :aria-label="t('tarif.strip.zone')" />
			<p class="tek mt-2 text-muted">{{ t('tarif.strip.zoneUnit') }}</p>
		</Card>
	</div>

	<DataTable :rows="filtered" :columns="columns" :page-size="10" :search-keys="['id', 'label']" :search-placeholder="t('tarif.search')">
		<template #toolbar><Select v-model="fCat" :options="catOpts" :aria-label="t('tarif.col.cat')" class="w-44" /></template>
		<template #cell="{ row, col }">
			<template v-if="col.key === 'id'"><span class="font-mono text-xs font-bold">{{ row.id }}</span></template>
			<template v-else-if="col.key === 'label'"><span class="font-semibold">{{ row.label }}</span></template>
			<template v-else-if="col.key === 'cat'"><Badge>{{ t(`tarif.cat.${row.cat}`) }}</Badge></template>
			<template v-else-if="['top', 'front', 'twin'].includes(col.key)"><span v-if="row[col.key] != null" class="num font-semibold whitespace-nowrap">{{ formatRupiah(row[col.key]) }}</span><span v-else class="text-muted">{{ t('table.na') }}</span></template>
			<template v-else-if="col.key === 'minutes'"><span class="num">{{ t('tarif.min', { n: row.minutes }) }}</span></template>
			<template v-else-if="col.key === 'warranty'"><span class="num">{{ row.warranty ? t('tarif.days', { n: row.warranty }) : t('table.na') }}</span></template>
			<template v-else>{{ row[col.key] }}</template>
		</template>
		<template #actions="{ row }">
			<Button variant="ghost" size="icon" :aria-label="t('action.edit')" @click="openEdit(row)"><Pencil class="size-4" aria-hidden="true" /></Button>
			<Button variant="ghost" size="icon" :aria-label="t('action.delete')" @click="target = row; askDelete = true"><Trash2 class="size-4" aria-hidden="true" /></Button>
		</template>
	</DataTable>

	<Modal v-model:open="open" :title="editing ? t('tarif.edit') : t('tarif.add')" :description="editing ?? ''" size="lg">
		<form id="tarif-form" class="grid gap-4 sm:grid-cols-3" novalidate @submit.prevent="save">
			<Input v-model="f.name" :label="t('tarif.col.name')" :error="err.name" class="sm:col-span-2" required />
			<Select v-model="f.cat" :label="t('tarif.col.cat')" :options="catFormOpts" />
			<Input v-model="f.top" :label="t('machine.top')" type="number" min="0" step="5000" :error="err.top" />
			<Input v-model="f.front" :label="t('machine.front')" type="number" min="0" step="5000" />
			<Input v-model="f.twin" :label="t('machine.twin')" type="number" min="0" step="5000" />
			<Input v-model="f.minutes" :label="t('tarif.col.minutes')" type="number" min="0" />
			<Input v-model="f.warranty" :label="t('tarif.col.warranty')" type="number" min="0" />
		</form>
		<template #footer>
			<Button variant="outline" @click="open = false">{{ t('action.cancel') }}</Button>
			<Button type="submit" form="tarif-form" variant="ink">{{ t('action.save') }}</Button>
		</template>
	</Modal>
	<ConfirmDialog v-model:open="askDelete" :item="target ? nameOf(target) : ''" @confirm="remove" />
</template>
