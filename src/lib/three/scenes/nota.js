/**
 * Adegan 3D: satu nota servis kertas yang melengkung halus, bertekstur cetak, mengikuti pointer.
 * Hanya file di folder ini yang boleh mengimpor 'three'.
 */
import {
	WebGLRenderer,
	Scene,
	PerspectiveCamera,
	PlaneGeometry,
	Mesh,
	MeshStandardMaterial,
	CanvasTexture,
	SRGBColorSpace,
	ACESFilmicToneMapping,
	DoubleSide,
	DirectionalLight,
	HemisphereLight,
	Group
} from 'three';

const W = 1.5;
const H = 2.2;
/** @param {number} n */
const hex = (n) => `#${n.toString(16).padStart(6, '0')}`;

/** Gambar cetakan nota ke canvas 2D. @param {Record<string, number>} colors */
function paint(cv, colors) {
	const g = cv.getContext('2d');
	const w = cv.width;
	const h = cv.height;
	g.fillStyle = '#f7f2e1';
	g.fillRect(0, 0, w, h);
	// serat kertas halus
	for (let i = 0; i < 260; i++) {
		g.fillStyle = `rgba(90,80,50,${0.012 + ((i * 7) % 10) / 900})`;
		g.fillRect((i * 97) % w, (i * 53) % h, 1 + (i % 3), 1);
	}
	g.fillStyle = hex(colors.accent);
	g.fillRect(0, 0, w, 78);
	const ink = '#26301f';
	g.fillStyle = ink;
	g.font = '700 40px Georgia, serif';
	g.fillText('GIMAN SERVICE', 34, 52);
	g.font = '600 20px ui-monospace, Menlo, monospace';
	g.fillText('NOTA SERVIS  No. 0427', 34, 124);
	g.fillText('Semarang, 28 Des 2026', 34, 152);
	const dash = (y) => {
		g.setLineDash([6, 6]);
		g.lineWidth = 2;
		g.strokeStyle = ink;
		g.beginPath();
		g.moveTo(34, y);
		g.lineTo(w - 34, y);
		g.stroke();
		g.setLineDash([]);
	};
	dash(176);
	g.font = '500 21px ui-monospace, Menlo, monospace';
	const row = (a, b, y, bold) => {
		g.font = `${bold ? 700 : 500} 21px ui-monospace, Menlo, monospace`;
		g.textAlign = 'left';
		g.fillText(a, 34, y);
		g.textAlign = 'right';
		g.fillText(b, w - 34, y);
	};
	row('Top loading 8 kg', '', 214);
	row('Keluhan', 'E31', 246);
	row('Dinamo pencuci', '450.000', 296);
	row('Ongkos datang', '25.000', 328);
	row('Garansi 30 hari', '0', 360);
	dash(386);
	row('TOTAL', 'Rp 475.000', 428, true);
	// stempel
	g.save();
	g.translate(w * 0.62, 540);
	g.rotate(-0.2);
	g.strokeStyle = hex(colors.primary);
	g.fillStyle = hex(colors.primary);
	g.lineWidth = 6;
	g.beginPath();
	g.arc(0, 0, 92, 0, Math.PI * 2);
	g.stroke();
	g.lineWidth = 2;
	g.beginPath();
	g.arc(0, 0, 78, 0, Math.PI * 2);
	g.stroke();
	g.textAlign = 'center';
	g.font = '800 22px ui-monospace, Menlo, monospace';
	g.fillText('PART LAMA', 0, -8);
	g.fillText('DIKEMBALIKAN', 0, 20);
	g.restore();
	// kode batang
	g.textAlign = 'left';
	g.fillStyle = ink;
	let x = 34;
	let i = 0;
	while (x < w - 120) {
		const bw = 2 + ((i * 5 + 3) % 5);
		g.fillRect(x, 650, bw, 70);
		x += bw + 2 + ((i * 3) % 4);
		i++;
	}
	g.font = '500 16px ui-monospace, Menlo, monospace';
	g.fillText('0427-E31-GMN', 34, 744);
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ context: WebGL2RenderingContext, width: number, height: number, dpr: number, colors: Record<string, number>, reducedMotion: boolean }} opts
 */
export default function createScene(canvas, { context, width, height, dpr, colors, reducedMotion }) {
	const renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: true });
	renderer.setPixelRatio(dpr);
	renderer.setSize(width, height, false);
	renderer.setClearColor(0x000000, 0);
	renderer.toneMapping = ACESFilmicToneMapping;
	renderer.toneMappingExposure = 1.05;
	renderer.outputColorSpace = SRGBColorSpace;

	const scene = new Scene();
	scene.add(new HemisphereLight(0xfff8ea, 0x6b6a50, 1.6));

	const camera = new PerspectiveCamera(28, width / Math.max(1, height), 0.1, 50);
	camera.position.set(0, 0, 6.4);

	const tex = document.createElement('canvas');
	tex.width = 512;
	tex.height = 768;
	paint(tex, colors);
	const map = new CanvasTexture(tex);
	map.colorSpace = SRGBColorSpace;
	map.anisotropy = 4;

	const geo = new PlaneGeometry(W, H, 24, 36);
	const pos = geo.attributes.position;
	for (let k = 0; k < pos.count; k++) {
		const x = pos.getX(k);
		const y = pos.getY(k);
		const bow = 0.16 * (1 - Math.cos((x / (W / 2)) * 0.9));
		const curl = Math.max(0, (x + W / 2) / W + (-y + H / 2) / H - 1.2);
		pos.setZ(k, bow + curl * curl * 2.6);
	}
	geo.computeVertexNormals();

	const mat = new MeshStandardMaterial({ map, roughness: 0.88, metalness: 0, side: DoubleSide });
	const paper = new Mesh(geo, mat);
	const root = new Group();
	root.add(paper);
	scene.add(root);

	const key = new DirectionalLight(0xfff3dd, 2.4);
	key.position.set(2.2, 3, 4);
	scene.add(key);
	const rim = new DirectionalLight(0xffffff, 0.7);
	rim.position.set(-3, 1, -2);
	scene.add(rim);

	let tx = 0;
	let ty = 0;
	let cx = 0;
	let cy = 0;
	let last = 0;

	return {
		render(t) {
			const dt = Math.min(0.05, t - last || 0.016);
			last = t;
			const k = 1 - Math.pow(0.0015, dt);
			cx += (tx - cx) * k;
			cy += (ty - cy) * k;
			const idle = reducedMotion ? 0 : Math.sin(t * 0.8) * 0.07;
			root.rotation.y = -0.3 + cx * 0.55 + idle;
			root.rotation.x = 0.08 + cy * 0.3 + (reducedMotion ? 0 : Math.cos(t * 0.6) * 0.03);
			root.rotation.z = 0.07;
			root.position.y = reducedMotion ? 0 : Math.sin(t * 0.9) * 0.04;
			renderer.render(scene, camera);
		},
		resize(w, h) {
			renderer.setSize(w, h, false);
			camera.aspect = w / Math.max(1, h);
			camera.updateProjectionMatrix();
		},
		setColors(c) {
			paint(tex, c);
			map.needsUpdate = true;
		},
		pointer(x, y) {
			tx = Math.max(-1, Math.min(1, x));
			ty = Math.max(-1, Math.min(1, y));
		},
		dispose() {
			geo.dispose();
			mat.dispose();
			map.dispose();
			renderer.dispose();
		}
	};
}
