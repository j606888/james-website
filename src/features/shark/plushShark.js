/*
 * Plush Shark — a furry, swimming shark character for the web (Three.js, no model files or textures).
 *
 *   import { createPlushShark } from './plushShark';
 *   const shark = createPlushShark(document.querySelector('#stage'), { species: 'thresher', skin: 'strawberry' });
 *   shark.set({ skin: 'tiger' });   // change anything later
 *   shark.destroy();                // when the element goes away
 *
 * The container decides the size; the canvas fills it and is transparent unless `background` is set.
 *
 * Options (all optional):
 *   species     'hammer' | 'white' | 'whale' | 'thresher' | 'chubby'
 *   skin        'taupe' | 'ocean' | 'strawberry' | 'mint' | 'spots' | 'tiger' | 'cow' | 'rainbow' | 'starry'
 *               or a custom { c: '#main', c2: '#pattern', b: '#belly', p: 0..5 }
 *   furLength   0.015 .. 0.14   (default 0.04)
 *   stuffing    -0.02 .. 0.09   (default 0.005)
 *   tailBeat    0.3 .. 2.2      (default 0.75)
 *   background  CSS colour, or null for transparent (default)
 *   shadow      soft floor shadow (default true)
 *   interactive tap/click makes the shark swim there (default true)
 *   shells      fur layers, 12..40; lower is cheaper (default 30)
 *   maxPixelRatio  default 2
 */
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

const MAX_SHELLS = 40;
const NOSE_X = 0.95;

// ---------- geometry ----------
function addAttrs(g, fur, bellyFn) {
  g.deleteAttribute('uv');
  g.deleteAttribute('normal');
  let m = mergeVertices(g, 1e-4);
  m.computeVertexNormals();
  const n = m.attributes.position.count;
  const aFur = new Float32Array(n).fill(fur);
  const aBelly = new Float32Array(n);
  if (bellyFn) {
    const p = m.attributes.position, nm = m.attributes.normal;
    for (let i = 0; i < n; i++) aBelly[i] = bellyFn(p.getX(i), p.getY(i), p.getZ(i), nm.getY(i));
  }
  m.setAttribute('aFur', new THREE.BufferAttribute(aFur, 1));
  m.setAttribute('aBelly', new THREE.BufferAttribute(aBelly, 1));
  return m;
}
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export const SPECIES = {
  hammer:   { en: ['Plush', 'Hammerhead.'], zh: '鎚頭鯊', nose: 0.95, len: 2.05, ry0: 0.27, wz: 0.86, pk: 0.62, np: 0.8, hammer: true, dorsal: 0.36, pect: 0.44, tailUp: 0.56, tailSweep: 0.36, tailLow: 0.3, eyeR: 0.052 },
  white:    { en: ['Plush', 'Great White.'], zh: '大白鯊', nose: 0.95, len: 2.05, ry0: 0.31, wz: 0.82, pk: 0.6, np: 1.05, dorsal: 0.4, pect: 0.46, tailUp: 0.5, tailSweep: 0.3, tailLow: 0.38, eyeR: 0.046, eyeS: 0.1 },
  whale:    { en: ['Plush', 'Whale Shark.'], zh: '鯨鯊', nose: 0.95, len: 2.1, ry0: 0.29, wz: 1.0, pk: 0.5, np: 0.5, headW: 0.5, headFlat: 0.38, dorsal: 0.28, pect: 0.5, tailUp: 0.56, tailSweep: 0.34, tailLow: 0.34, eyeR: 0.042, eyeS: 0.07 },
  thresher: { en: ['Plush', 'Thresher.'], zh: '長尾鯊', nose: 0.95, len: 1.85, ry0: 0.25, wz: 0.85, pk: 0.62, np: 0.85, dorsal: 0.3, pect: 0.5, tailUp: 1.05, tailSweep: 1.0, tailLow: 0.18, eyeR: 0.05, eyeS: 0.1 },
  chubby:   { en: ['Plush', 'Chubby.'], zh: '胖胖鯊', nose: 0.72, len: 1.45, ry0: 0.42, wz: 0.96, pk: 0.72, np: 0.6, dorsal: 0.22, pect: 0.26, tailUp: 0.36, tailSweep: 0.22, tailLow: 0.26, eyeR: 0.056, eyeS: 0.15 },
};

