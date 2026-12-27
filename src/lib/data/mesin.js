/**
 * Data dummy Giman Service (deterministik, seeded). Teks tampilan (nama layanan, status, kode)
 * dirujuk lewat kunci i18n; hanya nama orang, alamat, dan nama part yang berupa data.
 */
import { createRng, FIRST_NAMES, LAST_NAMES, REF_DATE, code } from './dummy.js';

export const KODE = ['E11', 'E21', 'E31', 'E41', 'E51', 'E61'];
export const MACHINE_TYPES = ['top', 'front', 'twin'];
export const ZONES = ['A', 'B', 'C'];
export const ZONE_PRICE = { A: 25000, B: 40000, C: 65000 };
export const ORDER_STATUS = ['baru', 'dijadwalkan', 'dikerjakan', 'selesai', 'batal'];
export const TECHS = ['Wawan Hartono', 'Yudha Prasetyo', 'Giman Suryadi'];

const STREETS = [
	'Jl. Gajahmungkur Raya', 'Jl. Sampangan', 'Jl. Pandanaran', 'Jl. Setiabudi', 'Jl. Banyumanik Raya', 'Jl. Tembalang Selatan',
	'Jl. Ngesrep Timur', 'Jl. Kelud Raya', 'Jl. Telaga Bodas', 'Jl. Jangli Raya', 'Jl. Sendangguwo', 'Jl. Kedungmundu Raya',
	'Jl. Pamularsih', 'Jl. Mangkang Wetan', 'Jl. Karangrejo Utara', 'Jl. Siliwangi'
];
const AREAS = ['Bendan Ngisor', 'Sampangan', 'Tinjomoyo', 'Pudakpayung', 'Gisikdrono', 'Karangayu', 'Srondol Wetan', 'Sendangmulyo', 'Jatingaleh', 'Ngaliyan'];

/** @param {ReturnType<typeof createRng>} rng */
function who(rng) {
	const name = `${rng.pick(FIRST_NAMES)} ${rng.pick(LAST_NAMES)}`;
	const phone = `08${rng.pick(['12', '13', '21', '52', '57', '77', '81', '95'])}-${rng.digits(4)}-${rng.digits(4)}`;
	const address = `${rng.pick(STREETS)} No. ${rng.int(1, 120)}, ${rng.pick(AREAS)}, Semarang`;
	return { name, phone, address };
}

const CAPACITY = { top: [7, 8, 9, 10], front: [7, 8, 9], twin: [7, 8, 10] };

/** @param {number} [count] */
export function makeOrders(count = 42, seed = 31) {
	const rng = createRng(seed);
	return Array.from({ length: count }, (_, i) => {
		const w = who(rng);
		const type = rng.weighted(MACHINE_TYPES, [5, 3, 2]);
		const status = rng.weighted(ORDER_STATUS, [3, 4, 2, 9, 1]);
		const day = status === 'selesai' || status === 'batal' ? -rng.int(1, 14) : rng.int(0, 4);
		const d = new Date(REF_DATE.getTime() + day * 86400000);
		d.setHours(rng.int(8, 16), rng.pick([0, 30]), 0, 0);
		const kode = rng.weighted(KODE, [3, 3, 5, 2, 3, 2]);
		return {
			id: code(count + 140 - i, 'OP', 4),
			customer: w.name,
			phone: w.phone,
			address: w.address,
			zone: rng.weighted(ZONES, [5, 3, 1]),
			type,
			capacity: rng.pick(CAPACITY[type]),
			kode,
			schedule: d.toISOString(),
			tech: rng.pick(TECHS),
			status,
			estimate: rng.money(120000, 950000, 5000)
		};
	});
}

export const ACTIONS = ['dinamo', 'seal', 'pompa', 'modul', 'belt', 'gearbox', 'selang', 'bearing', 'timer'];
const PART_FOR = {
	dinamo: 'Dinamo pencuci',
	seal: 'Seal pintu',
	pompa: 'Pompa buang',
	modul: 'PCB modul',
	belt: 'V-belt',
	gearbox: 'Gearbox',
	selang: 'Selang inlet',
	bearing: 'Bearing tabung',
	timer: 'Timer pencuci'
};

export function makeUnitHistory(count = 44, seed = 47) {
	const rng = createRng(seed);
	const units = Array.from({ length: 26 }, (_, i) => {
		const w = who(rng);
		const type = rng.weighted(MACHINE_TYPES, [5, 3, 2]);
		return { unitId: code(i + 1, 'U', 3), owner: w.name, type, capacity: rng.pick(CAPACITY[type]), year: rng.int(2011, 2024) };
	});
	return Array.from({ length: count }, (_, i) => {
		const u = rng.pick(units);
		const action = rng.pick(ACTIONS);
		const date = rng.bool(0.35) ? rng.pastDate(34) : rng.pastDate(420);
		const warranty = new Date(date.getTime() + 30 * 86400000);
		return {
			id: code(count - i, 'SV', 4),
			...u,
			action,
			part: PART_FOR[action],
			tech: rng.pick(TECHS),
			date: date.toISOString(),
			cost: rng.money(85000, 1250000, 5000),
			warrantyUntil: warranty.toISOString(),
			returned: rng.bool(0.93)
		};
	}).sort((a, b) => b.date.localeCompare(a.date));
}

