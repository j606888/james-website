/*
 * Jelly Fish — a sea animal cast in jelly that you can grab, stretch and drop (Three.js, no model files or textures).
 *
 *   import { createJellyFish } from './jellyFish';
 *   const jelly = createJellyFish(document.querySelector('#stage'), { species: 'dolphin', flavor: 'soda' });
 *   jelly.set({ flavor: 'peach' });
 *   jelly.toss(); jelly.kick(); jelly.reset();
 *   jelly.destroy();
 *
 * How it works
 *   shape     a tube swept along a spine profile, plus squashed-sphere fins (same idea as plushShark.js)
 *   physics   a few hundred particles inside the body, grouped into overlapping clusters. Every step each cluster finds the
 *             rotation + stretch that best fits its particles ("shape matching", Müller 2005) and pulls them towards it.
 *             A soft pull makes it wobble; overlapping clusters let the body bend and the fins flop.
 *   skin      each cluster's best-fit transform is a bone of a SkinnedMesh, so the surface follows the particles.
 *   material  MeshPhysicalMaterial transmission; per-vertex thickness makes fins pale and the belly milky.
 *
 * Options (all optional):
 *   species   'dolphin' | 'whale' | 'puffer' | 'manta'
 *   flavor    'soda' | 'melon' | 'peach' | 'grape' | 'lemon' | 'cola', or a custom { c: '#jelly', bg: '#room' }
 *   firmness  0 .. 1 (default 0.4)
 *   interactive  drag to grab (default true)
 *   maxPixelRatio  default 2
 */
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const HP = Math.PI / 2;
const belly = (sy) => (sy < 0 ? sy * 0.8 : sy); // the underside is a little flatter, so there is a base to sit on

// keys: [s, ry, rz, cy] along the spine (s = 0 nose .. 1 tail). fins: squashed spheres placed on the body.
//   fin.at = s on the spine, fin.pos = [y, z] in body radii, fin.rot = Euler; the fin grows along its local +y.
export const SPECIES = {
  dolphin: {
    zh: '海豚', len: 2.3, cap: 0.035, kick: 'tail',
    keys: [[0, 0.04, 0.045, -0.075], [0.07, 0.05, 0.055, -0.07], [0.115, 0.07, 0.07, -0.06], [0.17, 0.185, 0.175, -0.01], [0.28, 0.25, 0.25, 0.01], [0.42, 0.265, 0.27, 0.01], [0.6, 0.205, 0.19, 0.01], [0.78, 0.115, 0.08, 0.02], [0.92, 0.055, 0.035, 0.03], [1, 0.035, 0.03, 0.03]],
    fins: [
      { at: 0.46, pos: [0.82, 0], rot: [0, 0, 0], chord: 0.17, height: 0.3, sweep: 0.3, thick: 0.045, tip: 0.2 },
      { at: 0.3, pos: [-0.5, 0.72], rot: [2.0, 0, 0], chord: 0.115, height: 0.36, sweep: 0.24, thick: 0.04, tip: 0.3, mirror: true },
      { at: 0.975, pos: [0, 0.2], rot: [HP, 0, 0], chord: 0.19, height: 0.42, sweep: 0.3, thick: 0.04, tip: 0.22, mirror: true },
    ],
    eye: { s: 0.185, y: 0.05, r: 0.026 },
  },
  whale: {
    zh: '鯨魚', len: 2.0, cap: 0.09, kick: 'tail',
    keys: [[0, 0.24, 0.24, -0.02], [0.12, 0.33, 0.32, 0], [0.3, 0.38, 0.36, 0.01], [0.5, 0.33, 0.3, 0.01], [0.72, 0.17, 0.14, 0.03], [0.9, 0.065, 0.05, 0.06], [1, 0.04, 0.035, 0.07]],
    fins: [
      { at: 0.62, pos: [0.85, 0], rot: [0, 0, 0], chord: 0.1, height: 0.1, sweep: 0.1, thick: 0.04, tip: 0.3 },
      { at: 0.32, pos: [-0.5, 0.78], rot: [2.1, 0, 0], chord: 0.13, height: 0.46, sweep: 0.3, thick: 0.05, tip: 0.35, mirror: true },
      { at: 0.975, pos: [0, 0.2], rot: [HP, 0, 0], chord: 0.17, height: 0.5, sweep: 0.3, thick: 0.045, tip: 0.2, mirror: true },
    ],
    eye: { s: 0.2, y: -0.25, r: 0.032 },
  },
  puffer: {
    zh: '河豚', len: 1.25, cap: 0.1, kick: 'tail',
    keys: [[0, 0.15, 0.15, -0.03], [0.14, 0.34, 0.34, 0], [0.42, 0.45, 0.45, 0], [0.68, 0.36, 0.35, 0], [0.88, 0.13, 0.1, 0.01], [1, 0.07, 0.04, 0.01]],
    fins: [
      { at: 0.72, pos: [0.85, 0], rot: [0, 0, 0], chord: 0.1, height: 0.17, sweep: 0.1, thick: 0.04, tip: 0.5 },
      { at: 0.74, pos: [-0.85, 0], rot: [Math.PI, 0, 0], chord: 0.09, height: 0.14, sweep: 0.08, thick: 0.04, tip: 0.5 },
      { at: 0.45, pos: [-0.1, 0.9], rot: [1.75, 0, 0], chord: 0.11, height: 0.22, sweep: 0.1, thick: 0.04, tip: 0.7, mirror: true },
      { at: 0.97, pos: [0, 0], rot: [0, 0, 0], chord: 0.13, height: 0.24, sweep: 0.16, thick: 0.04, tip: 0.6 },
      { at: 0.97, pos: [0, 0], rot: [Math.PI, 0, 0], chord: 0.13, height: 0.24, sweep: 0.16, thick: 0.04, tip: 0.6 },
    ],
    eye: { s: 0.13, y: 0.3, r: 0.05 },
  },
  manta: {
    zh: '魟魚', len: 1.5, cap: 0.05, kick: 'wings', tilt: 0,
    keys: [[0, 0.06, 0.2, 0], [0.14, 0.1, 0.3, 0], [0.4, 0.125, 0.3, 0], [0.7, 0.075, 0.15, 0], [0.9, 0.03, 0.04, 0], [1, 0.018, 0.018, 0]],
    fins: [
      { at: 0.36, pos: [0, 0.5], rot: [HP, 0, 0], chord: 0.4, height: 0.98, sweep: 0.4, thick: 0.075, tip: 0.1, mirror: true },
      { at: 0.03, pos: [0, 0.75], rot: [0, 0, -HP], chord: 0.05, height: 0.17, sweep: 0, thick: 0.035, tip: 0.6, mirror: true },
      { at: 0.97, pos: [0, 0], rot: [0, 0, HP], chord: 0.022, height: 0.95, sweep: 0, thick: 0.02, tip: 0.3 },
    ],
    eye: { s: 0.1, y: 0.25, r: 0.026 },
  },
};