function prof(sp, s) {
  let ry = sp.ry0 * Math.pow(Math.sin(Math.PI * Math.pow(s, sp.pk)), sp.np) + 0.034 * Math.sqrt(Math.max(0, Math.sin(Math.PI * s)));
  let rz = ry * sp.wz;
  if (sp.headW) rz *= 1 + sp.headW * (1 - sstep(0.05, 0.42, s));
  if (sp.headFlat) ry *= 1 - sp.headFlat * (1 - sstep(0.04, 0.36, s));
  return { x: sp.nose - sp.len * s, ry, rz, cy: 0.03 * Math.sin(Math.PI * s) };
}

function bodyGeo(sp) {
  const N = 90, M = 44, pos = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const q = prof(sp, i / N);
    for (let j = 0; j < M; j++) {
      const a = (j / M) * Math.PI * 2, sy = Math.sin(a);
      pos.push(q.x, q.cy + q.ry * sy * (sy < 0 ? 0.86 : 1), q.rz * Math.cos(a));
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    const a = i * M + j, b = i * M + (j + 1) % M, c = a + M, d = b + M;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
  g.setIndex(idx);
  const tail = sp.nose - sp.len;
  return addAttrs(g, 1, (x, y, z, ny) => sstep(-0.25, -0.75, ny) * sstep(tail + 0.1, tail + 0.45, x));
}

function hammerGeo() {
  const g = new THREE.SphereGeometry(1, 40, 28);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), w = Math.abs(z);
    const fat = 0.8 + 0.35 * w * w;
    p.setXYZ(i, 0.86 + x * 0.17 * fat - 0.07 * w * w, 0.035 + y * 0.085 * fat, z * 0.62);
  }
  return addAttrs(g, 0.8, (x, y, z, ny) => sstep(-0.3, -0.8, ny));
}

function finGeo({ chord, height, sweep, thick, tip = 0.25, mat, fur = 0.6 }) {
  const g = new THREE.SphereGeometry(1, 20, 18);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const h = (y + 1) / 2;
    const c = 1 + (tip - 1) * Math.pow(h, 0.8);
    p.setXYZ(i, x * c * chord - sweep * h * h * 0.6 - sweep * h * 0.4, h * height, z * thick * (1 - 0.6 * h));
  }
  g.applyMatrix4(mat);
  return addAttrs(g, fur, null);
}
const M4 = (px, py, pz, rx = 0, ry = 0, rz = 0) =>
  new THREE.Matrix4().compose(new THREE.Vector3(px, py, pz), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1));

