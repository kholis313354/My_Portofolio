import { useEffect, useRef } from "react";
import * as THREE from "three";

const CONFIG = {
  speed: 1, // kecepatan semua animasi
  flapSpeed: 1.05, // kepakan sayap per detik
  floatAmount: 22, // naik-turun badan
  tailSway: 26, // goyangan ekor
  particleCount: 85, // jumlah segitiga terbang
  particleSize: 30,
  circuitCount: 150, // jumlah garis sirkuit
  circuitColor: "#19c9cf",
  background: "#010405",
  maxDpr: 2,
};

// Koordinat desain: kanvas 1906 x 1072, sumbu Y ke bawah
const DESIGN = { width: 1906, height: 1072, cx: 953, cy: 510, birdX: 690 };

// Format tiap segitiga: [warna, x1, y1, x2, y2, x3, y3]
const BODY = [
  ["#ffb000", 632, 412, 674, 493, 594, 481],
  ["#00f5ff", 483, 362, 576, 393, 540, 418],
  ["#00d9e8", 483, 362, 540, 418, 505, 383],
  ["#00ee10", 450, 377, 483, 362, 505, 383],
  ["#ffffff", 450, 377, 504, 383, 483, 422],
  ["#050707", 504, 383, 540, 418, 483, 422],
  ["#555b56", 450, 377, 435, 403, 458, 399],
  ["#747d70", 435, 403, 439, 428, 458, 399],
  ["#5d6c5b", 458, 399, 455, 422, 483, 422],
  ["#ff6500", 483, 422, 540, 418, 553, 475],
  ["#ff7500", 540, 418, 576, 393, 594, 481],
  ["#ff9800", 540, 418, 594, 481, 553, 475],
  ["#ffa300", 576, 393, 632, 412, 594, 481],
  ["#ffc400", 553, 475, 594, 481, 591, 532],
  ["#ff8100", 594, 481, 674, 493, 591, 532],
  ["#ffd000", 594, 481, 640, 430, 674, 493],
  ["#ffc800", 591, 532, 674, 493, 614, 582],
  ["#00a2ff", 614, 582, 674, 493, 684, 551],
  ["#0018ff", 614, 582, 684, 551, 690, 715],
  ["#0030e8", 614, 582, 690, 715, 650, 650],
];

const TAIL = [
  ["#00a9f5", 614, 582, 560, 670, 604, 625],
  ["#00bcff", 616, 590, 588, 748, 634, 625],
  ["#0099ee", 625, 600, 638, 800, 652, 645],
  ["#00c5ff", 640, 620, 672, 902, 670, 670],
  ["#00adff", 655, 635, 720, 938, 690, 700],
];

const WING = [
  ["#00d800", 594, 481, 640, 328, 764, 254],
  ["#f5f500", 594, 481, 764, 254, 687, 463],
  ["#ffe000", 594, 481, 687, 463, 674, 493],
  ["#009300", 764, 254, 922, 210, 687, 463],
  ["#00df00", 687, 463, 838, 299, 958, 291],
  ["#11ff58", 674, 493, 795, 393, 917, 409],
  ["#00bd18", 674, 493, 687, 463, 795, 393],
];

const PIVOT = { x: 626, y: 462 };
const SPAN_ANGLE = -0.67; // arah sayap saat terbentang (radian)

