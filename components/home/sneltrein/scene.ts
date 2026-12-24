import * as THREE from "three";

/**
 * Rode hogesnelheidstrein die uit een sneeuwstorm komt aanrijden en remt met de gele streep in beeld.
 * Eigen ontwerp, zonder merk of logo van een vervoerder. Alles is hier getekend: er wordt geen model of foto geladen.
 * De trein ligt langs de x-as en rijdt naar +x. De neus begint bij s = 0, de rest van de trein ligt daarachter.
 */
export type Besturing = { opnieuw: () => void; pauze: (p: boolean) => void; toon: (t: number) => void; stop: () => void };
type Opties = { compact: boolean; letter: string; klaar?: () => void };

const ROOD = "#c4101f", DONKERROOD = "#7d0a16", GEEL = "#ffd400", INKT = "#0b1220", GLAS = "#0a0d13";
const LENGTE = 24; // eerste rijtuig, met neus
const HOOG = 4.3;
const DUUR = 7.2;

const klem = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const zacht = (a: number, b: number, v: number) => { const t = klem((v - a) / (b - a)); return t * t * (3 - 2 * t); };
/** Vloeiende lijn door een rij punten [plaats, waarde]. */
function lijn(p: [number, number][]) {
  return (s: number) => {
    if (s <= p[0][0]) return p[0][1];
    for (let i = 1; i < p.length; i++) if (s <= p[i][0]) {
      const [x0, y0] = p[i - 1], [x1, y1] = p[i], d = x1 - x0;
      const a = i > 1 ? (y1 - p[i - 2][1]) / (x1 - p[i - 2][0]) : (y1 - y0) / d;
      const b = i < p.length - 1 ? (p[i + 1][1] - y0) / (p[i + 1][0] - x0) : 0;
      const t = (s - x0) / d, t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * y0 + (t3 - 2 * t2 + t) * d * a + (3 * t2 - 2 * t3) * y1 + (t3 - t2) * d * b;
    }
    return p[p.length - 1][1];
  };
}
const dak = lijn([[0, 1.28], [0.12, 1.55], [0.5, 1.86], [1.3, 2.2], [2.2, 2.55], [3.2, 3.15], [4.3, 3.72], [5.6, 4.02], [7, 4.1]]);
const bodem = lijn([[0, 0.98], [0.12, 0.74], [0.5, 0.52], [1.4, 0.42], [3, 0.42]]);
const breed = lijn([[0, 0.16], [0.12, 0.52], [0.5, 0.86], [1.3, 1.12], [2.6, 1.32], [4.2, 1.43], [6, 1.46]]);
const hoekig = lijn([[0, 2], [1, 2.3], [3, 2.9], [6, 3.9]]);

