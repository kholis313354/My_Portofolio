import { useEffect, useRef } from "react";
import * as THREE from "three";

const ROWS = 14;
const MAX_COLUMNS = 190;
const MAX_STACK = 11;
const CUBE_SIZE = 0.86;
const VIEW_HEIGHT = 15; // tinggi area pandang (satuan kubus)
const VIEW_BOTTOM = -2.6; // naikkan angka ini = gelombang makin turun
const MIN_VIEW_WIDTH = 60;
const WAVE_SPEED = 1 / 20; // satu putaran per 20 detik
const CUBE_COLOR = "#6aaa2a";
const BACKGROUND = "#132003";

const YAW = THREE.MathUtils.degToRad(6); // agar sisi samping terlihat
const PITCH = THREE.MathUtils.degToRad(18); // sudut pandang dari atas
const TILT_FIX = Math.sin(YAW) * Math.tan(PITCH); // meluruskan garis dasar

// [posisi 0..1, tinggi, lebar]
const PEAKS = [
  [0.45, 6.5, 0.1],
  [0.82, 3.5, 0.09],
  [0.12, 1.8, 0.08],
];

function heightAt(position) {
  const u = ((position % 1) + 1) % 1;
  return PEAKS.reduce((total, [center, height, spread]) => {
    const distance = Math.abs(u - center);
    const circular = Math.min(distance, 1 - distance);
    return total + height * Math.exp(-((circular / spread) ** 2));
  }, 0);
}

export default function HtbWave() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.toneMapping = THREE.NoToneMapping;
    Object.assign(renderer.domElement.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      display: "block",
    });
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(BACKGROUND);

    // Orthographic: ukuran kubus dan celahnya seragam di seluruh lebar
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 500);
    camera.position
      .set(
        Math.sin(YAW) * Math.cos(PITCH),
        Math.sin(PITCH),
        Math.cos(YAW) * Math.cos(PITCH),
      )
      .multiplyScalar(200);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 1.4));
    const light = new THREE.DirectionalLight(0xffffff, 2.4);
    light.position.set(5, 10, 3);
    scene.add(light);

    const geometry = new THREE.BoxGeometry(CUBE_SIZE, CUBE_SIZE, CUBE_SIZE);
    const material = new THREE.MeshStandardMaterial({
      roughness: 0.45,
      metalness: 0,
    });
    const mesh = new THREE.InstancedMesh(
      geometry,
      material,
      MAX_COLUMNS * ROWS * MAX_STACK,
    );
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.frustumCulled = false;
    scene.add(mesh);

    // Satu warna dasar, makin gelap ke belakang
    const rowColors = Array.from({ length: ROWS }, (_, row) =>
      new THREE.Color(CUBE_COLOR).multiplyScalar(
        0.5 + (row / (ROWS - 1)) * 0.5,
      ),
    );

    const dummy = new THREE.Object3D();
    let viewWidth = MIN_VIEW_WIDTH;
    let columns = MIN_VIEW_WIDTH + 10;

    const render = (time) => {
      let count = 0;

      for (let row = 0; row < ROWS; row += 1) {
        const z = row - (ROWS - 1) / 2;
        const rowShift = (row / (ROWS - 1) - 0.5) * 0.05;

        for (let column = 0; column < columns; column += 1) {
          const x = column - (columns - 1) / 2;
          const top = heightAt(
            x / viewWidth + 0.5 - time * WAVE_SPEED + rowShift,
          );

          for (let y = top; y > -2; y -= 1) {
            dummy.position.set(x, y + x * TILT_FIX, z);
            dummy.updateMatrix();
            mesh.setMatrixAt(count, dummy.matrix);
            mesh.setColorAt(count, rowColors[row]);
            count += 1;
          }
        }
      }

      mesh.count = count;
      mesh.instanceMatrix.needsUpdate = true;
      mesh.instanceColor.needsUpdate = true;
      renderer.render(scene, camera);
    };

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastFrame = 0;
    let currentTime = 0;

    const animate = (timestamp) => {
      if (timestamp - lastFrame >= 1000 / 30) {
        currentTime = timestamp / 1000;
        render(currentTime);
        lastFrame = timestamp;
      }
      frame = requestAnimationFrame(animate);
    };

    const updateMotion = () => {
      cancelAnimationFrame(frame);
      if (motion.matches) {
        currentTime = 0;
        render(0);
      } else {
        frame = requestAnimationFrame(animate);
      }
    };

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      if (!width || !height) return;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);

      const aspect = width / height;
      viewWidth = Math.max(MIN_VIEW_WIDTH, VIEW_HEIGHT * aspect);
      columns = Math.min(MAX_COLUMNS, Math.ceil(viewWidth) + 10);

      camera.left = -viewWidth / 2;
      camera.right = viewWidth / 2;
      camera.bottom = VIEW_BOTTOM;
      camera.top = VIEW_BOTTOM + viewWidth / aspect;
      camera.updateProjectionMatrix();
      render(currentTime);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    motion.addEventListener("change", updateMotion);
    resize();
    updateMotion();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", updateMotion);
      mesh.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