export const FLAVORS = [
  { id: 'soda', zh: '蘇打', c: '#2f8fe0', bg: '#e3e6e6' },
  { id: 'melon', zh: '哈密瓜', c: '#22b89a', bg: '#e3e7e2' },
  { id: 'peach', zh: '水蜜桃', c: '#f4718e', bg: '#e9e4e2' },
  { id: 'grape', zh: '葡萄', c: '#8363dc', bg: '#e5e3e8' },
  { id: 'lemon', zh: '檸檬', c: '#e6b422', bg: '#e8e6dd' },
  { id: 'cola', zh: '可樂', c: '#8a4a2a', bg: '#e7e2db' },
];

// ---------- shape ----------
function prof(sp, s) {
  const k = sp.keys;
  let i = 0;
  while (i < k.length - 2 && s > k[i + 1][0]) i++;
  const a = k[i], b = k[i + 1], p = k[Math.max(0, i - 1)], n = k[Math.min(k.length - 1, i + 2)];
  const d = b[0] - a[0], t = Math.min(1, Math.max(0, (s - a[0]) / d)), t2 = t * t, t3 = t2 * t;
  const out = [0, 0, 0];
  for (let c = 1; c <= 3; c++) {
    const m0 = (b[c] - p[c]) / (b[0] - p[0]) * d, m1 = (n[c] - a[c]) / (n[0] - a[0]) * d;
    out[c - 1] = (2 * t3 - 3 * t2 + 1) * a[c] + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * b[c] + (t3 - t2) * m1;
  }
  const e = sp.cap, round = (u) => Math.sqrt(Math.max(0, 1 - (1 - u) * (1 - u)));
  const capK = (s < e ? round(s / e) : 1) * (s > 1 - e * 0.5 ? round((1 - s) / (e * 0.5)) : 1);
  return { x: sp.len * (0.5 - s), ry: Math.max(1e-4, out[0] * capK), rz: Math.max(1e-4, out[1] * capK), cy: out[2] };
}

const finMatrix = (sp, f, sgn) => {
  const q = prof(sp, f.at);
  return new THREE.Matrix4().compose(
    new THREE.Vector3(q.x, q.cy + q.ry * f.pos[0], sgn * q.rz * f.pos[1]),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(sgn * f.rot[0], sgn * f.rot[1], f.rot[2])),
    new THREE.Vector3(1, 1, 1));
};
const finChord = (f, h) => (1 + (f.tip - 1) * Math.pow(h, 0.8)) * f.chord;
const finMid = (f, h) => -f.sweep * h * h * 0.6 - f.sweep * h * 0.4;

