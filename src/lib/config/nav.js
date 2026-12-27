/**
 * Navigasi dashboard: modul di bar atas, sub-menu modul aktif di sidebar.
 * `label` = KUNCI i18n. `href` tanpa base path.
 */
import { Gauge, Truck, Boxes, Settings, LayoutDashboard, ClipboardList, History, Package, ReceiptText, Store } from '@lucide/vue';

export const MODULES = [
	{ id: 'kokpit', label: 'nav.kokpit', icon: Gauge, href: '/dashboard', items: [{ href: '/dashboard', label: 'nav.dashboard', icon: LayoutDashboard }] },
	{
		id: 'lapangan',
		label: 'nav.lapangan',
		icon: Truck,
		href: '/dashboard/order-panggilan',
		items: [
			{ href: '/dashboard/order-panggilan', label: 'nav.orders', icon: ClipboardList },
			{ href: '/dashboard/riwayat-unit', label: 'nav.units', icon: History }
		]
	},
	{
		id: 'gudang',
		label: 'nav.gudang',
		icon: Boxes,
		href: '/dashboard/stok-part',
		items: [
			{ href: '/dashboard/stok-part', label: 'nav.parts', icon: Package },
			{ href: '/dashboard/biaya-servis', label: 'nav.tarif', icon: ReceiptText }
		]
	},
	{ id: 'atur', label: 'nav.settings', icon: Settings, href: '/dashboard/settings', items: [{ href: '/dashboard/settings', label: 'nav.profile', icon: Store }] }
];

/** @param {string} path */
export function moduleFor(path) {
	const p = path.length > 1 ? path.replace(/\/$/, '') : path;
	return MODULES.find((m) => m.items.some((i) => i.href === p)) ?? MODULES[0];
}

export const NAV_LABELS = Object.fromEntries(MODULES.flatMap((m) => m.items.map((i) => [i.href, i.label])));