const geoCache = {};
function buildGeo(key) {
  if (geoCache[key]) return geoCache[key];
  const sp = SPECIES[key];
  const at = (s) => prof(sp, s);
  const d = at(0.38), d2 = at(0.78), pc = at(0.3), pv = at(0.7), t = at(0.985);
  const k = sp.dorsal / 0.36, kp = sp.pect / 0.44;
  const parts = [
    bodyGeo(sp),
    finGeo({ chord: 0.2 * k, height: sp.dorsal, sweep: 0.2 * k, thick: 0.045, mat: M4(d.x, d.cy + d.ry * 0.8, 0) }),
    finGeo({ chord: 0.09, height: 0.13, sweep: 0.1, thick: 0.03, mat: M4(d2.x, d2.cy + d2.ry * 0.75, 0) }),
    finGeo({ chord: 0.17 * kp, height: sp.pect, sweep: 0.26 * kp, thick: 0.04, mat: M4(pc.x, pc.cy - pc.ry * 0.45, pc.rz * 0.72, 1.95, 0, 0) }),
    finGeo({ chord: 0.17 * kp, height: sp.pect, sweep: 0.26 * kp, thick: 0.04, mat: M4(pc.x, pc.cy - pc.ry * 0.45, -pc.rz * 0.72, -1.95, 0, 0) }),
    finGeo({ chord: 0.08, height: 0.16, sweep: 0.1, thick: 0.03, mat: M4(pv.x, pv.cy - pv.ry * 0.6, pv.rz * 0.5, 2.2, 0, 0) }),
    finGeo({ chord: 0.08, height: 0.16, sweep: 0.1, thick: 0.03, mat: M4(pv.x, pv.cy - pv.ry * 0.6, -pv.rz * 0.5, -2.2, 0, 0) }),
    finGeo({ chord: 0.15, height: sp.tailUp, sweep: sp.tailSweep, thick: 0.04, mat: M4(t.x, 0, 0) }),
    finGeo({ chord: 0.12, height: sp.tailLow, sweep: sp.tailLow * 0.66, thick: 0.035, mat: M4(t.x, 0.03, 0, Math.PI, 0, 0) }),
  ];
  if (sp.hammer) parts.push(hammerGeo());
  const merged = mergeGeometries(parts);
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = merged.index;
  for (const n of Object.keys(merged.attributes)) geo.setAttribute(n, merged.attributes[n]);
  const shellAttr = new Float32Array(MAX_SHELLS);
  for (let i = 0; i < MAX_SHELLS; i++) shellAttr[i] = i;
  geo.setAttribute('aShell', new THREE.InstancedBufferAttribute(shellAttr, 1));
  geo.instanceCount = 30;
  let eye;
  if (sp.hammer) eye = [0.875, 0.04, 0.615];
  else { const e = at(sp.eyeS); eye = [e.x, e.cy + e.ry * 0.3, e.rz * 0.93]; }
  return (geoCache[key] = { geo, eye, r: sp.eyeR });
}

export const SKINS = [
  { id: 'taupe', zh: '灰褐', c: '#8f877b', c2: '#8f877b', b: '#f1ebdf', p: 0 },
  { id: 'ocean', zh: '海藍', c: '#5f86a6', c2: '#5f86a6', b: '#f3f1ea', p: 0 },
  { id: 'strawberry', zh: '草莓', c: '#dc97a6', c2: '#dc97a6', b: '#fbeee6', p: 0 },
  { id: 'mint', zh: '薄荷', c: '#8cc4b0', c2: '#8cc4b0', b: '#f4f3e6', p: 0 },
  { id: 'spots', zh: '鯨鯊斑點', c: '#4a6078', c2: '#eef0ea', b: '#f1efe8', p: 1 },
  { id: 'tiger', zh: '虎紋', c: '#d9a55c', c2: '#4a3a2c', b: '#f6ecd8', p: 2 },
  { id: 'cow', zh: '乳牛', c: '#f2efe8', c2: '#2c2a29', b: '#f6d9d6', p: 3 },
  { id: 'rainbow', zh: '彩虹', c: '#e58a8a', c2: '#8ab6e5', b: '#fbf6ea', p: 4 },
  { id: 'starry', zh: '星空', c: '#2b2f4a', c2: '#f4e08a', b: '#565b80', p: 5 },
];