export const PART_CATS = ['motor', 'mekanik', 'listrik', 'air', 'modul'];
const PART_BASE = [
	['Dinamo pencuci top loading 8 kg', 'motor', 'top', 650000],
	['Dinamo pengering 2 tabung 150W', 'motor', 'twin', 420000],
	['Dinamo pencuci 2 tabung 90W', 'motor', 'twin', 380000],
	['Dinamo inverter front loading', 'motor', 'front', 1250000],
	['Timer pencuci 2 tabung 15 menit', 'listrik', 'twin', 95000],
	['Timer pengering 2 tabung', 'listrik', 'twin', 85000],
	['Gearbox top loading 8 kg', 'mekanik', 'top', 540000],
	['Gearbox top loading 10 kg', 'mekanik', 'top', 610000],
	['V-belt A-33', 'mekanik', 'top', 45000],
	['V-belt 1270 J5', 'mekanik', 'front', 65000],
	['Bearing tabung front loading (set)', 'mekanik', 'front', 380000],
	['Bearing pulsator top loading', 'mekanik', 'top', 120000],
	['Shock absorber front loading', 'mekanik', 'front', 175000],
	['Kaki mesin karet (4 pcs)', 'mekanik', 'semua', 50000],
	['Selang inlet 1,5 m', 'air', 'semua', 55000],
	['Selang inlet 3 m', 'air', 'semua', 85000],
	['Selang buang 2 m', 'air', 'semua', 70000],
	['Katup solenoid air ganda', 'air', 'front', 140000],
	['Katup solenoid air tunggal', 'air', 'top', 90000],
	['Pompa buang front loading', 'air', 'front', 215000],
	['Pompa buang top loading', 'air', 'top', 160000],
	['Seal pintu front loading', 'air', 'front', 245000],
	['Karet drain top loading', 'air', 'top', 60000],
	['Kunci pintu elektrik (door lock)', 'listrik', 'front', 185000],
	['Kapasitor 12 µF', 'listrik', 'twin', 35000],
	['Kapasitor 16 µF', 'listrik', 'top', 42000],
	['Sensor level air', 'listrik', 'top', 78000],
	['Kabel power dan steker', 'listrik', 'semua', 48000],
	['PCB modul top loading 8 kg', 'modul', 'top', 480000],
	['PCB modul top loading 10 kg', 'modul', 'top', 560000],
	['PCB modul front loading 7 kg', 'modul', 'front', 890000],
	['Panel tombol front loading', 'modul', 'front', 330000]
];

export function makeParts(seed = 53) {
	const rng = createRng(seed);
	return PART_BASE.map(([name, cat, type, price], i) => {
		const min = rng.int(2, 6);
		const stock = rng.weighted([rng.int(0, 1), rng.int(2, min + 1), rng.int(min + 2, 18)], [2, 3, 6]);
		return {
			id: code(i + 1, 'P', 3),
			name,
			cat,
			type,
			stock,
			min,
			cost: Math.round((price * 0.72) / 500) * 500,
			price,
			rack: `R${rng.int(1, 4)}-${rng.pick(['A', 'B', 'C', 'D'])}`,
			used30: rng.int(0, 14)
		};
	});
}