function build(key) {
  const sp = SPECIES[key];
  // --- particles: rings inside the body, a few points inside each fin
  const P = []; // { x, y, z, m, pad, s, fin, h }
  const NR = Math.max(8, Math.round(sp.len * 6.5)), RING = 6;
  const rings = [];
  for (let k = 0; k < NR; k++) {
    const s = (k + 0.5) / NR, q = prof(sp, s), m = 0.3 + 40 * q.ry * q.rz, ids = [];
    ids.push(P.push({ x: q.x, y: q.cy, z: 0, m: m * 2, pad: Math.min(q.ry, q.rz) * 0.5, s, fin: -1, h: 0 }) - 1);
    for (let j = 0; j < RING; j++) {
      const a = (j + 0.5) / RING * Math.PI * 2;
      ids.push(P.push({ x: q.x, y: q.cy + q.ry * 0.72 * belly(Math.sin(a)), z: q.rz * 0.72 * Math.cos(a), m: m * (1 - 0.85 * Math.sin(a)), pad: Math.min(q.ry, q.rz) * 0.28, s, fin: -1, h: 0 }) - 1);
    }
    rings.push(ids);
  }
  const fins = []; // { f, mat, ids, s }
  for (const f of sp.fins) for (const sgn of f.mirror ? [1, -1] : [1]) {
    const mat = finMatrix(sp, f, sgn), ids = [], levels = Math.max(2, Math.round(f.height / 0.16));
    for (let l = 1; l <= levels; l++) {
      const h = l / levels * 0.94, c = finChord(f, h) * 0.6;
      for (const dx of l === levels ? [0] : [-c, c]) {
        const v = new THREE.Vector3(finMid(f, h) + dx, h * f.height, 0).applyMatrix4(mat);
        ids.push(P.push({ x: v.x, y: v.y, z: v.z, m: 0.25 + 30 * f.chord * f.thick, pad: f.thick * 0.5, s: f.at, fin: fins.length, h }) - 1);
      }
    }
    fins.push({ f, mat, ids, s: f.at });
  }
  // --- clusters: sliding windows of rings, plus one per fin (with the rings at its root so it stays attached)
  const clusters = [], W = Math.min(4, NR), centers = [];
  for (let k = 0; k + W <= NR; k += 2) {
    clusters.push(rings.slice(k, k + W).flat());
    centers.push((k + W / 2) / NR);
  }
  if ((NR - W) % 2) { clusters.push(rings.slice(NR - W).flat()); centers.push((NR - W / 2) / NR); }
  const NB = clusters.length;
  const ringAt = (s) => Math.min(NR - 1, Math.max(0, Math.round(s * NR - 0.5)));
  for (const fin of fins) {
    const r = ringAt(fin.s), root = rings.slice(Math.max(0, r - 1), Math.min(NR, r + 2)).flat();
    clusters.push([...fin.ids, ...root]);
  }
  // body weights: blend the two nearest window clusters along the spine
  const bodyW = (s) => {
    if (NB === 1 || s <= centers[0]) return [0, 0, 1];
    if (s >= centers[NB - 1]) return [NB - 1, NB - 1, 1];
    let i = 0; while (s > centers[i + 1]) i++;
    return [i, i + 1, 1 - sstep(centers[i], centers[i + 1], s)];
  };

  // --- surface
  const parts = [];
  const finish = (g, skin) => { // skin(i, position, normal) -> { idx: [a,b,c], w: [a,b,c], thick, milk }
    g.computeVertexNormals();
    const p = g.attributes.position, nm = g.attributes.normal, n = p.count;
    const si = new Uint16Array(n * 4), sw = new Float32Array(n * 4), th = new Float32Array(n), mk = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const r = skin(i, p, nm);
      for (let c = 0; c < 3; c++) { si[i * 4 + c] = r.idx[c]; sw[i * 4 + c] = r.w[c]; }
      th[i] = r.thick; mk[i] = r.milk;
    }
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4));
    g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
    g.setAttribute('aThick', new THREE.Float32BufferAttribute(th, 1));
    g.setAttribute('aMilk', new THREE.Float32BufferAttribute(mk, 1));
    for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'skinIndex', 'skinWeight', 'aThick', 'aMilk'].includes(name)) g.deleteAttribute(name);
    parts.push(g);
  };
  {
    const N = 110, M = 44, pos = [], idx = [], ss = [];
    for (let i = 0; i <= N; i++) {
      const s = i / N, q = prof(sp, s);
      for (let j = 0; j < M; j++) {
        const a = (j / M) * Math.PI * 2;
        pos.push(q.x, q.cy + q.ry * belly(Math.sin(a)), q.rz * Math.cos(a)); ss.push(s);
      }
    }
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
      const a = i * M + j, b = i * M + (j + 1) % M, c = a + M, d = b + M;
      idx.push(a, b, c, b, d, c);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    finish(g, (i, p, nm) => {
      const s = ss[i], [a, b, w] = bodyW(s), q = prof(sp, s);
      return { idx: [a, b, 0], w: [w, 1 - w, 0], thick: Math.min(1.25, 0.12 + Math.min(q.ry, q.rz) / 0.22), milk: sstep(-0.4, -0.92, nm.getY(i)) * sstep(0.02, 0.12, s) * sstep(1, 0.8, s) };
    });
  }
  fins.forEach((fin, fi) => {
    const f = fin.f;
    let g = new THREE.SphereGeometry(1, 22, 20);
    g.deleteAttribute('uv'); g.deleteAttribute('normal');
    const p = g.attributes.position, hs = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), h = (y + 1) / 2;
      hs[i] = h;
      const root = y < 0 ? 1 / Math.max(0.45, Math.sqrt(1 - y * y)) : 1; // keep the root broad instead of pinching to a point
      p.setXYZ(i, x * root * finChord(f, h) + finMid(f, h), h * f.height, z * root * f.thick * (1 - 0.6 * h));
    }
    g.setAttribute('aH', new THREE.BufferAttribute(hs, 1));
    g = mergeVertices(g, 1e-4);
    g.applyMatrix4(fin.mat);
    const aH = g.attributes.aH, [a, b, w] = bodyW(fin.s);
    finish(g, (i) => {
      const h = aH.getX(i), wf = sstep(0.04, 0.5, h);
      return { idx: [NB + fi, a, b], w: [wf, (1 - wf) * w, (1 - wf) * (1 - w)], thick: 0.5 * (1 - 0.6 * h) + 0.08, milk: 0 };
    });
  });
  const geo = mergeGeometries(parts);
  parts.forEach((g) => g.dispose());
  const e = prof(sp, sp.eye.s);
  const ey = e.cy + e.ry * sp.eye.y, ez = e.rz * Math.sqrt(Math.max(0, 1 - sp.eye.y * sp.eye.y)) * 0.97;
  return { sp, P, clusters, NB, geo, eye: [e.x, ey, ez], eyeBone: bodyW(sp.eye.s)[0] };
}