/** Huid van een rijtuig: ringen langs de lengte. De tekening wordt van opzij geprojecteerd. */
function huid(lengte: number, neus: boolean) {
  const ringen: number[] = [];
  if (neus) for (let i = 0; i <= 56; i++) ringen.push(7 * Math.pow(i / 56, 1.7));
  else ringen.push(0);
  ringen.push(lengte);
  const RND = 56, pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (const s of ringen) {
    const p = neus ? s : 9, yt = dak(p), yb = bodem(p), w = breed(p), e = 2 / hoekig(p);
    for (let j = 0; j <= RND; j++) {
      const a = (j / RND) * Math.PI * 2, c = Math.cos(a), q = Math.sin(a);
      const y = (yt + yb) / 2 + ((yt - yb) / 2) * Math.sign(q) * Math.abs(q) ** e;
      pos.push(-s, y, w * Math.sign(c) * Math.abs(c) ** e);
      uv.push(1 - s / lengte, y / HOOG);
    }
  }
  const n = RND + 1;
  if (neus) {
    /* neuspunt dicht */
    const mid = pos.length / 3; pos.push(0.05, 1.13, 0); uv.push(1, 1.13 / HOOG);
    for (let j = 0; j < RND; j++) idx.push(mid, j + 1, j);
  }
  for (let i = 0; i < ringen.length - 1; i++) for (let j = 0; j < RND; j++) {
    const a = i * n + j, b = a + n;
    idx.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  /* naad onderin (j = 0 en j = RND zijn hetzelfde punt) */
  const nor = g.attributes.normal;
  for (let i = 0; i < ringen.length; i++) {
    const a = i * n, b = a + RND, v = new THREE.Vector3(nor.getX(a) + nor.getX(b), nor.getY(a) + nor.getY(b), nor.getZ(a) + nor.getZ(b)).normalize();
    nor.setXYZ(a, v.x, v.y, v.z); nor.setXYZ(b, v.x, v.y, v.z);
  }
  return g;
}

/** Tekent de zijkant. Bij de voorste wagen komt de aanbieding op de gele streep. */
function lak(lengte: number, neus: boolean, compact: boolean, letter: string, breedte: number) {
  const c = document.createElement("canvas");
  const m = breedte / lengte;
  c.width = breedte; c.height = Math.round(HOOG * m);
  const g = c.getContext("2d")!;
  const X = (s: number) => (lengte - s) * m, Y = (y: number) => (HOOG - y) * m;
  const vlak = (kleur: string | CanvasGradient, pts: [number, number][]) => {
    g.fillStyle = kleur; g.beginPath(); pts.forEach(([s, y], i) => (i ? g.lineTo(X(s), Y(y)) : g.moveTo(X(s), Y(y)))); g.closePath(); g.fill();
  };
  const [onder, boven] = compact ? [0.82, 2.72] : [0.98, 2.42];
  const [raamO, raamB] = compact ? [2.94, 3.42] : [2.72, 3.36];
  const v = g.createLinearGradient(0, Y(4.1), 0, Y(0.4));
  v.addColorStop(0, "#4a4f58"); v.addColorStop(0.11, "#4a4f58"); v.addColorStop(0.125, DONKERROOD); v.addColorStop(0.2, ROOD); v.addColorStop(0.8, ROOD); v.addColorStop(1, DONKERROOD);
  g.fillStyle = v; g.fillRect(0, 0, c.width, c.height);
  vlak("#1b1f27", [[0, 0], [0, 0.72], [lengte, 0.72], [lengte, 0]]);

  /* gele streep, op de neus loopt hij in een punt uit */
  if (neus) vlak(GEEL, [[1.55, 1.42], [3.2, 1.75], [5.1, boven], [lengte, boven], [lengte, onder], [4.6, onder], [2.6, 1.12]]);
  else vlak(GEEL, [[0, boven], [lengte, boven], [lengte, onder], [0, onder]]);
  const wit = 0.05;
  vlak("#ffffff", [[neus ? 5.1 : 0, boven + wit], [lengte, boven + wit], [lengte, boven], [neus ? 5.1 : 0, boven]]);
  vlak("#ffffff", [[neus ? 4.6 : 0, onder], [lengte, onder], [lengte, onder - wit], [neus ? 4.6 : 0, onder - wit]]);

  /* ramen als een donkere band met lichte stijlen */
  const r0 = neus ? 7.4 : 0.9;
  const rond = (s0: number, s1: number, y0: number, y1: number, kleur: string | CanvasGradient, r = 0.12) => { g.fillStyle = kleur; g.beginPath(); g.roundRect(X(s1), Y(y1), (s1 - s0) * m, (y1 - y0) * m, r * m); g.fill(); };
  rond(r0, lengte - 0.9, raamO, raamB, GLAS, 0.16);
  const warm = g.createLinearGradient(0, Y(raamB), 0, Y(raamO));
  warm.addColorStop(0, "#ffe9b8"); warm.addColorStop(1, "#c98f45");
  for (let s = r0 + 0.25; s < lengte - 2.2; s += 1.72) rond(s, s + 1.36, raamO + 0.09, raamB - 0.09, warm, 0.09);

  if (neus) {
    /* voorruit: van opzij is dat een strook langs de schuine bovenkant */
    const ruit: [number, number][] = [];
    for (let s = 2.15; s <= 4.25; s += 0.1) ruit.push([s, dak(s) + 0.2]);
    for (let s = 4.25; s >= 2.15; s -= 0.1) ruit.push([s, dak(s) - 0.1 - 0.62 * Math.sin(((s - 2.15) / 2.1) * Math.PI) ** 0.6]);
    vlak(GLAS, ruit);
    /* deur van de machinist en naden */
    g.strokeStyle = "#00000055"; g.lineWidth = 0.025 * m;
    g.strokeRect(X(6.7), Y(3.45), 0.8 * m, (3.45 - 0.75) * m);
    rond(6.02, 6.58, 2.94, 3.32, GLAS, 0.08);
    g.beginPath(); g.moveTo(X(0.62), Y(1.95)); g.quadraticCurveTo(X(0.86), Y(1.2), X(0.62), Y(0.5)); g.stroke();
    /* lamphuis */
    vlak("#0d1016", [[0.34, 1.2], [0.6, 1.5], [1.5, 1.72], [1.62, 1.6], [1.1, 1.3], [0.55, 1.12]]);

    const regels = compact
      ? ["EXPRESS-AANBIEDING(*)", "voor de eerste 50 aanmeldingen", "Gratis website + hosting", "€ 99 ex btw, eerste 12 maanden!", "Daarna € 20 ex btw per maand(*)"]
      : ["EXPRESS-AANBIEDING voor de eerste 50 aanmeldingen(*)", "Gratis website en hosting € 99 ex btw de eerste 12 maanden!", "Daarna slechts € 20 ex btw per maand(*)"];
    const [vak, start, groot] = compact ? [6.1, 7.55, [0.41, 0.28, 0.36, 0.32, 0.31]] : [11.4, 6.95, [0.42, 0.38, 0.34]];
    const lucht = compact ? 0.045 : 0.06;
    const maten = regels.map((t, i) => { g.font = `800 ${groot[i] * m}px ${letter}`; return groot[i] * Math.min(1, (vak * m) / g.measureText(t).width); });
    const totaal = maten.reduce((a, b) => a + b, 0) + lucht * (regels.length - 1);
    let y = (boven + onder) / 2 + totaal / 2;
    g.textAlign = "left"; g.textBaseline = "middle";
    regels.forEach((t, i) => {
      g.font = `800 ${maten[i] * m}px ${letter}`;
      g.fillStyle = i === 0 ? "#a80c1a" : INKT;
      g.fillText(t, X(start + vak), Y(y - maten[i] / 2));
      y -= maten[i] + lucht;
    });
  } else {
    g.font = `800 ${0.8 * m}px ${letter}`; g.fillStyle = INKT; g.textAlign = "center"; g.textBaseline = "middle";
    for (const s of [lengte * 0.25, lengte * 0.75]) g.fillText("ALLESIS EXPRESS", X(s), Y((onder + boven) / 2));
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  /* ramen geven zelf licht */
  const e = document.createElement("canvas"); e.width = c.width / 4; e.height = c.height / 4;
  const h = e.getContext("2d")!; h.scale(0.25, 0.25); h.fillStyle = "#000"; h.fillRect(0, 0, c.width, c.height);
  for (let s = r0 + 0.25; s < lengte - 2.2; s += 1.72) { h.fillStyle = "#d9a55a"; h.fillRect(X(s + 1.36), Y(raamB - 0.09), 1.36 * m, (raamB - raamO - 0.18) * m); }
  const licht = new THREE.CanvasTexture(e); licht.colorSpace = THREE.SRGBColorSpace;
  return { t, licht };
}

/** Zachte lichtvlek; met `streep` een brede flits zoals in een filmlens. */
function vlek(streep = false) {
  const c = document.createElement("canvas"); c.width = 256; c.height = streep ? 32 : 256;
  const g = c.getContext("2d")!;
  g.scale(1, c.height / 256);
  const v = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  v.addColorStop(0, "rgba(255,255,255,1)"); v.addColorStop(0.12, "rgba(255,250,235,.75)"); v.addColorStop(0.35, "rgba(220,232,255,.22)"); v.addColorStop(1, "rgba(200,220,255,0)");
  g.fillStyle = v; g.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}
/** Wolk van stuifsneeuw. */
function wolk() {
  const c = document.createElement("canvas"); c.width = 512; c.height = 256;
  const g = c.getContext("2d")!;
  let z = 7; const r = () => ((z = (z * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 90; i++) {
    const x = 60 + r() * 392, y = 60 + r() * 136, s = 24 + r() * 56;
    const v = g.createRadialGradient(x, y, 0, x, y, s);
    v.addColorStop(0, `rgba(236,243,255,${0.05 + r() * 0.1})`); v.addColorStop(1, "rgba(236,243,255,0)");
    g.fillStyle = v; g.fillRect(0, 0, 512, 256);
  }
  return new THREE.CanvasTexture(c);
}

const SNEEUW_VERT = `
attribute vec4 aRand; uniform vec3 uWeg, uMidden, uVak; uniform float uMaat; varying float vA;
void main(){
  vec3 p = mod(position + uWeg * (.75 + aRand.x * .5), uVak) - uVak * .5;
  p.y += sin(aRand.y * 40. + uWeg.x * .35) * .25;
  vec4 mv = viewMatrix * vec4(p + uMidden, 1.);
  float d = -mv.z; gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(uMaat * (.5 + aRand.z) / max(d, .4), 1., uMaat * .5);
  vA = smoothstep(.5, 2.2, d) * (.45 + aRand.w * .55);
}`;
const SNEEUW_FRAG = `
uniform float uDek; varying float vA;
void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(.95, .975, 1., smoothstep(.5, .08, d) * vA * uDek); }`;
const STREEP_VERT = `
attribute vec4 aRand; attribute float aEind; uniform vec3 uWeg, uMidden, uVak, uRicht; varying float vA;
void main(){
  vec3 p = mod(position + uWeg * (1. + aRand.x * .5), uVak) - uVak * .5;
  p += uRicht * aEind * (.4 + aRand.z);
  vec4 mv = viewMatrix * vec4(p + uMidden, 1.);
  gl_Position = projectionMatrix * mv; vA = (1. - aEind) * smoothstep(.8, 3., -mv.z) * (.3 + aRand.w * .7);
}`;
const STREEP_FRAG = `uniform float uDek; varying float vA; void main(){ gl_FragColor = vec4(.93, .965, 1., vA * uDek); }`;
const STUIF_VERT = `
attribute vec4 aRand; uniform float uTijd, uNeus, uKracht, uMaat; varying float vA;
void main(){
  float f = fract(aRand.x + uTijd * (.7 + aRand.y * .6));
  float kant = aRand.w > .5 ? 1. : -1.;
  vec3 p = vec3(uNeus - 1. - aRand.z * 26. - f * 5. * uKracht, .1 + sin(f * 3.1416) * (.35 + aRand.y * 1.5) * uKracht, kant * (1.25 + f * (1.2 + aRand.z * 2.) * uKracht));
  vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(uMaat * (.8 + f * 5.) / max(-mv.z, .5), 1., uMaat);
  vA = (1. - f) * uKracht * .3;
}`;

export function maakTrein(doek: HTMLCanvasElement, { compact, letter, klaar }: Opties): Besturing {
  const renderer = new THREE.WebGLRenderer({ canvas: doek, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  const scene = new THREE.Scene();
  const NACHT = new THREE.Color("#0f1b31"), DAG = new THREE.Color("#3a5276");
  const MIST = NACHT.clone();
  const lucht = (scene.background = NACHT.clone());
  const mist = (scene.fog = new THREE.FogExp2(MIST, 0.05));
  const camera = new THREE.PerspectiveCamera(38, 2, 0.1, 220);

  /* spiegeling: donkere lucht met een paar lichte banen, zodat de lak glanst */
  const omgeving = new THREE.Scene(); omgeving.background = new THREE.Color("#22314a");
  const baan = (x: number, y: number, z: number, b: number, h: number, k: string, f: number) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(b, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k).multiplyScalar(f), side: THREE.DoubleSide })); p.position.set(x, y, z); p.lookAt(0, 0, 0); omgeving.add(p); };
  baan(0, 9, 6, 40, 2.4, "#dfeaff", 5); baan(0, -8, 4, 60, 30, "#9fb4d6", 0.7); baan(20, 3, 8, 6, 10, "#ffffff", 2);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const spiegel = pmrem.fromScene(omgeving, 0.03);
  scene.environment = spiegel.texture; scene.environmentIntensity = 0.75;

  const hemel = new THREE.HemisphereLight("#cfe0ff", "#7d8ca8", 1.1); scene.add(hemel);
  const maan = new THREE.DirectionalLight("#ffffff", 2.1); maan.position.set(4, 7, 11); scene.add(maan);

  /* spoor in de sneeuw */
  const grond = new THREE.Mesh(new THREE.PlaneGeometry(400, 120), new THREE.MeshStandardMaterial({ color: "#c3d2ea", roughness: 1 }));
  grond.rotation.x = -Math.PI / 2; grond.position.y = -0.02; grond.material.depthWrite = false; grond.renderOrder = -1; scene.add(grond);
  const staal = new THREE.MeshStandardMaterial({ color: "#59616e", roughness: 0.35, metalness: 0.8 });
  for (const z of [-0.75, 0.75]) { const r = new THREE.Mesh(new THREE.BoxGeometry(400, 0.14, 0.09), staal); r.position.set(0, 0.07, z); scene.add(r); }
  const hout = new THREE.InstancedMesh(new THREE.BoxGeometry(0.24, 0.06, 2.5), new THREE.MeshStandardMaterial({ color: "#7f8ba0", roughness: 1 }), 240);
  const mat = new THREE.Matrix4(); for (let i = 0; i < 240; i++) hout.setMatrixAt(i, mat.makeTranslation(-110 + i * 0.7, 0.01, 0)); scene.add(hout);

  /* trein */
  const trein = new THREE.Group(); scene.add(trein);
  const maxTex = Math.min(compact ? 4096 : 8192, renderer.capabilities.maxTextureSize);
  const verf = (l: ReturnType<typeof lak>) => new THREE.MeshPhysicalMaterial({ map: l.t, emissiveMap: l.licht, emissive: "#ffffff", emissiveIntensity: 0.9, roughness: 0.36, metalness: 0, clearcoat: 0.55, clearcoatRoughness: 0.14 });
  trein.add(new THREE.Mesh(huid(LENGTE, true), verf(lak(LENGTE, true, compact, letter, maxTex))));
  const wagen = huid(19, false), wagenVerf = verf(lak(19, false, compact, letter, 2048));
  const zwart = new THREE.MeshStandardMaterial({ color: "#12151b", roughness: 0.85 });
  for (let i = 0; i < 3; i++) {
    const x = -LENGTE - 0.5 - i * 19.5;
    const w = new THREE.Mesh(wagen, wagenVerf); w.position.x = x; trein.add(w);
    const balg = new THREE.Mesh(new THREE.BoxGeometry(0.6, 3.2, 2.5), zwart); balg.position.set(x + 0.25, 2.2, 0); trein.add(balg);
  }
  const wiel = new THREE.CylinderGeometry(0.44, 0.44, 0.14, 28).rotateX(Math.PI / 2);
  const wielen: THREE.Mesh[] = [];
  for (const s of [4.6, 7.2, 19.8, 22.4, 28, 30.6]) for (const z of [-1.02, 1.02]) { const w = new THREE.Mesh(wiel, staal); w.position.set(-s, 0.46, z); trein.add(w); wielen.push(w); }
  for (const s of [5.9, 21.1, 29.3]) { const b = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.42, 1.8), zwart); b.position.set(-s, 0.5, 0); trein.add(b); }

  /* koplampen */
  const gloed = vlek(), flits = vlek(true);
  const lampen: { halo: THREE.Sprite; streep: THREE.Sprite; bundel: THREE.Mesh }[] = [];
  const bundelMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uDek: { value: 0.3 } },
    vertexShader: "varying vec2 vU; varying vec3 vN, vV; void main(){ vU = uv; vec4 mv = modelViewMatrix * vec4(position,1.); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
    fragmentShader: "uniform float uDek; varying vec2 vU; varying vec3 vN, vV; void main(){ float r = pow(abs(dot(vN, vV)), 2.6); gl_FragColor = vec4(1., .96, .86, pow(vU.y, 2.2) * r * uDek); }",
  });
  const kegel = new THREE.CylinderGeometry(0.1, 2.6, 17, 40, 1, true).rotateZ(-Math.PI / 2).rotateY(Math.PI).rotateZ(Math.PI).translate(8.5, 0, 0);
  /* de smalle kant hoort bij de lamp */
  if (kegel.attributes.position.getX(0) > 8) kegel.rotateY(Math.PI).translate(17, 0, 0);
  for (const z of [-0.82, 0.82]) {
    const s = 0.72, y = 1.4;
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.15, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(8, 7.6, 6.6), fog: false }));
    lamp.scale.set(1.5, 0.62, 0.7); lamp.position.set(-s, y, z); trein.add(lamp);
    const sprite = (t: THREE.Texture) => { const q = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false })); q.position.set(-s + 0.3, y, z * 1.06); trein.add(q); return q; };
    const bundel = new THREE.Mesh(kegel, bundelMat); bundel.position.set(-s + 0.1, y, z); bundel.rotation.z = -0.035; trein.add(bundel);
    lampen.push({ halo: sprite(gloed), streep: sprite(flits), bundel });
  }
  const spot = new THREE.PointLight("#fff1d6", 90, 30, 1.6); spot.position.set(3.5, 1.3, 0); trein.add(spot);

  /* sneeuw */
  const vak = new THREE.Vector3(34, 13, 26);
  const weg = new THREE.Vector3(), midden = new THREE.Vector3();
  const willekeur = (n: number, dubbel = 1) => {
    const p = new Float32Array(n * dubbel * 3), r = new Float32Array(n * dubbel * 4), e = new Float32Array(n * dubbel);
    for (let i = 0; i < n; i++) {
      const a = [Math.random() * vak.x, Math.random() * vak.y, Math.random() * vak.z], b = [Math.random(), Math.random(), Math.random(), Math.random()];
      for (let k = 0; k < dubbel; k++) { p.set(a, (i * dubbel + k) * 3); r.set(b, (i * dubbel + k) * 4); e[i * dubbel + k] = k; }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("aRand", new THREE.BufferAttribute(r, 4)); g.setAttribute("aEind", new THREE.BufferAttribute(e, 1));
    return g;
  };
  const gemeen = { uWeg: { value: weg }, uMidden: { value: midden }, uVak: { value: vak } };
  const maat = { value: 60 };
  const vlokMat = new THREE.ShaderMaterial({ vertexShader: SNEEUW_VERT, fragmentShader: SNEEUW_FRAG, transparent: true, depthWrite: false, uniforms: { ...gemeen, uMaat: maat, uDek: { value: 1 } } });
  const streepMat = new THREE.ShaderMaterial({ vertexShader: STREEP_VERT, fragmentShader: STREEP_FRAG, transparent: true, depthWrite: false, uniforms: { ...gemeen, uRicht: { value: new THREE.Vector3() }, uDek: { value: 1 } } });
  const stuifMat = new THREE.ShaderMaterial({ vertexShader: STUIF_VERT, fragmentShader: SNEEUW_FRAG, transparent: true, depthWrite: false, uniforms: { uTijd: { value: 0 }, uNeus: { value: 0 }, uKracht: { value: 1 }, uMaat: maat, uDek: { value: 1 } } });
  const deeltjes = [new THREE.Points(willekeur(compact ? 1500 : 3000), vlokMat), new THREE.LineSegments(willekeur(compact ? 380 : 800, 2), streepMat), new THREE.Points(willekeur(compact ? 420 : 900), stuifMat)];
  deeltjes.forEach((d) => { d.frustumCulled = false; d.renderOrder = 3; scene.add(d); });
  const wolkTex = wolk();
  const wolken = Array.from({ length: 9 }, (_, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(26, 11), new THREE.MeshBasicMaterial({ map: wolkTex, color: "#b4c8ea", transparent: true, depthWrite: false, fog: false, opacity: 0.6 }));
    m.renderOrder = 2; scene.add(m); return { m, fase: i / 9, y: 1.4 + ((i * 37) % 10) / 3.2 };
  });

  /* verloop: t = seconden sinds de start */
  let tijd = 0, nu = 0, vorige = 0, frame = 0, stil = false, weg_ = false, gemeld = false;
  const kijk = new THREE.Vector3(), van = new THREE.Vector3(), naar = new THREE.Vector3();
  const plek = (t: number) => -120 * Math.pow(1 - klem(t / DUUR), 2.7);

  function stand(t: number, dt: number) {
    const x = plek(t), snel = klem((plek(t + 0.02) - x) / 0.02 / 50);
    const rust = zacht(DUUR * 0.55, DUUR * 1.02, t);
    trein.position.x = x;
    trein.position.y = Math.sin(nu * 31) * 0.012 * snel;
    wielen.forEach((w) => (w.rotation.z = -x / 0.44));

    /* camera: eerst laag langs het spoor, de koplampen recht in beeld; daarna zwaait hij opzij naar de gele streep */
    const beeld = camera.aspect;
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const [span, hart] = compact ? [6.75, -10.65] : [18.9, -9.05];
    const afstand = Math.max(span / (2 * tan * beeld), (compact ? 4.9 : 5) / (2 * tan)) + 1.46;
    const zwaai = zacht(DUUR * 0.53, DUUR * 0.99, t);
    van.set(5.5, 1.25, compact ? 1.7 : 2.5); naar.set(hart + (compact ? 1.4 : 1.1), compact ? 2.25 : 2.3, afstand);
    camera.position.lerpVectors(van, naar, zwaai);
    camera.position.z += Math.sin(zwaai * Math.PI) * 3;
    const tril = snel * 0.05 * zacht(-60, -4, x);
    camera.position.x += Math.sin(nu * 47) * tril; camera.position.y += Math.sin(nu * 61) * tril + Math.sin(nu * 0.6) * 0.03 * rust;
    kijk.set(THREE.MathUtils.lerp(Math.min(x * 0.5, -4), hart, zwaai), THREE.MathUtils.lerp(1.9, compact ? 2.1 : 2.05, zwaai), 0);
    camera.lookAt(kijk);

    mist.density = THREE.MathUtils.lerp(0.045, 0.008, rust);
    const dag = zacht(DUUR * 0.3, DUUR * 0.95, t);
    MIST.lerpColors(NACHT, DAG, dag); mist.color.copy(MIST); lucht.copy(MIST);
    hemel.intensity = THREE.MathUtils.lerp(0.35, 1.5, dag); maan.intensity = THREE.MathUtils.lerp(0.7, 2.2, dag); scene.environmentIntensity = THREE.MathUtils.lerp(0.35, 0.8, dag);
    const kracht = THREE.MathUtils.lerp(1, 0.24, rust);
    weg.x += dt * THREE.MathUtils.lerp(17, 2.6, rust); weg.y -= dt * THREE.MathUtils.lerp(4.4, 1.5, rust); weg.z += dt * THREE.MathUtils.lerp(4, 0.5, rust);
    midden.set(camera.position.x * 0.8 + kijk.x * 0.2, 4.6, camera.position.z - 9);
    streepMat.uniforms.uRicht.value.set(-1.15, 0.3, -0.27).multiplyScalar(kracht);
    streepMat.uniforms.uDek.value = 0.75 * (1 - rust); vlokMat.uniforms.uDek.value = THREE.MathUtils.lerp(1, 0.62, rust);
    stuifMat.uniforms.uTijd.value = nu; stuifMat.uniforms.uNeus.value = x; stuifMat.uniforms.uKracht.value = klem(snel * 2.4);
    wolken.forEach(({ m, fase, y }) => {
      const f = (fase + nu * THREE.MathUtils.lerp(0.2, 0.03, rust)) % 1;
      const z = fase * 9 - 5;
      m.position.set(kijk.x * 0.6 + camera.position.x * 0.4 - 20 + f * 40, y, z > 1 ? Math.min(z, camera.position.z - 1.5) : z - 2);
      m.quaternion.copy(camera.quaternion);
      (m.material as THREE.MeshBasicMaterial).opacity = Math.sin(f * Math.PI) * THREE.MathUtils.lerp(0.42, z > 1 ? 0.05 : 0.4, rust);
    });

    /* de lampen verblinden als je er recht voor staat */
    for (const l of lampen) {
      l.halo.getWorldPosition(van);
      naar.copy(camera.position).sub(van); const d = naar.length(), recht = klem(naar.x / d);
      const f = 0.25 + 0.75 * recht ** 1.5;
      /* de lamp aan de andere kant schijnt niet door de trein heen */
      const zicht = l.halo.position.z < 0 ? zacht(0.45, 0.8, recht) : 1;
      l.halo.scale.setScalar((1.5 + d * 0.085) * (0.55 + f)); l.halo.material.opacity = klem(0.35 + f) * zicht;
      l.streep.scale.set((5 + d * 0.22) * f, 0.26 + d * 0.006, 1); l.streep.material.opacity = 0.75 * f * zicht;
    }
    bundelMat.uniforms.uDek.value = THREE.MathUtils.lerp(0.42, 0.2, rust);
    if (t >= DUUR && !gemeld) { gemeld = true; klaar?.(); }
  }
  function maten() {
    const b = doek.clientWidth, h = doek.clientHeight;
    if (!b || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, compact ? 2 : 1.6);
    renderer.setPixelRatio(dpr); renderer.setSize(b, h, false);
    camera.aspect = b / h; camera.updateProjectionMatrix(); maat.value = h * dpr * 0.11;
  }
  const teken = () => renderer.render(scene, camera);
  function lus(ms: number) {
    frame = 0;
    if (weg_ || stil) return;
    const dt = Math.min(0.05, vorige ? (ms - vorige) / 1000 : 0.016); vorige = ms;
    tijd += dt; nu += dt; stand(tijd, dt); teken();
    frame = requestAnimationFrame(lus);
  }
  const loop = () => { if (!frame && !stil && !weg_) { vorige = 0; frame = requestAnimationFrame(lus); } };
  const oog = new ResizeObserver(() => { maten(); stand(tijd, 0); teken(); }); oog.observe(doek);
  maten(); stand(0, 0); renderer.compile(scene, camera); loop();

  return {
    opnieuw: () => { tijd = 0; gemeld = false; stil = false; loop(); },
    pauze: (p) => { stil = p; if (p) { cancelAnimationFrame(frame); frame = 0; } else loop(); },
    /** Voor de stilstaande plaat en voor controle: spring naar een moment. */
    toon: (t) => { stil = true; cancelAnimationFrame(frame); frame = 0; nu = t; tijd = t; for (let i = 0; i < 30; i++) stand(t, 0.05); teken(); },
    stop: () => {
      weg_ = true; cancelAnimationFrame(frame); oog.disconnect();
      scene.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); for (const k of [m.material].flat()) if (k) { Object.values(k).forEach((v) => v instanceof THREE.Texture && v.dispose()); k.dispose(); } });
      spiegel.dispose(); pmrem.dispose(); renderer.dispose();
    },
  };
}
