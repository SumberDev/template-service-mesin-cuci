<script setup>
import { computed, reactive, ref } from 'vue';
import { Plus, Pencil, Trash2, History, Check } from '@lucide/vue';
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
import MiniBars from '../../lib/charts/MiniBars.vue';
import { makeUnitHistory, ACTIONS, MACHINE_TYPES, TECHS, REF } from '../../lib/data/mesin.js';
import { formatRupiah, formatRupiahShort, formatDate } from '../../lib/utils/format.js';
import { toast } from '../../lib/stores/toast.js';
import { i18n, t } from '../../lib/i18n/index.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('nav.units')} · ${t('brand.name')}`);
const rows = ref(makeUnitHistory());
const fAction = ref('all');
const active = (r) => r.warrantyUntil >= REF.toISOString();

const filtered = computed(() => rows.value.filter((r) => fAction.value === 'all' || r.action === fAction.value));
const columns = computed(() => [
	{ key: 'date', label: t('units.col.date'), sortable: true },
	{ key: 'unitId', label: t('units.col.unit'), sortable: true },
	{ key: 'owner', label: t('units.col.owner'), sortable: true, hideBelow: 'md' },
	{ key: 'action', label: t('units.col.action'), sortable: true },
	{ key: 'tech', label: t('units.col.tech'), hideBelow: 'lg' },
	{ key: 'cost', label: t('units.col.cost'), sortable: true, align: 'right' },
	{ key: 'warranty', label: t('units.col.warranty') }
]);
const actionOpts = computed(() => [{ value: 'all', label: t('units.filter.all') }, ...ACTIONS.map((a) => ({ value: a, label: t(`units.act.${a}`) }))]);
const actionFormOpts = computed(() => ACTIONS.map((a) => ({ value: a, label: t(`units.act.${a}`) })));
const typeOpts = computed(() => MACHINE_TYPES.map((k) => ({ value: k, label: t(`machine.${k}`) })));
const techOpts = TECHS.map((x) => ({ value: x, label: x }));

const topActions = computed(() => ACTIONS.map((a) => ({ label: t(`units.act.${a}`), value: rows.value.filter((r) => r.action === a).length })).sort((a, b) => b.value - a.value).slice(0, 5));
const warranty = computed(() => {
	const a = rows.value.filter(active).length;
	return [{ key: 'on', label: t('units.warranty.on'), value: a, color: 'var(--c1)' }, { key: 'off', label: t('units.warranty.off'), value: rows.value.length - a, color: 'var(--c3)' }];
});
const months = computed(() => {
	const sums = Array(6).fill(0);
	const labels = [];
	for (let i = 5; i >= 0; i--) {
		const d = new Date(Date.UTC(2026, 11 - i, 15));
		labels.push(new Intl.DateTimeFormat(i18n.intl, { month: 'short', timeZone: 'UTC' }).format(d));
	}
	rows.value.forEach((r) => {
		const d = new Date(r.date);
		const idx = 5 - ((2026 - d.getUTCFullYear()) * 12 + (11 - d.getUTCMonth()));
		if (idx >= 0 && idx < 6) sums[idx] += r.cost;
	});
	return { sums: sums.map((v) => Math.round(v / 1000)), labels };
});

const open = ref(false);
const editing = ref(null);
const f = reactive({});
const err = reactive({});
const askDelete = ref(false);
const target = ref(null);
const detail = ref(false);
const history = computed(() => (target.value ? rows.value.filter((r) => r.unitId === target.value.unitId) : []));
const blank = () => ({ unitId: 'U-027', owner: '', type: 'top', capacity: 8, year: 2020, action: 'dinamo', tech: TECHS[0], date: '2026-12-01', cost: 450000, returned: true });

