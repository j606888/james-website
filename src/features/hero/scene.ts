// Hero WebGL scene: dot-grid sea, floating dust, and the dot amoeba in the middle.
// Ported from design/dingding-homepage.html (the <script type="module"> block). Shaders and every
// animation parameter are copied as-is — change the design file first if anything here should move.
// Differences from the design:
//   - layout follows the text instead of fixed fractions, so every screen shape works: the amoeba is
//     centred and sized to the gap between the header and the hero text, and the camera tilts so the
//     wave starts just below the buttons (design: blob at 25% height, camera target y 2.95 / 3.6);
//   - wrapped in mountHero() with a dispose function for React;
//   - shaders compile with compileAsync before the first frame, so they don't block the page;
//   - drawing runs only while the tab is visible, the hero is on screen AND no case page is open
//     (the design restarted on tab focus even when scrolled away).
import * as THREE from "three";
import { BLOB_VARIANTS, pickBlob } from "./blob";

const noise = `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

export function mountHero(canvas: HTMLCanvasElement, hero: HTMLElement): () => void {
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = innerWidth < 700;

const renderer = new THREE.WebGLRenderer({canvas, antialias:false, powerPreference:'high-performance'});
let dpr = Math.min(devicePixelRatio, mobile ? 1.5 : 2);
renderer.setPixelRatio(dpr);
renderer.setClearColor(0x050507, 1);
renderer.autoClear = false;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
const camBase = new THREE.Vector3(0, 2.6, 12);
const target = new THREE.Vector3(0, mobile ? 3.6 : 2.95, 0); // re-aimed in resize()

const COLS = mobile ? 150 : 300, ROWS = mobile ? 100 : 150, W = 64, D = 46;
const pos = new Float32Array(COLS * ROWS * 3), rnd = new Float32Array(COLS * ROWS);
let i = 0;
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
  pos[i*3] = (c / (COLS-1) - .5) * W; pos[i*3+1] = 0; pos[i*3+2] = 8 - (r / (ROWS-1)) * D;
  rnd[i++] = Math.random();
}
const geo = new THREE.BufferGeometry();
geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
geo.setAttribute('aRnd', new THREE.BufferAttribute(rnd, 1));

const waveMat = new THREE.ShaderMaterial({
  transparent:true, depthWrite:false, blending:THREE.AdditiveBlending,
  uniforms:{uTime:{value:0}, uPR:{value:dpr}, uSize:{value: mobile ? 44.0 : 30.0}, uMouse:{value:new THREE.Vector2()}},
  vertexShader: noise + `
    uniform float uTime, uPR, uSize; uniform vec2 uMouse;
    attribute float aRnd;
    varying float vAlpha; varying float vGlow; varying float vCrest;
    void main(){
      vec3 p = position; float t = uTime;
      float breath = 0.8 + 0.2 * sin(t * 1.5708);
      float h = 0.75 * sin(p.x * 0.18 + t * 0.55) * cos(p.z * 0.16 - t * 0.35)
              + 0.55 * snoise(vec3(p.x * 0.07, p.z * 0.09, t * 0.12))
              + 0.18 * sin(p.x * 0.5 + p.z * 0.3 + t * 1.1);
      float md = distance(p.xz, vec2(uMouse.x * 14.0, -6.0 + uMouse.y * 6.0));
      h += 0.45 * exp(-md * md * 0.02);
      p.y = h * breath;
      vCrest = smoothstep(-0.4, 1.1, p.y);
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_Position = projectionMatrix * mv;
      float depth = -mv.z;
      gl_PointSize = uSize * uPR * (0.55 + 0.6 * vCrest) * (0.7 + 0.6 * aRnd) / depth;
      float far = 1.0 - smoothstep(18.0, 46.0, depth);
      float side = 1.0 - smoothstep(18.0, 31.0, abs(p.x));
      float nearF = smoothstep(2.0, 6.0, depth);
      float tw = 0.75 + 0.25 * sin(t * 2.0 + aRnd * 40.0);
      vAlpha = far * side * nearF * (0.35 + 0.65 * vCrest) * tw;
      float sd = length(vec2(p.x * 0.55, (p.z + 9.0) * 0.9));
      vGlow = 0.5 * exp(-sd * sd * 0.04);
    }`,
  fragmentShader: `
    varying float vAlpha; varying float vGlow; varying float vCrest;
    void main(){
      float d = length(gl_PointCoord - 0.5);
      float a = smoothstep(0.5, 0.08, d);
      vec3 col = vec3(0.88, 0.9, 1.0);
      float alpha = a * (vAlpha * 0.85 + vGlow * 0.5);
      if (alpha < 0.004) discard;
      gl_FragColor = vec4(col * (1.0 + vGlow * 0.6), alpha);
    }`
});
scene.add(new THREE.Points(geo, waveMat));

const DUST = mobile ? 120 : 420;
const dPos = new Float32Array(DUST * 3), dRnd = new Float32Array(DUST);
for (let k = 0; k < DUST; k++) {
  dPos[k*3] = (Math.random() - .5) * 46; dPos[k*3+1] = Math.random() * 9 + 0.3; dPos[k*3+2] = 4 - Math.random() * 34; dRnd[k] = Math.random();
}
const dGeo = new THREE.BufferGeometry();
dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
dGeo.setAttribute('aRnd', new THREE.BufferAttribute(dRnd, 1));
const dustMat = new THREE.ShaderMaterial({
  transparent:true, depthWrite:false, blending:THREE.AdditiveBlending,
  uniforms:{uTime:{value:0}, uPR:{value:dpr}},
  vertexShader:`
    uniform float uTime, uPR; attribute float aRnd; varying float vA;
    void main(){
      vec3 p = position;
      p.y += mod(uTime * (0.08 + aRnd * 0.15) + aRnd * 9.0, 9.0) - 4.5;
      p.x += sin(uTime * 0.3 + aRnd * 20.0) * 0.6;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      gl_Position = projectionMatrix * mv;
      gl_PointSize = (10.0 + 18.0 * aRnd) * uPR / -mv.z;
      vA = (0.25 + 0.6 * pow(0.5 + 0.5 * sin(uTime * (0.6 + aRnd) + aRnd * 30.0), 3.0)) * (1.0 - smoothstep(14.0, 40.0, -mv.z));
    }`,
  fragmentShader:`
    varying float vA;
    void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(1.0, 0.93, 0.8, smoothstep(0.5, 0.0, d) * vA); }`
});
scene.add(new THREE.Points(dGeo, dustMat));

const mouse = new THREE.Vector2(), smooth = new THREE.Vector2();

/* ---------- centrepiece: dot amoeba, A1 or A4 picked at random on each visit ---------- */
const roundDot = `float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.08, d);`;
const vKey = pickBlob(location.search);
const V = BLOB_VARIANTS[vKey];
document.documentElement.dataset.blob = vKey;

const stage = new THREE.Scene();
const cam2 = new THREE.PerspectiveCamera(35, 1, 0.1, 50); cam2.position.set(0, 0, 10);
const HALF_H = 10 * Math.tan(THREE.MathUtils.degToRad(17.5));
const shared = {uT:{value:0}, uAmp:{value:V.amp}, uFreq:{value:V.freq}, uDetail:{value:V.detail}, uBreath:{value:V.breath}, uM:{value:new THREE.Vector3()}, uIntro:{value:0}};
const DISP = `
  uniform float uT, uAmp, uFreq, uDetail, uBreath, uIntro; uniform vec3 uM;
  vec3 disp(vec3 n, float seed){
    float d = uAmp * snoise(n*uFreq + vec3(seed, 0.0, uT*0.22)) + uDetail * snoise(n*uFreq*2.2 + vec3(uT*0.3, seed, 0.0));
    float ms = length(uM); if (ms > 0.0001) d += ms * pow(max(dot(n, uM/ms), 0.0), 4.0);
    return n * (1.0 + d) * (1.0 + uBreath * sin(uT*1.5708));
  }`;
function dotsLayer(N: number, seed: number, scale: number){
  const p = new Float32Array(N*3), r = new Float32Array(N), ga = Math.PI*(3 - Math.sqrt(5));
  for (let k=0;k<N;k++){ const y = 1 - (k/(N-1))*2, rr = Math.sqrt(1-y*y), th = ga*k; p[k*3]=Math.cos(th)*rr; p[k*3+1]=y; p[k*3+2]=Math.sin(th)*rr; r[k]=Math.random(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p,3)); g.setAttribute('aRnd', new THREE.BufferAttribute(r,1));
  const m = new THREE.ShaderMaterial({transparent:true, depthWrite:false, blending:THREE.AdditiveBlending,
    uniforms:Object.assign({uPR:{value:dpr}, uDot:{value:V.dot}, uAlpha:{value:1}, uScale:{value:scale}}, shared),
    vertexShader: noise + DISP + `
      uniform float uPR, uDot, uAlpha, uScale; attribute float aRnd; varying float vA;
      void main(){
        // intro: each dot drifts in from a scattered position
        float k = clamp(uIntro*1.5 - aRnd*0.5, 0.0, 1.0); k = k*k*(3.0 - 2.0*k);
        vec3 n = normalize(position);
        vec3 p = disp(n, ${seed.toFixed(1)}) * uScale * mix(2.6 + aRnd, 1.0, k);
        vec3 nv = normalize(normalMatrix * p);
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        float bulge = length(p)/uScale - 0.85;
        gl_PointSize = uDot * uPR * (0.7 + 0.6*aRnd) * (0.8 + 0.8*clamp(bulge, 0.0, 1.0)) / -mv.z;
        vA = uAlpha * k * (0.15 + 0.85*smoothstep(-0.4, 0.9, nv.z)) * (0.8 + 0.2*sin(uT*2.0 + aRnd*30.0));
      }`,
    fragmentShader: `varying float vA; void main(){ ${roundDot} if (a*vA < 0.004) discard; gl_FragColor = vec4(0.95,0.95,1.0, a*vA); }`});
  return new THREE.Points(g, m);
}
const holder = new THREE.Group(), spin = new THREE.Group(); stage.add(holder); holder.add(spin);
const blobOuter = dotsLayer(mobile ? 1700 : 2600, 0, 1); spin.add(blobOuter);
const blobInner = V.shell ? dotsLayer(mobile ? 500 : 800, 7, .5) : null;
if (blobInner) { blobInner.material.uniforms.uAlpha.value = 0.9; spin.add(blobInner); }
const haloMat = new THREE.ShaderMaterial({transparent:true, depthWrite:false, blending:THREE.AdditiveBlending, uniforms:{uT:shared.uT, uIntro:shared.uIntro},
  vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader:`uniform float uT, uIntro; varying vec2 vUv; void main(){ float d = length(vUv - 0.5)*2.0; float a = pow(max(1.0 - d, 0.0), 2.6) * 0.18 * (0.85 + 0.15*sin(uT*1.5708)) * uIntro; gl_FragColor = vec4(0.92,0.94,1.0, a); }`});
const haloM = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.8), haloMat); haloM.renderOrder = -1; holder.add(haloM);
const blobMats = [blobOuter.material].concat(blobInner ? [blobInner.material] : []);
let halfW = HALF_H, centerY = 0, fit = 1, bt = 0;
const local = new THREE.Vector2(), bulge = new THREE.Vector3(), q = new THREE.Quaternion();
function blobFrame(dt: number){
  bt += dt * V.speed;
  shared.uT.value = reduce ? 6 : bt;
  shared.uIntro.value = reduce ? 1 : Math.min(1, shared.uIntro.value + dt*0.55);
  spin.rotation.y = bt*0.12; spin.rotation.x = Math.sin(bt*0.1)*0.3;
  if (blobInner) blobInner.rotation.y = -bt*0.35;
  holder.rotation.y = smooth.x*0.35; holder.rotation.x = -smooth.y*0.25;
  local.set((mouse.x*halfW)/fit, (mouse.y*HALF_H - centerY)/fit);
  const dl = local.length(), s = 0.28 * Math.exp(-dl*dl*0.35);
  bulge.set(local.x, local.y, 0.8).normalize().multiplyScalar(s).applyQuaternion(q.copy(spin.quaternion).premultiply(holder.quaternion).invert());
  shared.uM.value.lerp(bulge, 0.06);
}

const onPointer = (e: PointerEvent) => {
  const r = hero.getBoundingClientRect();
  mouse.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height * 2 - 1));
};
hero.addEventListener('pointermove', onPointer);

// Where the wave's visible top edge is (calibrated against the design's own framing).
const WAVE_TOP = new THREE.Vector3(0, 0.6, -22), probe = new THREE.Vector3();
function waveTopPx(ty: number, h: number){
  camera.position.copy(camBase); camera.lookAt(0, ty, 0); camera.updateMatrixWorld();
  probe.copy(WAVE_TOP).project(camera);
  return (1 - (probe.y + 1) / 2) * h;
}
function resize(){
  const w = hero.clientWidth, h = hero.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = w / h < 0.8 ? 68 : 55;
  camera.updateProjectionMatrix();
  cam2.aspect = w / h; cam2.updateProjectionMatrix();
  halfW = HALF_H * w / h;
  // Layout positions (offsetTop ignores the text's entrance transform).
  const hdr = document.getElementById('hdr'), hi = hero.querySelector<HTMLElement>('.hi'), cta = hero.querySelector<HTMLElement>('.cta');
  const gapTop = (hdr ? hdr.offsetHeight : 64) + 8, gapBot = hi ? hi.offsetTop - 18 : h * 0.5;
  const k = 2 * HALF_H / h; // world units per CSS pixel on the blob's plane
  centerY = HALF_H - ((gapTop + gapBot) / 2) * k;
  fit = Math.max(0.12, Math.min(0.66, halfW * 0.4, ((gapBot - gapTop) / 2) * k / 1.35));
  holder.position.y = centerY; holder.scale.setScalar(fit);
  // Tilt the camera so the wave starts a little below the buttons.
  const want = (cta ? cta.offsetTop + cta.offsetHeight : h * 0.66) + h * 0.05;
  let lo = 0, hi2 = 20;
  for (let n = 0; n < 24; n++) { const mid = (lo + hi2) / 2; if (waveTopPx(mid, h) < want) lo = mid; else hi2 = mid; }
  target.y = (lo + hi2) / 2;
}
const ro = new ResizeObserver(resize); ro.observe(hero); const hc = hero.querySelector('.hc'); if (hc) ro.observe(hc); resize();

const clock = new THREE.Clock();
let elapsed = 0, running = false, frames = 0, last = performance.now(), slowSum = 0, raf = 0;
function frame(){
  if (!running) return;
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = reduce ? 6.0 : (elapsed += dt);
  smooth.lerp(mouse, 0.04);
  waveMat.uniforms.uTime.value = t; waveMat.uniforms.uMouse.value.copy(smooth);
  dustMat.uniforms.uTime.value = t;
  camera.position.set(camBase.x + smooth.x * 0.9, camBase.y + smooth.y * 0.35, camBase.z);
  camera.lookAt(target);
  blobFrame(reduce ? 0 : dt);
  renderer.clear(); renderer.render(scene, camera); renderer.clearDepth(); renderer.render(stage, cam2);
  if (!canvas.classList.contains('ready')) canvas.classList.add('ready');
  const now = performance.now();
  // first ~2 s (120 frames): if frames average over 22 ms, drop to 1× resolution
  if (frames < 120) { slowSum += now - last; frames++;
    if (frames === 120 && slowSum / 120 > 22 && dpr > 1) { dpr = 1; renderer.setPixelRatio(1); waveMat.uniforms.uPR.value = dustMat.uniforms.uPR.value = 1; blobMats.forEach(m => m.uniforms.uPR.value = 1); resize(); } }
  last = now;
  if (!reduce) raf = requestAnimationFrame(frame);
}
function start(){ if (running) return; running = true; clock.getDelta(); last = performance.now(); frame(); }
function stop(){ running = false; cancelAnimationFrame(raf); }

// Draw only while the tab is visible, the hero is on screen and no case page covers it (html.lock).
let heroVisible = true;
const locked = () => document.documentElement.classList.contains('lock');
const sync = () => (!document.hidden && heroVisible && !locked() ? start() : stop());
document.addEventListener('visibilitychange', sync);
const io = new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; sync(); }); io.observe(hero);
const mo = new MutationObserver(sync); mo.observe(document.documentElement, {attributes:true, attributeFilter:['class']});
// Compile the shaders off the main thread where the browser allows it, then start drawing.
let disposed = false;
// (Without KHR_parallel_shader_compile, compileAsync only logs a warning, so start straight away like the design.)
if (renderer.extensions.has('KHR_parallel_shader_compile')) {
  Promise.all([renderer.compileAsync(scene, camera), renderer.compileAsync(stage, cam2)]).catch(() => {}).then(() => { if (!disposed) sync(); });
} else sync();

return () => {
  disposed = true;
  stop();
  document.removeEventListener('visibilitychange', sync);
  hero.removeEventListener('pointermove', onPointer);
  io.disconnect(); mo.disconnect(); ro.disconnect();
  scene.traverse(o => { if (o instanceof THREE.Points || o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); } });
  stage.traverse(o => { if (o instanceof THREE.Points || o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); } });
  renderer.dispose();
};
}
