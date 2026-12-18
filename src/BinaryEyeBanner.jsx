import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Semua pengaturan visual & animasi ada di sini.
 * Bisa juga di-override lewat prop `config`, contoh:
 * <BinaryEyeBanner config={{ eyeX: 0.72, color: "#ff3355" }} />
 */
export const BINARY_EYE_DEFAULTS = {
  // Warna
  color: "#ff2a1f", // warna dasar angka
  hotColor: "#ffb59e", // warna glow panas di sekitar pupil & kelopak
  // Posisi & ukuran mata (relatif terhadap banner)
  eyeX: 0.68, // 0 = kiri, 1 = kanan
  eyeY: 0.5, // 0 = atas, 1 = bawah
  eyeSize: 0.36, // setengah tinggi mata terbuka, relatif ke tinggi banner
  eyeAspect: 2.15, // lebar / tinggi (setengah lebar dibagi setengah tinggi)
  pupilSize: 0.34, // radius pupil relatif ke radius iris
  // Grid angka (px CSS)
  cellWidth: 6,
  cellHeight: 9,
  // Gradasi gelap di kiri (0..1 lebar banner, titik di mana gelap hilang)
  leftFade: 0.48,
  eyeGap: 0.36,
  // Kedipan
  blinkMinDelay: 2000, // ms
  blinkMaxDelay: 6000, // ms
  blinkDuration: 180, // ms
  doubleBlinkChance: 0.22, // 0..1
  // Gerak mata
  idleDelay: 3000, // ms kursor diam sebelum mata melirik acak
  followSpeed: 7, // kehalusan mengikuti kursor (lebih besar = lebih cepat)
  saccadeSpeed: 16, // kecepatan lirikan saat idle
  // Performa
  maxDpr: 1.5,
};