function createFlatMesh(triangles, order) {
  const positions = new Float32Array(triangles.length * 9);
  const colors = new Float32Array(triangles.length * 9);
  const color = new THREE.Color();
  triangles.forEach(([hex, ...p], i) => {
    color.set(hex);
    for (let k = 0; k < 3; k++) {
      positions.set([p[k * 2], p[k * 2 + 1], 0], i * 9 + k * 3);
      color.toArray(colors, i * 9 + k * 3);
    }
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const material = new THREE.MeshBasicMaterial({
    vertexColors: true,
    side: THREE.DoubleSide,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.renderOrder = order;
  mesh.frustumCulled = false;
  return { mesh, base: positions.slice() };
}

function createCircuit(time) {
  let s = 7;
  const rand = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const positions = [];
  const info = [];
  const dirs = [
    [1, 0],
    [1, -1],
    [0, -1],
    [-1, -1],
    [-1, 0],
    [-1, 1],
    [0, 1],
    [1, 1],
  ];

  for (let i = 0; i < CONFIG.circuitCount; i++) {
    let x = Math.round((rand() * 3200 - 650) / 40) * 40;
    let y = Math.round((rand() * 2500 - 600) / 40) * 40;
    let d = Math.floor(rand() * 8);
    let travelled = 0;
    const seed = rand();
    const steps = 3 + Math.floor(rand() * 4);
    for (let j = 0; j < steps; j++) {
      const len = 80 + rand() * 300;
      const nx = x + dirs[d][0] * len;
      const ny = y + dirs[d][1] * len;
      const seg = Math.hypot(nx - x, ny - y);
      positions.push(x, y, 0, nx, ny, 0);
      info.push(travelled, seed, travelled + seg, seed);
      travelled += seg;
      x = nx;
      y = ny;
      d = (d + (rand() < 0.5 ? 1 : 7)) % 8;
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  geometry.setAttribute("aInfo", new THREE.Float32BufferAttribute(info, 2));
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: time,
      uColor: {
        value: new THREE.Color().setStyle(
          CONFIG.circuitColor,
          THREE.LinearSRGBColorSpace,
        ),
      },
    },
    vertexShader: /* glsl */ `
      attribute vec2 aInfo;
      varying vec2 vInfo;
      void main() {
        vInfo = aInfo;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uColor;
      varying vec2 vInfo;
      void main() {
        float wave = fract(vInfo.x / 1100.0 - uTime * (0.10 + vInfo.y * 0.16) + vInfo.y * 9.0);
        float pulse = pow(wave, 9.0);
        float alpha = 0.10 + vInfo.y * 0.12 + pulse * 0.75;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const lines = new THREE.LineSegments(geometry, material);
  lines.frustumCulled = false;
  return lines;
}

function createParticles(time) {
  const n = CONFIG.particleCount;
  const seeds = new Float32Array(n * 12);
  const corners = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const seed = [Math.random(), Math.random(), Math.random(), Math.random()];
    for (let k = 0; k < 3; k++) {
      seeds.set(seed, (i * 3 + k) * 4);
      corners[i * 3 + k] = k;
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(new Float32Array(n * 9), 3),
  );
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 4));
  geometry.setAttribute("aCorner", new THREE.BufferAttribute(corners, 1));
  const material = new THREE.ShaderMaterial({
    uniforms: { uTime: time, uSize: { value: CONFIG.particleSize } },
    vertexShader: /* glsl */ `
      attribute vec4 aSeed;
      attribute float aCorner;
      uniform float uTime, uSize;
      varying vec4 vColor;

      vec3 palette(float t) {
        vec3 c = mix(vec3(0.55, 1.0, 0.0), vec3(0.0, 0.9, 0.08), smoothstep(0.0, 0.3, t));
        c = mix(c, vec3(0.0, 0.62, 0.55), smoothstep(0.3, 0.5, t));
        c = mix(c, vec3(0.08, 0.18, 0.95), smoothstep(0.5, 0.7, t));
        c = mix(c, vec3(0.45, 0.02, 0.8), smoothstep(0.7, 0.85, t));
        return mix(c, vec3(0.95, 0.02, 0.28), smoothstep(0.85, 1.0, t));
      }

      void main() {
        float life = fract(aSeed.x + uTime * mix(0.045, 0.095, aSeed.y));
        float lane = aSeed.z;
        vec2 start = vec2(mix(770.0, 690.0, lane), mix(260.0, 690.0, lane));
        vec2 travel = vec2(mix(520.0, 1150.0, aSeed.w), mix(-330.0, 380.0, lane));
        vec2 pos = start + travel * life;
        pos.y += sin(life * 7.0 + aSeed.w * 6.283) * 28.0;

        float ang = aCorner * 2.0944 + aSeed.w * 6.283 + uTime * mix(-2.2, 2.2, aSeed.y);
        float radius = uSize * mix(0.65, 1.4, aSeed.y) * (1.0 - life * 0.72);
        radius *= aCorner < 0.5 ? 1.65 : 1.0;
        pos += vec2(cos(ang), sin(ang)) * radius;

        vec3 c = mix(palette(lane), vec3(1.0, 0.85, 0.0), life * step(lane, 0.3));
        vColor = vec4(c, smoothstep(0.0, 0.08, life) * (1.0 - smoothstep(0.7, 1.0, life)));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec4 vColor;
      void main() {
        gl_FragColor = vColor;
      }
    `,
    transparent: true,
    side: THREE.DoubleSide,
    depthTest: false,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.renderOrder = 1;
  mesh.frustumCulled = false;
  return mesh;
}

export default function ParrotWallpaper() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      return undefined; // latar gelap dari CSS tetap tampil
    }
    renderer.setClearColor(CONFIG.background, 1);
    const canvas = renderer.domElement;
    Object.assign(canvas.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
    });
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(0, 1, 0, 1, -10, 10);
    const time = { value: 0 };

    const circuit = createCircuit(time);
    const particles = createParticles(time);
    const bird = new THREE.Group();
    const tail = createFlatMesh(TAIL, 2);
    const body = createFlatMesh(BODY, 3);
    const wing = createFlatMesh(WING, 4);
    bird.add(tail.mesh, body.mesh, wing.mesh);
    scene.add(circuit, particles, bird);

    const cos = Math.cos(SPAN_ANGLE);
    const sin = Math.sin(SPAN_ANGLE);

    const animateBird = (t) => {
      const phase = t * CONFIG.flapSpeed * Math.PI * 2;

      // Sayap: memendek, tipis, lalu berbalik ke bawah. Ujung sayap sedikit terlambat.
      const wp = wing.mesh.geometry.attributes.position;
      for (let i = 0; i < wp.count; i++) {
        const dx = wing.base[i * 3] - PIVOT.x;
        const dy = wing.base[i * 3 + 1] - PIVOT.y;
        const along = dx * cos + dy * sin;
        const across = -dx * sin + dy * cos;
        const reach = Math.min(Math.max(along / 390, 0), 1);
        const p = phase - reach * 0.75;
        const theta = 1.18 - 1.18 * Math.cos(p);
        const span = along * Math.cos(theta) * 1.04;
        const chord = across * (0.82 + 0.18 * Math.abs(Math.cos(theta)));
        const a = SPAN_ANGLE - 0.42 * Math.max(Math.cos(p), 0);
        wp.setXY(
          i,
          PIVOT.x + span * Math.cos(a) - chord * Math.sin(a),
          PIVOT.y + span * Math.sin(a) + chord * Math.cos(a),
        );
      }
      wp.needsUpdate = true;

      // Ekor: makin jauh dari badan, makin besar goyangannya
      const tp = tail.mesh.geometry.attributes.position;
      for (let i = 0; i < tp.count; i++) {
        const y = tail.base[i * 3 + 1];
        const k = Math.max((y - 590) / 350, 0);
        tp.setX(
          i,
          tail.base[i * 3] +
            Math.sin(phase - k * 2.2) * CONFIG.tailSway * k * k,
        );
      }
      tp.needsUpdate = true;

      // Badan terangkat setiap kali sayap mengepak ke bawah
      bird.position.set(
        Math.sin(t * 0.7) * 12,
        Math.sin(phase - 2.1) * CONFIG.floatAmount + Math.sin(t * 0.9) * 10,
        0,
      );
    };

    const draw = () => {
      animateBird(time.value);
      renderer.render(scene, camera);
    };

    const layout = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, CONFIG.maxDpr),
      );
      renderer.setSize(w, h, false);

      // Desktop: penuhi layar. HP/tablet: dekatkan kamera ke burung.
      const portrait = 1 - THREE.MathUtils.smoothstep(w / h, 0.8, 1.45);
      const cover = Math.max(w / DESIGN.width, h / DESIGN.height);
      const close = Math.min(w / 780, h / DESIGN.height);
      const fit = Math.min(cover, h / 1040); // pastikan sayap sampai ekor muat
      const scale = THREE.MathUtils.lerp(fit, close, portrait);
      const cx = THREE.MathUtils.lerp(DESIGN.cx, DESIGN.birdX, portrait);
      camera.left = cx - w / scale / 2;
      camera.right = cx + w / scale / 2;
      camera.top = DESIGN.cy - h / scale / 2;
      camera.bottom = DESIGN.cy + h / scale / 2;
      camera.updateProjectionMatrix();
      draw();
    };

    let raf = 0;
    let last = 0;
    let lost = false;

    const frame = (now) => {
      time.value += Math.min((now - last) / 1000, 0.05) * CONFIG.speed;
      last = now;
      draw();
      raf = requestAnimationFrame(frame);
    };

    const sync = () => {
      cancelAnimationFrame(raf);
      if (lost || document.hidden) return;
      if (motion.matches) return draw();
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onLost = (event) => {
      event.preventDefault();
      lost = true;
      sync();
    };
    const onRestored = () => {
      lost = false;
      layout();
      sync();
    };

    const observer = new ResizeObserver(layout);
    observer.observe(container);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    layout();
    sync();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      scene.traverse((object) => {
        object.geometry?.dispose();
        object.material?.dispose();
      });
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#010405]"
    />
  );
}