// ---------- material ----------
function makeMaterial() {
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, roughness: 0.16, metalness: 0, ior: 1.36, transmission: 1, thickness: 0.55,
    attenuationDistance: 0.62, clearcoat: 1, clearcoatRoughness: 0.06, specularIntensity: 1, envMapIntensity: 1,
  });
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader = 'attribute float aThick, aMilk; varying float vThick, vMilk;\n' +
      sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vThick = aThick; vMilk = aMilk;')
      .replace('#include <skinning_vertex>', '#include <skinning_vertex>\n transformed.y = max(transformed.y, 0.004);');
    sh.fragmentShader = 'varying float vThick, vMilk;\n' + sh.fragmentShader
      // the belly is cloudier: more diffuse, less see-through
      .replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), vMilk * 0.5);')
      .replace('#include <transmission_fragment>', THREE.ShaderChunk.transmission_fragment
        .replace('material.transmission = transmission;', 'material.transmission = transmission * (1.0 - 0.55 * vMilk);')
        .replace('material.thickness = thickness;', 'material.thickness = thickness * vThick * (0.25 + 0.75 * clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0));')
        // light that got scattered inside: a glow along the silhouette and where the body faces the table
        + `
        #ifdef USE_TRANSMISSION
          float jRim = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.5);
          float jUnder = smoothstep(0.1, -0.85, inverseTransformDirection(normal, viewMatrix).y);
          totalEmissiveRadiance += mix(attenuationColor, vec3(1.0), 0.35) * (jRim * 0.22 + jUnder * 0.2) * (1.0 - vMilk);
        #endif`);
  };
  return mat;
}