const VERTEX_SHADER = /* glsl */ `
  void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uMotion;
  uniform vec2 uResolution;
  uniform vec2 uCell;
  uniform sampler2D uAtlas;
  uniform vec2 uEyeCenter;
  uniform float uEyeCount;
  uniform float uEyeGap;
  uniform float uEyeSize;
  uniform float uEyeAspect;
  uniform float uBlink;
  uniform vec2 uLook;
  uniform float uPupil;
  uniform vec3 uColor;
  uniform vec3 uHotColor;
  uniform float uLeftFade;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
      mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  float band(float d, float w, float aa) {
    return 1.0 - smoothstep(w - aa, w + aa, abs(d));
  }

  void main() {
    vec2 frag = gl_FragCoord.xy;
    vec2 uv = frag / uResolution;
    float eyePx = uEyeSize * uResolution.y;
    vec2 eyeCenter = uEyeCenter;
    if (uEyeCount > 1.5) {
      float side = frag.x < uEyeCenter.x * uResolution.x ? -1.0 : 1.0;
      eyeCenter.x += side * uEyeGap * 0.5;
    }
    vec2 p = (frag - eyeCenter * uResolution) / eyePx;
    float aa = 1.25 / eyePx;
    float W = uEyeAspect;

    // ---------- Grid angka 0/1 dari texture atlas ----------
    vec2 g = frag / uCell;
    vec2 cell = floor(g);
    vec2 local = fract(g);
    float cellRnd = hash12(cell);
    float live = step(0.45, hash12(cell + 71.3));
    float rate = mix(0.25, 2.2, hash12(cell + 13.7));
    float tick = floor(uTime * rate * uMotion * live + cellRnd * 10.0);
    float glyph = step(0.5, hash12(cell + tick * vec2(17.13, 31.71)));

    vec2 guv = clamp((local - 0.5) / 0.92 + 0.5, 0.0, 1.0);
    vec2 auv = vec2((glyph + guv.x) * 0.5, guv.y);
    vec2 gs = vec2(0.5, 1.0) / 0.92;
    float m = textureGrad(uAtlas, auv, dFdx(g) * gs, dFdy(g) * gs).r;

    // ---------- Background ----------
    float colRnd = hash12(vec2(cell.x, 3.7));
    float bg = 0.17 + 0.14 * noise(cell * vec2(0.09, 0.05) + vec2(0.0, uTime * 0.04 * uMotion));
    float rain = pow(fract(cell.y * 0.025 + uTime * (0.03 + colRnd * 0.09) * uMotion + colRnd * 7.0), 10.0);
    bg += rain * 0.3 * step(0.55, colRnd);
    bg *= 0.6 + 0.6 * cellRnd;
    float flick = 0.85 + 0.15 * hash12(cell + floor(uTime * 10.0 * uMotion));

    // ---------- Bentuk mata & kelopak ----------
    float tx = clamp(1.0 - (p.x * p.x) / (W * W), 0.0, 1.0);
    float inX = 1.0 - smoothstep(W - aa * 2.0, W, abs(p.x));
    float upOpen = pow(tx, 0.8);
    float loOpen = -0.8 * pow(tx, 0.9);
    float closeY = -0.22 * tx;
    float upper = mix(upOpen, closeY, uBlink);
    float lower = mix(loOpen, closeY, uBlink);
    float inside = smoothstep(-aa, aa, upper - p.y) * smoothstep(-aa, aa, p.y - lower) * inX;

    float upLine = band(p.y - upper, 0.055, aa) * inX;
    float loLine = band(p.y - lower, 0.045, aa) * inX;
    float lidSkin = (step(upper, p.y) * step(p.y, upOpen) + step(loOpen, p.y) * step(p.y, lower)) * inX;

    float creaseY = mix(upOpen, closeY, uBlink * 0.35) + 0.3 * pow(tx, 0.7);
    float crease = band(p.y - creaseY, 0.035, aa) * inX * smoothstep(0.0, 0.35, tx);

    float W2 = W * 1.22;
    float tx2 = clamp(1.0 - (p.x * p.x) / (W2 * W2), 0.0, 1.0);
    float outer = (band(p.y - 1.42 * pow(tx2, 0.85), 0.03, aa) + band(p.y + 1.12 * pow(tx2, 0.9), 0.03, aa))
      * step(0.001, tx2);

    // ---------- Iris & pupil ----------
    float R = 0.84;
    vec2 maxOff = vec2(max(W - R - 0.15, 0.0), 0.26);
    vec2 q = p - uLook * maxOff;
    float dist = length(q);
    float r = dist / R;
    vec2 dir = q / max(dist, 1e-4);
    float pr = uPupil;
    float aaR = aa / R;

    float fib = fbm(dir * 9.0 + vec2(r * 0.9, -r * 0.6));
    float fib2 = noise(dir * 26.0 + r * 0.5);
    float fibers = 0.45 + 0.75 * fib * (0.6 + 0.6 * fib2);
    float radial = mix(1.35, 0.7, smoothstep(pr, 1.0, r));
    float limbal = 1.0 - 0.45 * smoothstep(0.78, 0.98, r);
    float pupilEdge = exp(-max(r - pr, 0.0) * 9.0);
    float rim = band(r - 1.0, 0.035, aaR) * 0.9;
    float irisMask = 1.0 - smoothstep(1.0 - aaR, 1.0 + aaR, r);
    float pupilMask = 1.0 - smoothstep(pr - aaR * 1.5, pr + aaR * 1.5, r);

    float irisVal = fibers * radial * limbal + pupilEdge * 0.9;
    irisVal = mix(irisVal, 0.05, pupilMask);

    float sclera = 0.26 + 0.22 * pow(tx, 1.5);
    sclera += 0.12 * smoothstep(0.6, 0.9, noise(p * vec2(3.0, 6.0)));
    float eyeVal = mix(sclera, irisVal + rim, irisMask);
    float skinVal = 0.3 + 0.15 * noise(p * 4.0);

    // ---------- Komposisi intensitas angka ----------
    float I = bg * flick;
    I = mix(I, eyeVal, inside);
    I = max(I, lidSkin * skinVal);
    I += upLine * 1.05 + loLine * 0.75 + crease * 0.45 + outer * 0.32;
    I *= 0.8 + 0.3 * cellRnd;

    float heat = inside * irisMask * (1.0 - pupilMask) * (pupilEdge * 0.9 + fib * 0.25) + upLine * 0.25;

    // ---------- Glow (tanpa mask angka) ----------
    float glow = inside * irisMask * (1.0 - pupilMask) * 0.22 * fibers;
    glow += exp(-dist * 1.4) * 0.16 * (1.0 - uBlink * 0.85);
    glow += (upLine + loLine) * 0.12;
    glow += exp(-abs(p.y - upper) * 9.0) * inX * 0.06;

    vec3 col = uColor * I * m + uHotColor * heat * m * 0.9 + uColor * glow;
    col = 1.0 - exp(-col * 1.6);

    // Gradasi gelap di kiri + vignette atas/bawah
    float fade = smoothstep(0.02, uLeftFade, uv.x);
    col *= mix(0.1, 1.0, fade);
    col *= 0.7 + 0.3 * smoothstep(0.0, 0.18, uv.y) * smoothstep(1.0, 0.82, uv.y);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function blinkCurve(t) {
  if (t < 0.4) {
    const x = t / 0.4;
    return x * x;
  }
  if (t < 0.5) return 1;
  const x = (t - 0.5) / 0.5;
  return 1 - (1 - Math.pow(1 - x, 3));
}

function toLinearColor(value) {
  // Tanpa konversi sRGB -> linear supaya warna hex tampil apa adanya di ShaderMaterial.
  return new THREE.Color().setStyle(value, THREE.LinearSRGBColorSpace);
}

function getEyeLayout(config, width, height) {
  const eyeCount = width >= 640 ? 2 : 1;
  const outerHalfWidth = config.eyeAspect * 1.22 * height;
  const halfGap = eyeCount === 2 ? config.eyeGap / 2 : 0;
  const edgeSpace = Math.min(
    config.eyeX - halfGap,
    1 - config.eyeX - halfGap,
  ) * width;
  const maxEyeSizeByEdge = edgeSpace / outerHalfWidth;
  const maxEyeSizeByGap =
    eyeCount === 2
      ? (config.eyeGap * width) / (2 * outerHalfWidth)
      : Number.POSITIVE_INFINITY;

  return {
    eyeCount,
    eyeSize: Math.max(
      0,
      Math.min(config.eyeSize, maxEyeSizeByEdge, maxEyeSizeByGap),
    ),
  };
}

function createDigitAtlas() {
  const slotWidth = 128;
  const slotHeight = 192;
  const canvas = document.createElement("canvas");
  canvas.width = slotWidth * 2;
  canvas.height = slotHeight;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `700 ${Math.round(slotHeight * 0.9)}px "JetBrains Mono", "Fira Code", Consolas, "Courier New", monospace`;
  ["0", "1"].forEach((char, index) => {
    ctx.fillText(char, slotWidth * index + slotWidth / 2, slotHeight * 0.54);
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function StaticFallback({ config }) {
  const digits = useMemo(
    () =>
      Array.from({ length: 24 }, () =>
        Array.from({ length: 320 }, () => (Math.random() > 0.5 ? "1" : "0")).join(""),
      ).join("\n"),
    [],
  );
  const y = `${config.eyeY * 100}%`;
  const eyeCenters =
    config.eyeCount > 1
      ? [config.eyeX - config.eyeGap / 2, config.eyeX + config.eyeGap / 2]
      : [config.eyeX];
  const eyeGradients = eyeCenters.flatMap((centerX) => {
    const x = `${centerX * 100}%`;
    return [
      `radial-gradient(circle 15px at ${x} ${y}, #000 0 14px, transparent 15px)`,
      `radial-gradient(circle 44px at ${x} ${y}, ${config.hotColor}55 0 16px, ${config.color}aa 22px, ${config.color}55 40px, transparent 44px)`,
      `radial-gradient(ellipse 130px 55px at ${x} ${y}, ${config.color}33 0 70%, transparent 100%)`,
    ];
  });

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-black">
      <pre
        className="absolute inset-0 m-0 select-none overflow-hidden font-mono text-[9px] leading-[9px]"
        style={{ color: config.color, opacity: 0.3 }}
      >
        {digits}
      </pre>
      <div
        className="absolute inset-0"
        style={{
          background: eyeGradients.join(","),
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(90deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.6) ${config.leftFade * 60}%, transparent ${config.leftFade * 100}%)`,
        }}
      />
    </div>
  );
}

export default function BinaryEyeBanner({ paused = false, config, className = "" }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const apiRef = useRef(null);
  const pausedRef = useRef(paused);
  const [webglFailed, setWebglFailed] = useState(false);

  const mergedConfig = useMemo(
    () => ({ ...BINARY_EYE_DEFAULTS, ...(config ?? {}) }),
    [config],
  );
  const configRef = useRef(mergedConfig);
  const [eyeLayout, setEyeLayout] = useState(() => ({
    eyeCount: 1,
    eyeSize: mergedConfig.eyeSize,
  }));

  useEffect(() => {
    if (webglFailed) return undefined;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: false,
        depth: false,
        stencil: false,
        powerPreference: "low-power",
      });
    } catch (error) {
      setWebglFailed(true);
      return undefined;
    }
    renderer.setClearColor(0x000000, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geometry = new THREE.PlaneGeometry(2, 2);
    const atlas = createDigitAtlas();
    const cfg = configRef.current;

    const uniforms = {
      uTime: { value: 0 },
      uMotion: { value: 1 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uCell: { value: new THREE.Vector2(cfg.cellWidth, cfg.cellHeight) },
      uAtlas: { value: atlas },
      uEyeCenter: { value: new THREE.Vector2(cfg.eyeX, 1 - cfg.eyeY) },
      uEyeCount: { value: 1 },
      uEyeGap: { value: cfg.eyeGap },
      uEyeSize: { value: cfg.eyeSize },
      uEyeAspect: { value: cfg.eyeAspect },
      uBlink: { value: 0 },
      uLook: { value: new THREE.Vector2(0, 0) },
      uPupil: { value: cfg.pupilSize },
      uColor: { value: toLinearColor(cfg.color) },
      uHotColor: { value: toLinearColor(cfg.hotColor) },
      uLeftFade: { value: cfg.leftFade },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      depthTest: false,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    scene.add(mesh);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const state = {
      clock: 0,
      lastFrame: 0,
      rafId: 0,
      running: false,
      pixelRatio: 1,
      hasSize: false,
      width: 0,
      height: 0,
      reduced: motionQuery.matches,
      visible: !document.hidden,
      inView: true,
      pointer: { x: 0, y: 0, has: false },
      lastPointerMove: 0,
      idleNextAt: 0,
      look: new THREE.Vector2(0, 0),
      lookTarget: new THREE.Vector2(0, 0),
      blinkStart: -1,
      blinkNextAt: randomBetween(cfg.blinkMinDelay, cfg.blinkMaxDelay),
      blinkIsSecond: false,
    };

    const applyCell = () => {
      const c = configRef.current;
      uniforms.uCell.value.set(c.cellWidth * state.pixelRatio, c.cellHeight * state.pixelRatio);
    };

    const applyEyeLayout = (width, height) => {
      const c = configRef.current;
      const layout = getEyeLayout(c, width, height);
      uniforms.uEyeCount.value = layout.eyeCount;
      uniforms.uEyeGap.value = c.eyeGap;
      uniforms.uEyeSize.value = layout.eyeSize;
      setEyeLayout((current) =>
        current.eyeCount === layout.eyeCount &&
        current.eyeSize === layout.eyeSize
          ? current
          : layout,
      );
    };

    const renderOnce = () => {
      if (!state.hasSize) return;
      renderer.render(scene, camera);
    };

    const renderStatic = () => {
      uniforms.uTime.value = 0;
      uniforms.uMotion.value = 0;
      uniforms.uBlink.value = 0;
      uniforms.uLook.value.set(0, 0);
      uniforms.uPupil.value = configRef.current.pupilSize;
      renderOnce();
    };

    const updateBlink = () => {
      const c = configRef.current;
      if (state.blinkStart < 0 && state.clock >= state.blinkNextAt) {
        state.blinkStart = state.clock;
      }
      let value = 0;
      if (state.blinkStart >= 0) {
        const t = (state.clock - state.blinkStart) / Math.max(c.blinkDuration, 16);
        if (t >= 1) {
          state.blinkStart = -1;
          if (!state.blinkIsSecond && Math.random() < c.doubleBlinkChance) {
            state.blinkIsSecond = true;
            state.blinkNextAt = state.clock + randomBetween(70, 130);
          } else {
            state.blinkIsSecond = false;
            state.blinkNextAt = state.clock + randomBetween(c.blinkMinDelay, c.blinkMaxDelay);
          }
        } else {
          value = blinkCurve(t);
        }
      }
      uniforms.uBlink.value = value;
    };

    const updateLook = (dt) => {
      const c = configRef.current;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const eyeRadiusPx = c.eyeSize * rect.height;
      const cx = rect.left + c.eyeX * rect.width;
      const cy = rect.top + c.eyeY * rect.height;
      const idle = !state.pointer.has || state.clock - state.lastPointerMove > c.idleDelay;

      if (!idle) {
        const dx = state.pointer.x - cx;
        const dy = cy - state.pointer.y;
        const len = Math.hypot(dx, dy);
        const magnitude = 1 - Math.exp(-len / (eyeRadiusPx * 3));
        if (len > 0) {
          state.lookTarget.set((dx / len) * magnitude, (dy / len) * magnitude);
        } else {
          state.lookTarget.set(0, 0);
        }
        state.idleNextAt = 0;
      } else if (state.clock >= state.idleNextAt) {
        if (Math.random() < 0.2) {
          state.lookTarget.set(0, 0);
        } else {
          const angle = Math.random() * Math.PI * 2;
          const magnitude = randomBetween(0.35, 1);
          state.lookTarget.set(Math.cos(angle) * magnitude, Math.sin(angle) * magnitude * 0.8);
        }
        state.idleNextAt = state.clock + randomBetween(700, 2500);
      }

      const speed = idle ? c.saccadeSpeed : c.followSpeed;
      const k = 1 - Math.exp(-dt * speed);
      state.look.x += (state.lookTarget.x - state.look.x) * k;
      state.look.y += (state.lookTarget.y - state.look.y) * k;
      if (state.look.lengthSq() > 1) state.look.normalize();
      uniforms.uLook.value.copy(state.look);
    };

    const frame = (now) => {
      if (!state.running) return;
      const dt = Math.min(Math.max((now - state.lastFrame) / 1000, 0), 0.05);
      state.lastFrame = now;
      state.clock += dt * 1000;

      const seconds = state.clock / 1000;
      uniforms.uTime.value = seconds;
      uniforms.uMotion.value = 1;
      uniforms.uPupil.value =
        configRef.current.pupilSize *
        (1 + 0.08 * Math.sin(seconds * 0.8) + 0.05 * Math.sin(seconds * 2.1 + 1.3));

      updateBlink();
      updateLook(dt);
      renderOnce();
      state.rafId = requestAnimationFrame(frame);
    };

    const sync = () => {
      const shouldRun =
        !pausedRef.current && state.visible && state.inView && !state.reduced && state.hasSize;
      if (shouldRun && !state.running) {
        state.running = true;
        state.lastFrame = performance.now();
        state.rafId = requestAnimationFrame(frame);
      } else if (!shouldRun && state.running) {
        state.running = false;
        cancelAnimationFrame(state.rafId);
      }
      if (!shouldRun && state.reduced && !pausedRef.current && state.visible) {
        renderStatic();
      }
    };

    const applyConfig = () => {
      const c = configRef.current;
      uniforms.uColor.value.copy(toLinearColor(c.color));
      uniforms.uHotColor.value.copy(toLinearColor(c.hotColor));
      uniforms.uEyeCenter.value.set(c.eyeX, 1 - c.eyeY);
      uniforms.uEyeAspect.value = c.eyeAspect;
      uniforms.uLeftFade.value = c.leftFade;
      uniforms.uEyeGap.value = c.eyeGap;
      if (state.hasSize) {
        applyEyeLayout(state.width, state.height);
      } else {
        uniforms.uEyeCount.value = 1;
        uniforms.uEyeSize.value = c.eyeSize;
        setEyeLayout({ eyeCount: 1, eyeSize: c.eyeSize });
      }
      applyCell();
      if (!state.running) {
        if (state.reduced) renderStatic();
        else renderOnce();
      }
    };

    const resize = (width, height) => {
      if (width <= 0 || height <= 0) return;
      state.width = width;
      state.height = height;
      state.pixelRatio = Math.min(window.devicePixelRatio || 1, configRef.current.maxDpr);
      renderer.setPixelRatio(state.pixelRatio);
      renderer.setSize(width, height, false);
      renderer.getDrawingBufferSize(uniforms.uResolution.value);
      applyEyeLayout(width, height);
      applyCell();
      state.hasSize = true;
      if (!state.running) {
        if (state.reduced) renderStatic();
        else renderOnce();
      }
      sync();
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      resize(entry.contentRect.width, entry.contentRect.height);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (!entry) return;
      state.inView = entry.isIntersecting;
      sync();
    });
    intersectionObserver.observe(container);

    const handlePointerMove = (event) => {
      state.pointer.x = event.clientX;
      state.pointer.y = event.clientY;
      state.pointer.has = true;
      state.lastPointerMove = state.clock;
    };

    const handleVisibility = () => {
      state.visible = !document.hidden;
      sync();
    };

    const handleMotionChange = (event) => {
      state.reduced = event.matches;
      sync();
    };

    const handleContextLost = (event) => {
      event.preventDefault();
      state.running = false;
      cancelAnimationFrame(state.rafId);
      setWebglFailed(true);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    motionQuery.addEventListener("change", handleMotionChange);
    canvas.addEventListener("webglcontextlost", handleContextLost);

    apiRef.current = { sync, applyConfig };
    sync();

    return () => {
      apiRef.current = null;
      state.running = false;
      cancelAnimationFrame(state.rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibility);
      motionQuery.removeEventListener("change", handleMotionChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      scene.remove(mesh);
      geometry.dispose();
      material.dispose();
      atlas.dispose();
      renderer.renderLists.dispose();
      renderer.dispose();
    };
  }, [webglFailed]);

  useEffect(() => {
    pausedRef.current = paused;
    apiRef.current?.sync();
  }, [paused]);

  useEffect(() => {
    configRef.current = mergedConfig;
    apiRef.current?.applyConfig();
  }, [mergedConfig]);

  useEffect(() => {
    if (!webglFailed) return undefined;
    const container = containerRef.current;
    if (!container) return undefined;

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || entry.contentRect.width <= 0 || entry.contentRect.height <= 0) {
        return;
      }
      const layout = getEyeLayout(
        mergedConfig,
        entry.contentRect.width,
        entry.contentRect.height,
      );
      setEyeLayout((current) =>
        current.eyeCount === layout.eyeCount &&
        current.eyeSize === layout.eyeSize
          ? current
          : layout,
      );
    });
    resizeObserver.observe(container);

    return () => resizeObserver.disconnect();
  }, [mergedConfig, webglFailed]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden bg-black ${className}`}
    >
      {webglFailed ? (
        <StaticFallback config={{ ...mergedConfig, ...eyeLayout }} />
      ) : (
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 block h-full w-full" />
      )}
    </div>
  );
}
