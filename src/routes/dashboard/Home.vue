<script setup>
/** Kokpit padat: tabel KPI bersparkline, area omzet vs periode lalu, heatmap kalender, funnel, donat, peringkat, jam sibuk. */
import { computed } from 'vue';
import { ArrowUpRight, ArrowDownRight, Minus, Plus } from '@lucide/vue';
import Card from '../../lib/components/Card.vue';
import Button from '../../lib/components/Button.vue';
import Badge from '../../lib/components/Badge.vue';
import PageHeader from '../../lib/components/PageHeader.vue';
import Spark from '../../lib/charts/Spark.vue';
import AreaCompare from '../../lib/charts/AreaCompare.vue';
import CalHeat from '../../lib/charts/CalHeat.vue';
import HourHeat from '../../lib/charts/HourHeat.vue';
import Funnel from '../../lib/charts/Funnel.vue';
import Donut from '../../lib/charts/Donut.vue';
import HBar from '../../lib/charts/HBar.vue';
import { makeDashboard, makeOrders, REF } from '../../lib/data/mesin.js';
import { formatRupiah, formatDate, formatDateTime, formatNumber } from '../../lib/utils/format.js';
import { i18n, t, tm } from '../../lib/i18n/index.js';
import { link } from '../../lib/utils/paths.js';
import { useTitle } from '../../lib/utils/head.js';

useTitle(() => `${t('dash.title')} · ${t('brand.name')}`);
const d = makeDashboard();
const orders = makeOrders();