// ---------- material ----------
function makeMaterial() {
  const uniforms = {
    uTime: { value: 0 }, uShells: { value: 30 }, uPhase: { value: 0 }, uAmp: { value: 0.2 }, uTurn: { value: 0 },
    uFurLen: { value: 0.05 }, uStuff: { value: 0.0 }, uDensity: { value: 85 },
    uColor: { value: new THREE.Color('#8f877b') }, uColor2: { value: new THREE.Color('#8f877b') }, uPattern: { value: 0 }, uBelly: { value: new THREE.Color('#f1ebdf') },
    uLight: { value: new THREE.Vector3(0.35, 0.85, 0.4).normalize() },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: /* glsl */`
      attribute float aShell, aFur, aBelly;
      uniform float uPhase, uAmp, uTurn, uFurLen, uStuff, uTime, uShells;
      varying vec3 vRest, vN, vW; varying float vH, vBelly;
      void main(){
        vec3 p = position, n = normal;
        float h = aShell / (uShells - 1.0);
        vRest = position; vH = h; vBelly = aBelly;
        p += n * uStuff * aFur;
        float s = clamp((${NOSE_X.toFixed(2)} - p.x) / 2.4, 0.0, 1.3);
        float amp = uAmp * (0.035 + s * s);
        float ph = uPhase - s * 5.2;
        float dz = amp * sin(ph) - uTurn * s * s;
        float slope = -(uAmp * 2.0 * s * sin(ph) - amp * 5.2 * cos(ph) - uTurn * 2.0 * s) / 2.4;
        float L = uFurLen * aFur;
        vec3 flow = vec3(-1.0, -0.35, 0.0);
        flow -= n * dot(flow, n);
        vec3 q = p + n * h * L + flow * h * h * L * 0.55;
        q.z -= amp * cos(ph) * h * h * 0.6;
        q.y += sin(uTime * 1.3 + p.x * 3.0) * 0.004 * h;
        q.z += dz;
        q.y += 0.02 * s * sin(ph * 0.5);
        n = normalize(vec3(n.x - slope * n.z, n.y, n.z));
        vec4 w = modelMatrix * vec4(q, 1.0);
        vW = w.xyz; vN = normalize(mat3(modelMatrix) * n);
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */`
      precision highp float;
      uniform vec3 uColor, uColor2, uBelly, uLight; uniform float uDensity, uPattern;
      varying vec3 vRest, vN, vW; varying float vH, vBelly;
      float hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float vnoise(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
        return mix(mix(mix(hash(i), hash(i+vec3(1,0,0)), f.x), mix(hash(i+vec3(0,1,0)), hash(i+vec3(1,1,0)), f.x), f.y),
                   mix(mix(hash(i+vec3(0,0,1)), hash(i+vec3(1,0,1)), f.x), mix(hash(i+vec3(0,1,1)), hash(i+vec3(1,1,1)), f.x), f.y), f.z); }
      float dots(vec3 p, float cell, float rad, float prob){ vec3 c = p / cell; vec3 i = floor(c), f = fract(c) - 0.5;
        vec3 j = (vec3(hash(i+1.3), hash(i+4.1), hash(i+8.7)) - 0.5) * 0.4;
        return (1.0 - smoothstep(rad, rad + 0.06, length(f - j))) * step(hash(i + 2.9), prob); }
      vec3 skin(vec3 p){
        if (uPattern < 0.5) return uColor;
        if (uPattern < 1.5) return mix(uColor, uColor2, dots(p, 0.115, 0.2, 0.85));
        if (uPattern < 2.5) { float m = smoothstep(0.5, 0.75, sin(p.x * 15.0 + sin(p.y * 6.0 + p.z * 3.0) * 1.3)) * smoothstep(-0.12, 0.08, p.y + 0.25 * vnoise(p * 9.0) - 0.1); return mix(uColor, uColor2, m); }
        if (uPattern < 3.5) return mix(uColor, uColor2, smoothstep(0.54, 0.58, vnoise(p * 3.4 + 7.0)));
        if (uPattern < 4.5) { vec3 c = 0.5 + 0.5 * cos(6.2832 * (p.x * 0.42 + 0.05 + vec3(0.0, 0.33, 0.67))); return mix(c * c, vec3(1.0), 0.18); }
        return mix(uColor, uColor2, dots(p, 0.1, 0.1, 0.4));
      }
      const mat3 R = mat3(0.36, 0.48, -0.8, -0.8, 0.6, 0.0, 0.48, 0.64, 0.6);
      void main(){
        vec3 q = R * vRest * uDensity;
        vec3 id = floor(q), f = fract(q) - 0.5;
        float r1 = hash(id), r2 = hash(id + 3.7), r3 = hash(id + 9.1), r4 = hash(id + 5.3);
        float len = 0.62 + 0.38 * r1;
        if (vH > 0.001) {
          float d = length(f - (vec3(r2, r3, r4) - 0.5) * 0.45);
          if (vH > len || d > 0.8 * (1.0 - 0.7 * vH / len)) discard;
        }
        vec3 base = mix(skin(vRest), uBelly, vBelly);
        base *= 0.9 + 0.2 * r2;
        vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
        float nl = dot(n, uLight);
        float diff = clamp(nl * 0.6 + 0.4, 0.0, 1.0);
        float ao = mix(0.5, 1.0, pow(vH, 0.6));
        float hemi = 0.5 + 0.5 * n.y;
        vec3 col = base * (diff * 0.95 + 0.4 * hemi + 0.2) * ao;
        float rim = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 2.5);
        col += base * rim * 0.6 * vH + vec3(1.0, 0.97, 0.92) * rim * 0.12 * vH * clamp(nl + 0.4, 0.0, 1.0);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
  });
  return { uniforms, mat };
}