function openNew() {
	editing.value = null;
	Object.assign(f, blank());
	err.owner = err.cost = '';
	open.value = true;
}
function openEdit(r) {
	editing.value = r.id;
	Object.assign(f, { ...r, date: r.date.slice(0, 10) });
	err.owner = err.cost = '';
	open.value = true;
}
function save() {
	err.owner = f.owner.trim().length >= 3 ? '' : t('validation.required');
	err.cost = Number(f.cost) > 0 ? '' : t('validation.positive');
	if (err.owner || err.cost) return;
	const date = new Date(`${f.date}T09:00:00+07:00`);
	const rec = { ...f, capacity: Number(f.capacity), year: Number(f.year), cost: Number(f.cost), date: date.toISOString(), warrantyUntil: new Date(date.getTime() + 30 * 86400000).toISOString() };
	if (editing.value) {
		rows.value = rows.value.map((r) => (r.id === editing.value ? { ...r, ...rec } : r));
		toast.success(t('toast.updated'));
	} else {
		const n = Math.max(...rows.value.map((r) => Number(r.id.slice(3)))) + 1;
		rows.value = [{ ...rec, id: `SV-${String(n).padStart(4, '0')}`, part: t(`units.act.${f.action}`) }, ...rows.value];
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
	<PageHeader :title="t('nav.units')" tag="SV">
		<template #actions>
			<Button data-testid="open-modal" variant="ink" @click="openNew"><Plus class="size-4" aria-hidden="true" />{{ t('units.add') }}</Button>
		</template>
	</PageHeader>

	<div class="mb-4 grid gap-4 md:grid-cols-3">
		<Card :title="t('units.strip.actions')"><HBar :items="topActions" :aria-label="t('units.strip.actions')" /></Card>
		<Card :title="t('units.strip.warranty')"><Donut :data="warranty" :size="96" :center-value="String(rows.length)" :center-label="t('units.strip.records')" :aria-label="t('units.strip.warranty')" /></Card>
		<Card :title="t('units.strip.cost')">
			<MiniBars :data="months.sums" :labels="months.labels" color="var(--c2)" :aria-label="t('units.strip.cost')" />
			<p class="tek mt-2 text-muted">{{ t('units.strip.costUnit') }}</p>
		</Card>
	</div>

	<DataTable :rows="filtered" :columns="columns" :search-keys="['id', 'unitId', 'owner', 'part']" :search-placeholder="t('units.search')">
		<template #toolbar><Select v-model="fAction" :options="actionOpts" :aria-label="t('units.col.action')" class="w-52" /></template>
		<template #cell="{ row, col }">
			<template v-if="col.key === 'date'"><span class="num whitespace-nowrap">{{ formatDate(row.date, 'medium', i18n.intl) }}</span></template>
			<template v-else-if="col.key === 'unitId'"><span class="block font-mono text-xs font-bold">{{ row.unitId }}</span><span class="block text-xs text-muted">{{ t(`machine.${row.type}`) }} {{ t('machine.kg', { n: row.capacity }) }}, {{ row.year }}</span></template>
			<template v-else-if="col.key === 'action'"><span class="font-semibold">{{ t(`units.act.${row.action}`) }}</span><span class="block text-xs text-muted">{{ row.part }}<Check v-if="row.returned" class="ml-1 inline size-3 text-ok" :aria-label="t('units.returned')" /></span></template>
			<template v-else-if="col.key === 'cost'"><span class="num font-semibold">{{ formatRupiah(row.cost) }}</span></template>
			<template v-else-if="col.key === 'warranty'"><Badge :tone="active(row) ? 'success' : 'neutral'">{{ active(row) ? t('units.warranty.on') : t('units.warranty.off') }}</Badge></template>
			<template v-else>{{ row[col.key] }}</template>
		</template>
		<template #actions="{ row }">
			<Button variant="ghost" size="icon" :aria-label="t('units.timeline')" @click="target = row; detail = true"><History class="size-4" aria-hidden="true" /></Button>
			<Button variant="ghost" size="icon" :aria-label="t('action.edit')" @click="openEdit(row)"><Pencil class="size-4" aria-hidden="true" /></Button>
			<Button variant="ghost" size="icon" :aria-label="t('action.delete')" @click="target = row; askDelete = true"><Trash2 class="size-4" aria-hidden="true" /></Button>
		</template>
	</DataTable>

	<Modal v-model:open="open" :title="editing ? t('units.edit') : t('units.add')" size="lg">
		<form id="unit-form" class="grid gap-4 sm:grid-cols-2" novalidate @submit.prevent="save">
			<Input v-model="f.owner" :label="t('units.col.owner')" :error="err.owner" required />
			<Input v-model="f.unitId" :label="t('units.col.unit')" />
			<Select v-model="f.type" :label="t('orders.col.machine')" :options="typeOpts" />
			<Input v-model="f.capacity" :label="t('orders.capacity')" type="number" min="5" max="20" />
			<Select v-model="f.action" :label="t('units.col.action')" :options="actionFormOpts" />
			<Select v-model="f.tech" :label="t('units.col.tech')" :options="techOpts" />
			<Input v-model="f.date" :label="t('units.col.date')" type="date" />
			<Input v-model="f.cost" :label="t('units.col.cost')" type="number" min="0" step="5000" :error="err.cost" />
		</form>
		<template #footer>
			<Button variant="outline" @click="open = false">{{ t('action.cancel') }}</Button>
			<Button type="submit" form="unit-form" variant="ink">{{ t('action.save') }}</Button>
		</template>
	</Modal>

	<Modal v-model:open="detail" :title="t('units.timeline')" :description="target?.unitId ?? ''">
		<ol class="grid gap-3 border-l-[3px] border-line pl-4">
			<li v-for="h in history" :key="h.id" class="relative">
				<span class="absolute top-1.5 -left-[1.4rem] size-3 border-2 border-line bg-block-a"></span>
				<p class="num font-mono text-[11px] font-bold">{{ formatDate(h.date, 'medium', i18n.intl) }} · {{ h.id }}</p>
				<p class="font-semibold">{{ t(`units.act.${h.action}`) }} <span class="num font-normal text-muted">{{ formatRupiahShort(h.cost) }}</span></p>
				<p class="text-xs text-muted">{{ h.tech }}</p>
			</li>
		</ol>
	</Modal>
	<ConfirmDialog v-model:open="askDelete" :item="target?.id ?? ''" @confirm="remove" />
</template>