const kpis = computed(() =>
	d.kpi.map((k) => {
		const delta = k.prev ? (k.value - k.prev) / k.prev : 0;
		const good = k.invert ? delta <= 0 : delta >= 0;
		const fmt = (v) => (k.fmt === 'rp' ? formatRupiah(v) : k.fmt === 'min' ? t('dash.minutes', { n: v }) : formatNumber(v, i18n.intl));
		return { ...k, label: t(`dash.kpi.${k.key}`), shown: fmt(k.value), delta, good, flat: Math.abs(delta) < 0.005 };
	})
);
const days30 = computed(() => Array.from({ length: 30 }, (_, i) => new Intl.DateTimeFormat(i18n.intl, { day: 'numeric', month: 'short', timeZone: 'Asia/Jakarta' }).format(new Date(REF.getTime() - (29 - i) * 86400000))));
const dow = computed(() => tm('dash.dow'));
const hourLabels = ['08', '09', '10', '11', '12', '13', '14', '15', '16', '17'];
const codeData = computed(() => d.codes.map((c, i) => ({ ...c, label: `${c.key} ${t(`kode.${c.key}`)}`, color: ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)', 'var(--muted)'][i] })));
const totalCodes = computed(() => d.codes.reduce((s, c) => s + c.value, 0));
const funnel = computed(() => d.funnel.map((f) => ({ label: t(`dash.funnel.${f.key}`), value: f.value })));
const parts = computed(() => d.parts.map((p) => ({ label: p.key, value: p.value })));
const today = computed(() =>
	orders
		.filter((o) => o.status === 'dijadwalkan' || o.status === 'dikerjakan')
		.sort((a, b) => a.schedule.localeCompare(b.schedule))
		.slice(0, 5)
);
const TONE = { baru: 'warning', dijadwalkan: 'info', dikerjakan: 'accent', selesai: 'success', batal: 'danger' };
const calTip = (i, v) => `${dow.value[i % 7]}, ${t('dash.weekN', { n: Math.floor(i / 7) + 1 })}: ${t('dash.orderN', { n: v })}`;
const hourTip = (di, hi, v) => `${dow.value[di]} ${hourLabels[hi]}.00: ${t('dash.callN', { n: v })}`;
</script>

<template>
	<PageHeader :title="t('dash.title')" tag="E00">
		<template #actions>
			<span class="tek num">{{ formatDate(REF, 'long', i18n.intl) }}</span>
			<Button :href="link('/dashboard/order-panggilan')" variant="ink" size="sm"><Plus class="size-4" aria-hidden="true" />{{ t('dash.newOrder') }}</Button>
		</template>
	</PageHeader>

	<div class="grid grid-cols-1 gap-4 xl:grid-cols-12">
		<Card :title="t('dash.kpi.title')" tag="K1" class="xl:col-span-5" :padded="false">
			<table class="w-full text-sm">
				<caption class="sr-only">{{ t('dash.kpi.title') }}</caption>
				<thead class="sr-only"><tr><th>{{ t('dash.kpi.metric') }}</th><th>{{ t('dash.kpi.today') }}</th><th>{{ t('dash.kpi.delta') }}</th><th>{{ t('dash.kpi.trend') }}</th></tr></thead>
				<tbody>
					<tr v-for="k in kpis" :key="k.key" class="border-b-2 border-line-soft last:border-b-0">
						<th scope="row" class="py-2.5 pr-1 pl-4 text-left text-[13px] font-semibold">{{ k.label }}</th>
						<td class="num px-1 py-2.5 text-right text-[15px] font-bold whitespace-nowrap">{{ k.shown }}</td>
						<td class="px-1 py-2.5 text-right">
							<span :class="['num inline-flex items-center gap-0.5 font-mono text-[11px] font-bold', k.flat ? 'text-muted' : k.good ? 'text-ok' : 'text-bad']">
								<Minus v-if="k.flat" class="size-3.5" aria-hidden="true" /><ArrowUpRight v-else-if="k.delta > 0" class="size-3.5" aria-hidden="true" /><ArrowDownRight v-else class="size-3.5" aria-hidden="true" />
								{{ Math.abs(k.delta * 100).toFixed(0) }}%
							</span>
						</td>
						<td class="hidden py-2.5 pr-4 pl-1 sm:table-cell"><Spark :data="k.spark" :label="k.label" :color="k.good ? 'var(--c1)' : 'var(--c2)'" class="ml-auto" /></td>
					</tr>
				</tbody>
			</table>
		</Card>

		<Card :title="t('dash.revenue.title')" tag="K2" class="xl:col-span-7">
			<template #actions>
				<span class="flex items-center gap-1.5 text-[11px]"><span class="h-0.5 w-5 bg-[var(--c1)]" style="height: 3px"></span>{{ t('dash.revenue.now') }}</span>
				<span class="flex items-center gap-1.5 text-[11px]"><span class="w-5 border-t-[3px] border-dashed border-[var(--c3)]"></span>{{ t('dash.revenue.prev') }}</span>
			</template>
			<AreaCompare :data="d.omzet" :prev="d.omzetPrev" :labels="days30" :now-label="t('dash.revenue.now')" :prev-label="t('dash.revenue.prev')" :aria-label="t('dash.revenue.aria')" />
		</Card>

		<Card :title="t('dash.cal.title')" tag="K3" class="xl:col-span-5">
			<CalHeat :data="d.cal" :days="dow" :tip-text="calTip" :aria-label="t('dash.cal.aria')" />
			<p class="tek mt-3 text-muted">{{ t('dash.cal.legend') }}</p>
		</Card>

		<Card :title="t('dash.funnel.title')" tag="K4" class="xl:col-span-3">
			<Funnel :steps="funnel" :aria-label="t('dash.funnel.aria')" />
			<p class="tek num mt-3 text-muted">{{ t('dash.funnel.rate', { p: Math.round((d.funnel[4].value / d.funnel[0].value) * 100) }) }}</p>
		</Card>

		<Card :title="t('dash.codes.title')" tag="K5" class="xl:col-span-4">
			<Donut :data="codeData" :center-value="String(totalCodes)" :center-label="t('dash.codes.center')" :aria-label="t('dash.codes.aria')" :size="124" />
		</Card>

		<Card :title="t('dash.parts.title')" tag="K6" class="xl:col-span-4">
			<HBar :items="parts" :aria-label="t('dash.parts.aria')" />
		</Card>

		<Card :title="t('dash.hours.title')" tag="K7" class="xl:col-span-4">
			<HourHeat :data="d.hours" :days="dow.slice(0, 6)" :hours="hourLabels" :tip-text="hourTip" :aria-label="t('dash.hours.aria')" />
		</Card>

		<Card :title="t('dash.today.title')" tag="K8" class="xl:col-span-4" :padded="false">
			<ul>
				<li v-for="o in today" :key="o.id" class="flex items-center gap-2 border-b-2 border-line-soft px-4 py-2.5 text-sm last:border-b-0">
					<span class="kode shrink-0">{{ o.kode }}</span>
					<span class="min-w-0 flex-1"><span class="block truncate font-semibold">{{ o.customer }}</span><span class="num block font-mono text-[11px] text-muted">{{ formatDateTime(o.schedule, i18n.intl) }}</span></span>
					<Badge :tone="TONE[o.status]">{{ t(`status.${o.status}`) }}</Badge>
				</li>
			</ul>
		</Card>
	</div>
</template>