const DEFAULTS = { species: 'hammer', skin: 'taupe', furLength: 0.04, stuffing: 0.005, tailBeat: 0.75, background: null, shadow: true, interactive: true, shells: 30, maxPixelRatio: 2 };
const skinOf = (k) => (typeof k === 'string' ? SKINS.find((x) => x.id === k) : k) || SKINS[0];

export function createPlushShark(container, options = {}) {
  const o = { ...DEFAULTS };
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:none';
  container.appendChild(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
  const { uniforms, mat } = makeMaterial();

  const shark = new THREE.Group();
  let cur = buildGeo(o.species);
  let geo = cur.geo.clone();
  const fur = new THREE.Mesh(geo, mat); fur.frustumCulled = false;
  shark.add(fur);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0c0c0d }), glint = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const eyeGeo = new THREE.SphereGeometry(1, 24, 16), glintGeo = new THREE.SphereGeometry(0.25, 12, 8);
  const eyes = [];
  for (const sgn of [1, -1]) {
    const e = new THREE.Mesh(eyeGeo, eyeMat), g = new THREE.Mesh(glintGeo, glint);
    g.position.set(0.4, 0.55, sgn * 0.65); e.add(g);
    e.userData.sgn = sgn; shark.add(e); eyes.push(e);
  }
  scene.add(shark);

  const sc = document.createElement('canvas'); sc.width = sc.height = 128;
  const sx = sc.getContext('2d'), gr = sx.createRadialGradient(64, 64, 4, 64, 64, 62);
  gr.addColorStop(0, 'rgba(60,52,44,0.3)'); gr.addColorStop(0.5, 'rgba(60,52,44,0.12)'); gr.addColorStop(1, 'rgba(60,52,44,0)');
  sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
  const shadowTex = new THREE.CanvasTexture(sc);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 1.1), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.rotation.order = 'YXZ';
  scene.add(shadow);

  function resize() {
    const w = Math.max(1, container.clientWidth), h = Math.max(1, container.clientHeight), a = w / h;
    renderer.setPixelRatio(Math.min(devicePixelRatio, o.maxPixelRatio));
    renderer.setSize(w, h, false);
    camera.aspect = a;
    const d = a < 1 ? 5.0 / Math.pow(a, 0.9) : 5.0;
    camera.position.set(0, d * 0.5, d * 0.86);
    camera.lookAt(0, 0.45, 0);
    camera.updateProjectionMatrix();
  }

  const st = { x: -0.6, z: 0.2, th: 0.3, turn: 0, phase: 0, tx: 0.6, tz: -0.3, dash: 0, userT: 0 };
  const range = () => {
    const halfW = Math.tan(camera.fov * Math.PI / 360) * camera.position.length() * camera.aspect;
    const wide = camera.aspect >= 1;
    return [Math.max(0.3, halfW - (wide ? 1.75 : 1.15)), wide ? 0.7 : 1.3];
  };
  function wander() { const [rx, rz] = range(); st.tx = (o.offsetX || 0) + (Math.random() * 2 - 1) * rx; st.tz = (Math.random() * 2 - 1) * rz; }
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.7), hit = new THREE.Vector3();
  function onDown(e) {
    if (!o.interactive) return;
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
    if (ray.ray.intersectPlane(plane, hit)) { st.tx = hit.x; st.tz = hit.z; st.dash = 1; st.userT = 4; }
  }
  canvas.addEventListener('pointerdown', onDown);

  const target = new THREE.Color(), target2 = new THREE.Color(), targetB = new THREE.Color();
  let first = true;
  function set(p = {}) {
    const prevSpecies = o.species;
    Object.assign(o, p);
    if (!SPECIES[o.species]) o.species = prevSpecies;
    if ('species' in p || first) { cur = buildGeo(o.species); geo.dispose(); geo = cur.geo.clone(); fur.geometry = geo; }
    const n = Math.max(12, Math.min(MAX_SHELLS, Math.round(o.shells)));
    geo.instanceCount = n; uniforms.uShells.value = n;
    const k = skinOf(o.skin);
    target.set(k.c); target2.set(k.c2 || k.c); targetB.set(k.b || '#f1ebdf'); uniforms.uPattern.value = k.p || 0;
    if (first) { uniforms.uColor.value.copy(target); uniforms.uColor2.value.copy(target2); uniforms.uBelly.value.copy(targetB); }
    uniforms.uFurLen.value = +o.furLength; uniforms.uStuff.value = +o.stuffing;
    shadow.visible = !!o.shadow;
    if (o.background) renderer.setClearColor(new THREE.Color(o.background), 1); else renderer.setClearColor(0x000000, 0);
    if ('maxPixelRatio' in p) resize();
    first = false;
  }
  set(options); resize();

  let raf = 0, last = performance.now(), visible = true, dead = false;
  function frame(now) {
    raf = 0; if (dead || !visible) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const t = now / 1000, beat = +o.tailBeat;
    const kc = 1 - Math.exp(-dt * 5); uniforms.uColor.value.lerp(target, kc); uniforms.uColor2.value.lerp(target2, kc); uniforms.uBelly.value.lerp(targetB, kc);
    st.dash = Math.max(0, st.dash - dt * 0.6); st.userT -= dt;
    const dx = st.tx - st.x, dz = st.tz - st.z;
    if (Math.hypot(dx, dz) < 0.45) { st.userT = -1; wander(); }
    let diff = Math.atan2(-dz, dx) - st.th;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    const want = Math.max(-1.5, Math.min(1.5, diff * 1.6)) * (0.6 + beat * 0.4);
    st.turn += (want - st.turn) * (1 - Math.exp(-dt * 2.5));
    st.th += st.turn * dt;
    const speed = (0.42 + 0.9 * st.dash) * beat;
    st.x += Math.cos(st.th) * speed * dt; st.z -= Math.sin(st.th) * speed * dt;
    st.phase += dt * (4.2 + 6 * st.dash) * beat;
    uniforms.uTime.value = t; uniforms.uPhase.value = st.phase;
    uniforms.uAmp.value = 0.2 + 0.1 * st.dash; uniforms.uTurn.value = st.turn * 0.42;
    shark.position.set(st.x, 0.7 + 0.05 * Math.sin(t * 0.9), st.z);
    shark.rotation.set(-st.turn * 0.22 + 0.04 * Math.sin(st.phase), st.th + 0.05 * Math.sin(st.phase + 1.2), 0.05 * Math.sin(t * 0.7), 'YXZ');
    const furOut = o.species === 'hammer' ? 0 : uniforms.uFurLen.value * 0.55;
    for (const e of eyes) { e.position.set(cur.eye[0], cur.eye[1], e.userData.sgn * (cur.eye[2] + uniforms.uStuff.value * 0.8 + furOut)); e.scale.setScalar(cur.r); }
    shadow.position.set(st.x + 0.15, 0, st.z + 0.1); shadow.rotation.y = st.th;
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf && visible && !dead) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const ro = new ResizeObserver(resize); ro.observe(container);
  const io = new IntersectionObserver((en) => { visible = en[0].isIntersecting; kick(); }); io.observe(canvas);
  kick();

  return {
    canvas,
    get options() { return { ...o }; },
    set,
    destroy() {
      dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      geo.dispose(); mat.dispose(); eyeGeo.dispose(); glintGeo.dispose(); eyeMat.dispose(); glint.dispose();
      shadow.geometry.dispose(); shadow.material.dispose(); shadowTex.dispose();
      renderer.dispose(); canvas.remove();
    },
  };
}
