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
import StackBar from '../../lib/charts/StackBar.vue';
import Donut from '../../lib/charts/Donut.vue';
import MiniBars from '../../lib/charts/MiniBars.vue';
import { makeOrders, KODE, MACHINE_TYPES, ORDER_STATUS, TECHS, REF } from '../../lib/data/mesin.js';
import { formatRupiah, formatDateTime } from '../../lib/utils/format.js';
import { toast } from '../../lib/stores/toast.js';
import { i18n, t } from '../../lib/i18n/index.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('nav.orders')} · ${t('brand.name')}`);
const rows = ref(makeOrders());
const fStatus = ref('all');
const fType = ref('all');
const TONE = { baru: 'warning', dijadwalkan: 'info', dikerjakan: 'accent', selesai: 'success', batal: 'danger' };
const SCOL = { baru: 'var(--c2)', dijadwalkan: 'var(--c3)', dikerjakan: 'var(--c4)', selesai: 'var(--c1)', batal: 'var(--muted)' };

const filtered = computed(() => rows.value.filter((r) => (fStatus.value === 'all' || r.status === fStatus.value) && (fType.value === 'all' || r.type === fType.value)));
const columns = computed(() => [
	{ key: 'id', label: t('orders.col.id'), sortable: true },
	{ key: 'customer', label: t('orders.col.customer'), sortable: true },
	{ key: 'type', label: t('orders.col.machine'), hideBelow: 'md', sortable: true },
	{ key: 'kode', label: t('orders.col.kode'), sortable: true },
	{ key: 'schedule', label: t('orders.col.schedule'), sortable: true },
	{ key: 'tech', label: t('orders.col.tech'), hideBelow: 'lg' },
	{ key: 'status', label: t('orders.col.status'), sortable: true },
	{ key: 'estimate', label: t('orders.col.estimate'), sortable: true, align: 'right' }
]);
const statusOpts = computed(() => [{ value: 'all', label: t('orders.filter.allStatus') }, ...ORDER_STATUS.map((s) => ({ value: s, label: t(`status.${s}`) }))]);
const typeOpts = computed(() => [{ value: 'all', label: t('orders.filter.allType') }, ...MACHINE_TYPES.map((s) => ({ value: s, label: t(`machine.${s}`) }))]);
const typeFormOpts = computed(() => MACHINE_TYPES.map((s) => ({ value: s, label: t(`machine.${s}`) })));
const kodeOpts = computed(() => KODE.map((k) => ({ value: k, label: `${k} ${t(`kode.${k}`)}` })));
const statusFormOpts = computed(() => ORDER_STATUS.map((s) => ({ value: s, label: t(`status.${s}`) })));
const techOpts = TECHS.map((x) => ({ value: x, label: x }));
const zoneOpts = ['A', 'B', 'C'].map((z) => ({ value: z, label: `${t('orders.zone')} ${z}` }));

const stat = computed(() => ORDER_STATUS.map((s) => ({ key: s, label: t(`status.${s}`), value: rows.value.filter((r) => r.status === s).length, color: SCOL[s] })));
const byType = computed(() => MACHINE_TYPES.map((k, i) => ({ key: k, label: t(`machine.${k}`), value: rows.value.filter((r) => r.type === k).length, color: ['var(--c1)', 'var(--c2)', 'var(--c3)'][i] })));
const week = computed(() => {
	const base = new Date(REF.getTime());
	const out = { data: [], labels: [] };
	for (let i = -3; i <= 3; i++) {
		const day = new Date(base.getTime() + i * 86400000);
		const key = day.toISOString().slice(0, 10);
		out.data.push(rows.value.filter((r) => r.schedule.slice(0, 10) === key).length);
		out.labels.push(new Intl.DateTimeFormat(i18n.intl, { weekday: 'narrow', timeZone: 'Asia/Jakarta' }).format(day));
	}
	return out;
});

const open = ref(false);
const editing = ref(null);
const f = reactive({});
const err = reactive({});
const askDelete = ref(false);
const target = ref(null);
const blank = () => ({ customer: '', phone: '', address: '', zone: 'A', type: 'top', capacity: 8, kode: 'E31', schedule: '2026-12-02T10:00', tech: TECHS[0], status: 'baru', estimate: 150000 });