/** Tarif jasa: harga per tipe mesin (null = tidak ada untuk tipe itu). */
export const TARIF_CATS = ['cek', 'bongkar', 'cuci', 'part', 'setel'];
export const TARIF = [
	['cek', 'cek', 50000, 50000, 50000, 30, 0],
	['bongkarTabung', 'bongkar', 250000, 350000, 200000, 120, 30],
	['cuciMesin', 'cuci', 150000, 200000, 120000, 90, 0],
	['kurasSaluran', 'cuci', 80000, 110000, 70000, 45, 0],
	['dinamoPencuci', 'part', 450000, 700000, 300000, 120, 90],
	['dinamoPengering', 'part', null, null, 350000, 90, 90],
	['timer', 'part', null, null, 160000, 40, 60],
	['gearbox', 'part', 600000, null, null, 120, 90],
	['belt', 'part', 100000, 140000, 90000, 45, 30],
	['selangInlet', 'part', 90000, 110000, 80000, 30, 30],
	['modul', 'part', 650000, 1100000, null, 60, 90],
	['pompaBuang', 'part', 250000, 340000, 220000, 60, 60],
	['sealPintu', 'part', null, 420000, null, 90, 60],
	['bearing', 'part', 350000, 650000, 300000, 150, 90],
	['kapasitor', 'part', 90000, null, 80000, 30, 30],
	['solenoid', 'part', 160000, 240000, null, 45, 60],
	['kunciPintu', 'part', null, 300000, null, 60, 60],
	['karetDrain', 'part', 110000, null, null, 40, 30],
	['shock', 'part', null, 320000, null, 75, 60],
	['kakiMesin', 'part', 85000, 90000, 80000, 20, 30],
	['sensorAir', 'part', 130000, null, null, 40, 30],
	['tombolPanel', 'part', null, 450000, null, 60, 60],
	['setelUlang', 'setel', 75000, 90000, 65000, 30, 7],
	['pasangBaru', 'setel', 120000, 150000, 100000, 60, 0],
	['pindahMesin', 'setel', 150000, 180000, 130000, 75, 0],
	['perbaikiBocor', 'setel', 140000, 210000, 120000, 60, 30],
	['kabelSteker', 'part', 95000, 110000, 90000, 30, 30]
].map(([key, cat, top, front, twin, minutes, warranty], i) => ({
	id: code(i + 1, 'T', 2),
	key,
	cat,
	top,
	front,
	twin,
	minutes,
	warranty
}));

/** Layanan yang tampil di daftar tarif landing (urutan tampil). */
export const LANDING_TARIF = ['cek', 'cuciMesin', 'bongkarTabung', 'dinamoPencuci', 'belt', 'selangInlet', 'pompaBuang', 'bearing', 'modul', 'setelUlang'];

/** Deret harian dengan pola mingguan (ramai Sabtu dan Senin). */
function daily(rng, days, base, spread) {
	return Array.from({ length: days }, (_, i) => {
		const dow = (i + 1) % 7;
		const lift = dow === 0 ? 0.55 : dow === 6 ? 1.2 : dow === 1 ? 1.15 : 1;
		return Math.round((base * lift * (1 + rng.float(-spread, spread))) / 1000) * 1000;
	});
}

export function makeDashboard(seed = 71) {
	const rng = createRng(seed);
	const omzet = daily(rng, 30, 1350000, 0.28);
	const omzetPrev = daily(rng, 30, 1180000, 0.25);
	const spark = (base, spread, n = 14) => Array.from({ length: n }, () => Math.max(0, Math.round(base * (1 + rng.float(-spread, spread)))));
	const kpi = [
		{ key: 'orders', value: 9, prev: 7, fmt: 'num', spark: spark(8, 0.4) },
		{ key: 'done', value: 6, prev: 6, fmt: 'num', spark: spark(6, 0.4) },
		{ key: 'revenue', value: omzet[29], prev: omzet[28], fmt: 'rp', spark: omzet.slice(16) },
		{ key: 'ticket', value: 412000, prev: 388000, fmt: 'rp', spark: spark(400000, 0.15) },
		{ key: 'response', value: 38, prev: 46, fmt: 'min', spark: spark(42, 0.25), invert: true },
		{ key: 'claims', value: 1, prev: 2, fmt: 'num', spark: spark(1.4, 0.8), invert: true }
	];
	const cal = Array.from({ length: 84 }, (_, i) => {
		const dow = (i + 1) % 7;
		const base = dow === 0 ? 1.5 : dow === 6 ? 7 : dow === 1 ? 6 : 5;
		return Math.max(0, Math.round(base + rng.float(-2.5, 3)));
	});
	const hours = Array.from({ length: 6 }, (_, d) =>
		Array.from({ length: 10 }, (_, h) => {
			const peak = h >= 1 && h <= 3 ? 1 : h >= 7 && h <= 8 ? 0.7 : 0.35;
			const day = d === 0 ? 1.2 : d === 5 ? 1.15 : 1;
			return Math.max(0, Math.round(rng.float(0, 5) * peak * day));
		})
	);
	return {
		omzet,
		omzetPrev,
		kpi,
		cal,
		hours,
		funnel: [
			{ key: 'call', value: 186 },
			{ key: 'booked', value: 151 },
			{ key: 'visit', value: 139 },
			{ key: 'service', value: 118 },
			{ key: 'paid', value: 112 }
		],
		codes: [
			{ key: 'E31', value: 34 },
			{ key: 'E21', value: 22 },
			{ key: 'E51', value: 19 },
			{ key: 'E11', value: 15 },
			{ key: 'E61', value: 12 },
			{ key: 'E41', value: 8 }
		],
		parts: [
			{ key: 'Dinamo pencuci', value: 18 },
			{ key: 'Selang inlet', value: 16 },
			{ key: 'V-belt', value: 14 },
			{ key: 'Pompa buang', value: 11 },
			{ key: 'PCB modul', value: 8 },
			{ key: 'Seal pintu', value: 6 }
		]
	};
}

export const REF = REF_DATE;