function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0, 'rgba(255,255,255,0.55)'); g.addColorStop(0.45, 'rgba(255,255,255,0.2)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

// ---------- 3x3 helpers (row-major arrays of 9) ----------
function inv3(m, o) {
  const a = m[0], b = m[1], c = m[2], d = m[3], e = m[4], f = m[5], g = m[6], h = m[7], i = m[8];
  const A = e * i - f * h, B = f * g - d * i, C = d * h - e * g, det = a * A + b * B + c * C, k = 1 / det;
  o[0] = A * k; o[1] = (c * h - b * i) * k; o[2] = (b * f - c * e) * k;
  o[3] = B * k; o[4] = (a * i - c * g) * k; o[5] = (c * d - a * f) * k;
  o[6] = C * k; o[7] = (b * g - a * h) * k; o[8] = (a * e - b * d) * k;
}
const det3 = (m) => m[0] * (m[4] * m[8] - m[5] * m[7]) - m[1] * (m[3] * m[8] - m[5] * m[6]) + m[2] * (m[3] * m[7] - m[4] * m[6]);
function quatToR(q, r) {
  const x = q[0], y = q[1], z = q[2], w = q[3];
  r[0] = 1 - 2 * (y * y + z * z); r[1] = 2 * (x * y - w * z); r[2] = 2 * (x * z + w * y);
  r[3] = 2 * (x * y + w * z); r[4] = 1 - 2 * (x * x + z * z); r[5] = 2 * (y * z - w * x);
  r[6] = 2 * (x * z - w * y); r[7] = 2 * (y * z + w * x); r[8] = 1 - 2 * (x * x + y * y);
}
// Rotation closest to A, warm-started from q (Müller et al. 2016).
function extractRotation(A, q, r) {
  for (let it = 0; it < 4; it++) {
    quatToR(q, r);
    let ox = 0, oy = 0, oz = 0, dn = 0;
    for (let c = 0; c < 3; c++) {
      const rx = r[c], ry = r[3 + c], rz = r[6 + c], ax = A[c], ay = A[3 + c], az = A[6 + c];
      ox += ry * az - rz * ay; oy += rz * ax - rx * az; oz += rx * ay - ry * ax;
      dn += rx * ax + ry * ay + rz * az;
    }
    const k = 1 / (Math.abs(dn) + 1e-9);
    ox *= k; oy *= k; oz *= k;
    const w = Math.hypot(ox, oy, oz);
    if (w < 1e-7) break;
    const sn = Math.sin(w / 2) / w, bx = ox * sn, by = oy * sn, bz = oz * sn, bw = Math.cos(w / 2);
    const x = q[0], y = q[1], z = q[2], qw = q[3];
    q[0] = bw * x + bx * qw + by * z - bz * y;
    q[1] = bw * y - bx * z + by * qw + bz * x;
    q[2] = bw * z + bx * y - by * x + bz * qw;
    q[3] = bw * qw - bx * x - by * y - bz * z;
    const n = 1 / Math.hypot(q[0], q[1], q[2], q[3]);
    q[0] *= n; q[1] *= n; q[2] *= n; q[3] *= n;
  }
  quatToR(q, r);
}

const DEFAULTS = { species: 'dolphin', flavor: 'soda', firmness: 0.4, interactive: true, maxPixelRatio: 2 };
const flavorOf = (k) => (typeof k === 'string' ? FLAVORS.find((x) => x.id === k) : k) || FLAVORS[0];
const H = 1 / 120, GRAVITY = 7;

export function createJellyFish(container, options = {}) {
  const o = { ...DEFAULTS };
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:none';
  container.appendChild(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.85;

  // room: everything the jelly refracts has to be opaque geometry, so the backdrop and floor are real meshes
  const bg = new THREE.Color(), bgTarget = new THREE.Color(), tint = new THREE.Color(), tintTarget = new THREE.Color();
  scene.fog = new THREE.Fog(0xffffff, 7, 15);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(40, 16, 12), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false }));
  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 48), new THREE.MeshLambertMaterial());
  floor.rotation.x = -HP; floor.receiveShadow = true;
  scene.add(sky, floor);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d2c8, 1.5));
  const sun = new THREE.DirectionalLight(0xffffff, 1.9);
  sun.position.set(2.2, 6, 3.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  Object.assign(sun.shadow.camera, { left: -4.5, right: 4.5, top: 4.5, bottom: -4.5, near: 1, far: 14 });
  sun.shadow.radius = 5; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.intensity = 0.17;
  scene.add(sun);
  const glowTex = glowTexture();
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false, fog: false }));
  glow.rotation.x = -HP; glow.position.y = 0.004;
  scene.add(glow);

  const mat = makeMaterial();
  // transparent: true keeps the eyes out of the refraction buffer, otherwise the far eye shows through as a smudge
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x101012, transparent: true }), glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true });
  const eyeGeo = new THREE.SphereGeometry(1, 20, 14), glintGeo = new THREE.SphereGeometry(0.26, 10, 8);
  const eyes = [1, -1].map((sgn) => {
    const e = new THREE.Mesh(eyeGeo, eyeMat), g = new THREE.Mesh(glintGeo, glintMat);
    g.position.set(0.35, 0.55, sgn * 0.6); e.add(g); e.userData.sgn = sgn; scene.add(e);
    return e;
  });

  // ---------- body (rebuilt when the species changes) ----------
  let B = null; // { mesh, skeleton, bones, n, x, v, x0, m, pad, g, gp, cnt, cl: [...] , grabW }
  let gpValid = false, idle = 0;
  function makeBody() {
    if (B) { scene.remove(B.mesh); B.mesh.geometry.dispose(); B.skeleton.dispose(); }
    const d = build(o.species), n = d.P.length;
    const x0 = new Float32Array(n * 3), m = new Float32Array(n), pad = new Float32Array(n);
    d.P.forEach((p, i) => { x0[i * 3] = p.x; x0[i * 3 + 1] = p.y; x0[i * 3 + 2] = p.z; m[i] = p.m; pad[i] = p.pad; });
    const cl = d.clusters.map((ids) => {
      let M = 0, cx = 0, cy = 0, cz = 0;
      for (const i of ids) { M += m[i]; cx += m[i] * x0[i * 3]; cy += m[i] * x0[i * 3 + 1]; cz += m[i] * x0[i * 3 + 2]; }
      cx /= M; cy /= M; cz /= M;
      const q = new Float32Array(ids.length * 3), Aqq = new Float32Array(9);
      ids.forEach((i, k) => {
        const a = [x0[i * 3] - cx, x0[i * 3 + 1] - cy, x0[i * 3 + 2] - cz];
        q.set(a, k * 3);
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) Aqq[r * 3 + c] += m[i] * a[r] * a[c];
      });
      Aqq[0] += 1e-5; Aqq[4] += 1e-5; Aqq[8] += 1e-5;
      const inv = new Float32Array(9); inv3(Aqq, inv);
      return { ids: Uint16Array.from(ids), q, inv, M, c0: [cx, cy, cz], quat: new Float32Array([0, 0, 0, 1]) };
    });
    const bones = cl.map(() => new THREE.Bone());
    const skeleton = new THREE.Skeleton(bones, bones.map(() => new THREE.Matrix4()));
    const mesh = new THREE.SkinnedMesh(d.geo, mat);
    mesh.bind(skeleton, new THREE.Matrix4());
    mesh.frustumCulled = false; mesh.castShadow = true;
    scene.add(mesh);
    // keel: the back floats and the belly sinks a little, so it settles the right way up instead of on its side
    const keel = new Float32Array(n);
    let M = 0, my = 0;
    for (let i = 0; i < n; i++) { M += m[i]; my += m[i] * x0[i * 3 + 1]; }
    for (let i = 0; i < n; i++) keel[i] = x0[i * 3 + 1] - my / M;
    B = { d, mesh, skeleton, bones, n, x0, m, pad, cl, keel, x: new Float32Array(n * 3), v: new Float32Array(n * 3), g: new Float32Array(n * 3), gp: new Float32Array(n * 3), cnt: new Float32Array(n), grabW: new Float32Array(n) };
    for (const c of cl) for (const i of c.ids) B.cnt[i]++;
    for (const e of eyes) e.scale.setScalar(d.sp.eye.r);
    drop();
  }
  // put the animal back in the air, slightly tilted, and let it fall
  function drop() {
    const { n, x0, x, v } = B, rz = -0.22 + Math.random() * 0.12, rx = (Math.random() - 0.5) * 0.16 * (B.d.sp.tilt ?? 1), ry = 0.25 + (Math.random() - 0.5) * 0.3;
    const rot = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)), p = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      p.set(x0[i * 3], x0[i * 3 + 1], x0[i * 3 + 2]).applyMatrix4(rot);
      x[i * 3] = p.x; x[i * 3 + 1] = p.y + 1.25; x[i * 3 + 2] = p.z;
    }
    v.fill(0); gpValid = false; grab.on = false; idle = 0;
    for (const c of B.cl) c.quat.set([0, 0, 0, 1]);
  }

  // ---------- simulation ----------
  const grab = { on: false, i: 0, t: new THREE.Vector3(), plane: new THREE.Plane() };
  const Apq = new Float32Array(9), A = new Float32Array(9), R = new Float32Array(9), T = new Float32Array(9);
  const lim = { x: 2, z0: -1.7, z1: 1.5 };
  function fit(c, x) { // best-fit linear transform A and rotation R of a cluster; returns its centre
    const ids = c.ids, q = c.q, m = B.m;
    let cx = 0, cy = 0, cz = 0;
    for (let k = 0; k < ids.length; k++) { const i = ids[k], w = m[i]; cx += w * x[i * 3]; cy += w * x[i * 3 + 1]; cz += w * x[i * 3 + 2]; }
    cx /= c.M; cy /= c.M; cz /= c.M;
    Apq.fill(0);
    for (let k = 0; k < ids.length; k++) {
      const i = ids[k], w = m[i], px = w * (x[i * 3] - cx), py = w * (x[i * 3 + 1] - cy), pz = w * (x[i * 3 + 2] - cz), qx = q[k * 3], qy = q[k * 3 + 1], qz = q[k * 3 + 2];
      Apq[0] += px * qx; Apq[1] += px * qy; Apq[2] += px * qz;
      Apq[3] += py * qx; Apq[4] += py * qy; Apq[5] += py * qz;
      Apq[6] += pz * qx; Apq[7] += pz * qy; Apq[8] += pz * qz;
    }
    extractRotation(Apq, c.quat, R);
    const n = c.inv;
    for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) A[r * 3 + k] = Apq[r * 3] * n[k] + Apq[r * 3 + 1] * n[3 + k] + Apq[r * 3 + 2] * n[6 + k];
    c.cx = cx; c.cy = cy; c.cz = cz;
  }
  function step() {
    const { n, x, v, g, gp, cnt, pad, cl, grabW, keel } = B, f = Math.min(1, Math.max(0, +o.firmness));
    const alpha = 0.09 + 0.3 * f * f, beta = 0.26 - 0.16 * f, damp = 0.03 + 0.07 * f;
    g.fill(0);
    for (const c of cl) {
      fit(c, x);
      const det = det3(A), s = det > 0.05 ? 1 / Math.cbrt(det) : 0, b = s ? beta : 0; // keep the volume; fall back to rigid if inverted
      for (let k = 0; k < 9; k++) T[k] = b * A[k] * s + (1 - b) * R[k];
      const ids = c.ids, q = c.q;
      for (let k = 0; k < ids.length; k++) {
        const i = ids[k] * 3, qx = q[k * 3], qy = q[k * 3 + 1], qz = q[k * 3 + 2];
        g[i] += T[0] * qx + T[1] * qy + T[2] * qz + c.cx;
        g[i + 1] += T[3] * qx + T[4] * qy + T[5] * qz + c.cy;
        g[i + 2] += T[6] * qx + T[7] * qy + T[8] * qz + c.cz;
      }
    }
    const gi = grab.on ? grab.i * 3 : -1;
    const gx = gi < 0 ? 0 : grab.t.x - x[gi], gy = gi < 0 ? 0 : grab.t.y - x[gi + 1], gz = gi < 0 ? 0 : grab.t.z - x[gi + 2];
    for (let i = 0; i < n; i++) {
      const a = i * 3, k = 1 / cnt[i];
      for (let c = 0; c < 3; c++) {
        const goal = g[a + c] * k;
        g[a + c] = goal;
        v[a + c] += alpha * (goal - x[a + c]) / H;
        if (gpValid) v[a + c] += damp * ((goal - gp[a + c]) / H - v[a + c]); // calm the wobble, not the overall motion
      }
      v[a + 1] += (14 * keel[i] - GRAVITY) * H;
      if (gi >= 0 && grabW[i] > 0) {
        const w = grabW[i] * H;
        v[a] += w * (420 * gx - 30 * v[a]); v[a + 1] += w * (420 * gy - 30 * v[a + 1]); v[a + 2] += w * (420 * gz - 30 * v[a + 2]);
      }
      // keep it on the table
      if (x[a] > lim.x) v[a] -= (x[a] - lim.x) * 40 * H; else if (x[a] < -lim.x) v[a] -= (x[a] + lim.x) * 40 * H;
      if (x[a + 2] > lim.z1) v[a + 2] -= (x[a + 2] - lim.z1) * 40 * H; else if (x[a + 2] < lim.z0) v[a + 2] -= (x[a + 2] - lim.z0) * 40 * H;
      x[a] += v[a] * H; x[a + 1] += v[a + 1] * H; x[a + 2] += v[a + 2] * H;
      if (x[a + 1] < pad[i]) {
        x[a + 1] = pad[i];
        if (v[a + 1] < 0) v[a + 1] *= -0.15;
        v[a] *= 0.88; v[a + 2] *= 0.88;
      }
    }
    gp.set(g); gpValid = true;
  }
  const m4 = new THREE.Matrix4(), tmp = new THREE.Vector3();
  function pose() { // clusters -> bones, eyes, floor glow
    const { x, cl, bones, d, n } = B;
    cl.forEach((c, k) => {
      fit(c, x);
      const M = det3(A) > 0.05 ? A : R, [a, b, e] = c.c0;
      bones[k].matrixWorld.set(
        M[0], M[1], M[2], c.cx - (M[0] * a + M[1] * b + M[2] * e),
        M[3], M[4], M[5], c.cy - (M[3] * a + M[4] * b + M[5] * e),
        M[6], M[7], M[8], c.cz - (M[6] * a + M[7] * b + M[8] * e),
        0, 0, 0, 1);
    });
    m4.copy(bones[d.eyeBone].matrixWorld);
    for (const e of eyes) {
      e.position.set(d.eye[0], d.eye[1], e.userData.sgn * d.eye[2]).applyMatrix4(m4);
      e.quaternion.setFromRotationMatrix(m4);
    }
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, y = 0;
    for (let i = 0; i < n; i++) { const a = i * 3; x0 = Math.min(x0, x[a]); x1 = Math.max(x1, x[a]); z0 = Math.min(z0, x[a + 2]); z1 = Math.max(z1, x[a + 2]); y += x[a + 1]; }
    y /= n;
    glow.position.x = (x0 + x1) / 2 - 0.12; glow.position.z = (z0 + z1) / 2 - 0.1;
    glow.scale.set((x1 - x0) * 1.5 + 0.7, (z1 - z0) * 1.5 + 0.7, 1);
    glow.material.opacity = 0.75 * Math.max(0, 1 - y / 2.2);
  }

  // ---------- pointer ----------
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function pick(e) { // particle nearest the pointer ray, or -1
    const r = canvas.getBoundingClientRect();
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const { x, n } = B, O = ray.ray.origin, D = ray.ray.direction;
    let best = -1, score = 1e9;
    for (let i = 0; i < n; i++) {
      tmp.set(x[i * 3] - O.x, x[i * 3 + 1] - O.y, x[i * 3 + 2] - O.z);
      const t = tmp.dot(D), dist = Math.sqrt(Math.max(0, tmp.lengthSq() - t * t));
      if (dist < 0.2 && dist * 4 + t * 0.15 < score) { score = dist * 4 + t * 0.15; best = i; }
    }
    return best;
  }
  function aim() { if (ray.ray.intersectPlane(grab.plane, tmp)) grab.t.copy(tmp).setY(Math.max(0.06, Math.min(3.2, tmp.y))); }
  function onDown(e) {
    if (!o.interactive || !B) return;
    const i = pick(e);
    if (i < 0) return;
    const { x, x0, n, grabW } = B;
    grab.on = true; grab.i = i; idle = 0;
    tmp.set(x[i * 3], x[i * 3 + 1], x[i * 3 + 2]);
    grab.plane.setFromNormalAndCoplanarPoint(camera.getWorldDirection(new THREE.Vector3()).negate(), tmp);
    grab.t.copy(tmp);
    for (let j = 0; j < n; j++) grabW[j] = Math.max(0, 1 - Math.hypot(x0[j * 3] - x0[i * 3], x0[j * 3 + 1] - x0[i * 3 + 1], x0[j * 3 + 2] - x0[i * 3 + 2]) / 0.5);
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
    kickLoop();
  }
  function onMove(e) {
    if (!B) return;
    if (grab.on) { pick(e); aim(); idle = 0; }
    else if (o.interactive && e.pointerType === 'mouse') canvas.style.cursor = pick(e) >= 0 ? 'grab' : '';
  }
  function onUp() { grab.on = false; canvas.style.cursor = ''; }
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);

  // ---------- actions ----------
  function toss() {
    if (!B) return;
    const { n, x, v, m } = B;
    let M = 0, cx = 0, cy = 0, cz = 0;
    for (let i = 0; i < n; i++) { M += m[i]; cx += m[i] * x[i * 3]; cy += m[i] * x[i * 3 + 1]; cz += m[i] * x[i * 3 + 2]; }
    cx /= M; cy /= M; cz /= M;
    const wx = (Math.random() - 0.5) * 3, wz = (Math.random() - 0.5) * 4, wy = (Math.random() - 0.5) * 3;
    for (let i = 0; i < n; i++) {
      const a = i * 3, px = x[a] - cx, py = x[a + 1] - cy, pz = x[a + 2] - cz;
      v[a] += wy * pz - wz * py - cx * 0.6; v[a + 1] += 4.6 + wz * px - wx * pz; v[a + 2] += wx * py - wy * px - cz * 0.6;
    }
    idle = 0; kickLoop();
  }
  function kick(power = 1) {
    if (!B) return;
    const { d, v } = B, wings = d.sp.kick === 'wings';
    d.P.forEach((p, i) => {
      if (wings) v[i * 3 + 1] += power * (p.fin >= 0 ? 7.5 * p.h : 1.2);
      else v[i * 3 + 1] += power * (6.5 * sstep(0.6, 1, p.s) * (p.fin >= 0 && p.s > 0.9 ? 1.25 : 1) + 1.6 * sstep(0.35, 0, p.s));
    });
    kickLoop();
  }

  function resize() {
    const w = Math.max(1, container.clientWidth), h = Math.max(1, container.clientHeight), a = w / h;
    renderer.setPixelRatio(Math.min(devicePixelRatio, o.maxPixelRatio));
    renderer.setSize(w, h, false);
    camera.aspect = a;
    const d = a < 1 ? 6.0 / Math.pow(a, 0.85) : 6.0;
    camera.position.set(0, d * 0.5, d * 0.86);
    camera.lookAt(0, 0.4, 0);
    // on a phone the panel covers the bottom of the screen, so slide the picture up
    if (a < 0.8) camera.setViewOffset(w, h, 0, h * 0.1, w, h); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    scene.fog.near = d + 1.5; scene.fog.far = d + 10;
    const halfW = Math.tan(camera.fov * Math.PI / 360) * d * a;
    lim.x = Math.max(0.5, halfW - (a < 1 ? 0.6 : 1.0)); lim.z1 = a < 1 ? 2.2 : 1.5; lim.z0 = a < 1 ? -2.6 : -1.7;
  }

  let first = true;
  function set(p = {}) {
    const prev = o.species;
    Object.assign(o, p);
    if (!SPECIES[o.species]) o.species = prev;
    if (first || o.species !== prev) makeBody();
    const k = flavorOf(o.flavor);
    tintTarget.set(k.c); bgTarget.set(k.bg || '#e6e6e4');
    if (first) { tint.copy(tintTarget); bg.copy(bgTarget); }
    if ('maxPixelRatio' in p) resize();
    first = false; kickLoop();
  }

  let raf = 0, last = performance.now(), acc = 0, visible = true, dead = false;
  function frame(now) {
    raf = 0; if (dead || !visible) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const kc = 1 - Math.exp(-dt * 5);
    tint.lerp(tintTarget, kc); bg.lerp(bgTarget, kc);
    mat.attenuationColor.copy(tint);
    mat.color.copy(tint).lerp(WHITE, 0.6);
    glow.material.color.copy(tint).lerp(WHITE, 0.2);
    sky.material.color.copy(bg); scene.fog.color.copy(bg); floor.material.color.copy(bg).lerp(WHITE, 0.25);
    acc = Math.min(acc + dt, 4 * H);
    while (acc >= H) { step(); acc -= H; }
    // a little sign of life when nobody is touching it
    idle += dt;
    if (idle > 6 && !grab.on) { kick(0.3); idle = 6 - 4 - Math.random() * 5; }
    pose();
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  const WHITE = new THREE.Color(1, 1, 1);
  function kickLoop() { if (!raf && visible && !dead) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  set(options); resize();
  const ro = new ResizeObserver(resize); ro.observe(container);
  const io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; kickLoop(); }); io.observe(canvas);
  kickLoop();

  return {
    canvas,
    get options() { return { ...o }; },
    set, toss, kick: () => { idle = 0; kick(1); }, reset: () => { drop(); kickLoop(); },
    destroy() {
      dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp); canvas.removeEventListener('pointercancel', onUp);
      if (B) { B.mesh.geometry.dispose(); B.skeleton.dispose(); }
      mat.dispose(); eyeGeo.dispose(); glintGeo.dispose(); eyeMat.dispose(); glintMat.dispose();
      sky.geometry.dispose(); sky.material.dispose(); floor.geometry.dispose(); floor.material.dispose();
      glow.geometry.dispose(); glow.material.dispose(); glowTex.dispose(); envRT.dispose(); pmrem.dispose();
      renderer.dispose(); canvas.remove();
    },
  };
}