function openNew() {
	editing.value = null;
	Object.assign(f, blank());
	Object.keys(err).forEach((k) => (err[k] = ''));
	open.value = true;
}
function openEdit(r) {
	editing.value = r.id;
	Object.assign(f, { ...r, schedule: r.schedule.slice(0, 16) });
	Object.keys(err).forEach((k) => (err[k] = ''));
	open.value = true;
}
function save() {
	err.customer = f.customer.trim().length >= 3 ? '' : t('validation.required');
	err.phone = /^08\d{2}-?\d{3,4}-?\d{3,5}$/.test(f.phone) ? '' : t('validation.phone');
	err.address = f.address.trim().length >= 8 ? '' : t('validation.required');
	err.estimate = Number(f.estimate) > 0 ? '' : t('validation.positive');
	if (err.customer || err.phone || err.address || err.estimate) return;
	const rec = { ...f, capacity: Number(f.capacity), estimate: Number(f.estimate), schedule: new Date(`${f.schedule}:00+07:00`).toISOString() };
	if (editing.value) {
		rows.value = rows.value.map((r) => (r.id === editing.value ? { ...r, ...rec } : r));
		toast.success(t('toast.updated'));
	} else {
		const n = Math.max(...rows.value.map((r) => Number(r.id.slice(3)))) + 1;
		rows.value = [{ ...rec, id: `OP-${String(n).padStart(4, '0')}` }, ...rows.value];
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
	<PageHeader :title="t('nav.orders')" tag="OP">
		<template #actions>
			<Button data-testid="open-modal" variant="ink" @click="openNew"><Plus class="size-4" aria-hidden="true" />{{ t('orders.add') }}</Button>
		</template>
	</PageHeader>

	<div class="mb-4 grid gap-4 md:grid-cols-3">
		<Card :title="t('orders.strip.status')"><StackBar :data="stat" :aria-label="t('orders.strip.status')" /></Card>
		<Card :title="t('orders.strip.type')"><Donut :data="byType" :size="96" :center-value="String(rows.length)" :center-label="t('orders.strip.total')" :aria-label="t('orders.strip.type')" /></Card>
		<Card :title="t('orders.strip.week')"><MiniBars :data="week.data" :labels="week.labels" :aria-label="t('orders.strip.week')" /></Card>
	</div>

	<DataTable :rows="filtered" :columns="columns" :search-keys="['id', 'customer', 'address', 'phone']" :search-placeholder="t('orders.search')">
		<template #toolbar>
			<Select v-model="fStatus" :options="statusOpts" :aria-label="t('orders.col.status')" class="w-44" />
			<Select v-model="fType" :options="typeOpts" :aria-label="t('orders.col.machine')" class="w-44" />
		</template>
		<template #cell="{ row, col }">
			<template v-if="col.key === 'id'"><span class="font-mono text-xs font-bold">{{ row.id }}</span></template>
			<template v-else-if="col.key === 'customer'"><span class="block font-semibold">{{ row.customer }}</span><span class="block max-w-56 truncate text-xs text-muted">{{ row.address }}</span><span class="mt-1 flex flex-wrap items-center gap-1.5 md:hidden"><span class="kode">{{ row.kode }}</span><Badge :tone="TONE[row.status]">{{ t(`status.${row.status}`) }}</Badge></span></template>
			<template v-else-if="col.key === 'type'">{{ t(`machine.${row.type}`) }} <span class="num text-muted">{{ t('machine.kg', { n: row.capacity }) }}</span></template>
			<template v-else-if="col.key === 'kode'"><span class="kode" :title="t(`kode.${row.kode}`)">{{ row.kode }}</span></template>
			<template v-else-if="col.key === 'schedule'"><span class="num whitespace-nowrap">{{ formatDateTime(row.schedule, i18n.intl) }}</span></template>
			<template v-else-if="col.key === 'status'"><Badge :tone="TONE[row.status]">{{ t(`status.${row.status}`) }}</Badge></template>
			<template v-else-if="col.key === 'estimate'"><span class="num font-semibold">{{ formatRupiah(row.estimate) }}</span></template>
			<template v-else>{{ row[col.key] }}</template>
		</template>
		<template #actions="{ row }">
			<Button variant="ghost" size="icon" :aria-label="t('action.edit')" @click="openEdit(row)"><Pencil class="size-4" aria-hidden="true" /></Button>
			<Button variant="ghost" size="icon" :aria-label="t('action.delete')" @click="target = row; askDelete = true"><Trash2 class="size-4" aria-hidden="true" /></Button>
		</template>
	</DataTable>

	<Modal v-model:open="open" :title="editing ? t('orders.edit') : t('orders.add')" :description="editing ?? ''" size="lg">
		<form id="order-form" class="grid gap-4 sm:grid-cols-2" novalidate @submit.prevent="save">
			<Input v-model="f.customer" :label="t('orders.col.customer')" :error="err.customer" required />
			<Input v-model="f.phone" :label="t('form.phone')" :error="err.phone" placeholder="0812-3300-2811" inputmode="tel" required />
			<Input v-model="f.address" :label="t('form.address')" :error="err.address" class="sm:col-span-2" required />
			<Select v-model="f.type" :label="t('orders.col.machine')" :options="typeFormOpts" />
			<Input v-model="f.capacity" :label="t('orders.capacity')" type="number" min="5" max="20" />
			<Select v-model="f.kode" :label="t('orders.col.kode')" :options="kodeOpts" />
			<Select v-model="f.zone" :label="t('orders.zone')" :options="zoneOpts" />
			<Input v-model="f.schedule" :label="t('orders.col.schedule')" type="datetime-local" />
			<Select v-model="f.tech" :label="t('orders.col.tech')" :options="techOpts" />
			<Select v-model="f.status" :label="t('orders.col.status')" :options="statusFormOpts" />
			<Input v-model="f.estimate" :label="t('orders.col.estimate')" type="number" min="0" step="5000" :error="err.estimate" />
		</form>
		<template #footer>
			<Button variant="outline" @click="open = false">{{ t('action.cancel') }}</Button>
			<Button type="submit" form="order-form" variant="ink">{{ t('action.save') }}</Button>
		</template>
	</Modal>
	<ConfirmDialog v-model:open="askDelete" :item="target?.id ?? ''" @confirm="remove" />
</template>
