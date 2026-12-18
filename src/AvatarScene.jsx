import React, { Component, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  OrbitControls,
  useAnimations,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";

class CanvasAssetErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(err) {
    console.warn("[3D_ASSET_ERROR]", err.message);
  }
  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

function AvatarModel({ isMobile }) {
  const { scene, animations } = useGLTF("/models/kholis.glb");
  const safeAnims = useMemo(
    () => (Array.isArray(animations) ? animations : []),
    [animations],
  );
  const { actions } = useAnimations(safeAnims, scene);

  useEffect(() => {
    if (safeAnims.length > 0 && actions) {
      const firstActionName = Object.keys(actions)[0];
      if (firstActionName) {
        const action = actions[firstActionName];
        action.reset().fadeIn(0.5).play();
        action.setLoop(THREE.LoopRepeat, Infinity);
      }
    }
  }, [actions, safeAnims]);

  return (
    <group position={[0, -0.5, 0]} rotation={[0, -Math.PI / 2, 0]} scale={2.6}>
      <pointLight
        position={[-2, 4, 3]}
        intensity={isMobile ? 1.5 : 4}
        color="#00f3ff"
        distance={10}
      />
      <pointLight
        position={[2, 2, 3]}
        intensity={isMobile ? 1 : 3}
        color="#7000ff"
        distance={10}
      />
      <pointLight
        position={[0, 8, 2]}
        intensity={isMobile ? 0.65 : 1.5}
        color="#ffffff"
        distance={15}
      />
      <primitive object={scene} />
    </group>
  );
}

function MatrixBg() {
  const count = 300;
  const ref0 = useRef();
  const ref1 = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const makeTex = (char) => {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#00f3ff";
    ctx.font = "bold 48px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(char, 32, 32);
    return new THREE.CanvasTexture(c);
  };

  const tex0 = useMemo(() => makeTex("0"), []);
  const tex1 = useMemo(() => makeTex("1"), []);

  const [posA, spdA, posB, spdB] = useMemo(() => {
    const half = Math.floor(count / 2);
    const pA = new Float32Array(half * 3);
    const sA = new Float32Array(half);
    const pB = new Float32Array(half * 3);
    const sB = new Float32Array(half);
    for (let i = 0; i < half; i++) {
      const distribute = () => {
        const angle = Math.random() * Math.PI * 2;
        const isFront = Math.sin(angle) >= -0.2;
        const radius = isFront ? 3 + Math.random() * 15 : 3 + Math.random() * 7;
        return {
          x: Math.cos(angle) * radius,
          y: (Math.random() - 0.5) * 22,
          z: Math.sin(angle) * radius - 1,
        };
      };
      const a = distribute();
      pA[i * 3] = a.x;
      pA[i * 3 + 1] = a.y;
      pA[i * 3 + 2] = a.z;
      sA[i] = Math.random() * 1.5 + 0.5;
      const b = distribute();
      pB[i * 3] = b.x;
      pB[i * 3 + 1] = b.y;
      pB[i * 3 + 2] = b.z;
      sB[i] = Math.random() * 1.5 + 0.5;
    }
    return [pA, sA, pB, sB];
  }, [count]);

  const animate = (pos, spd, ref, delta) => {
    if (!ref.current) return;
    const half = Math.floor(count / 2);
    for (let i = 0; i < half; i++) {
      pos[i * 3 + 1] -= delta * spd[i] * 3;
      if (pos[i * 3 + 1] < -11) {
        pos[i * 3 + 1] = 11;
        const angle = Math.random() * Math.PI * 2;
        const radius =
          Math.sin(angle) >= -0.2
            ? 3 + Math.random() * 15
            : 3 + Math.random() * 7;
        pos[i * 3] = Math.cos(angle) * radius;
        pos[i * 3 + 2] = Math.sin(angle) * radius - 1;
      }
      dummy.position.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  };

  useFrame((_, delta) => {
    animate(posA, spdA, ref0, delta);
    animate(posB, spdB, ref1, delta);
  });

  const half = Math.floor(count / 2);
  const mat0 = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: tex0,
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
      }),
    [tex0],
  );
  const mat1 = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: tex1,
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
      }),
    [tex1],
  );

  useEffect(() => {
    gsap.to([mat0, mat1], {
      opacity: () => 0.1 + Math.random() * 0.4,
      yoyo: true,
      repeat: -1,
      duration: () => 1 + Math.random() * 2,
      ease: "power1.inOut",
    });
    return () => gsap.killTweensOf([mat0, mat1]);
  }, [mat0, mat1]);

  return (
    <>
      <instancedMesh
        ref={ref0}
        args={[new THREE.PlaneGeometry(0.4, 0.4), mat0, half]}
      />
      <instancedMesh
        ref={ref1}
        args={[new THREE.PlaneGeometry(0.4, 0.4), mat1, half]}
      />
    </>
  );
}

function Cybermask({ isMobile }) {
  const { scene } = useGLTF("/models/scene.gltf");
  const ref = useRef();

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh && child.material) {
        const m = child.material.clone();
        m.metalness = 1;
        m.roughness = 0.2;
        m.envMapIntensity = isMobile ? 0.25 : 2;
        m.emissive = new THREE.Color(isMobile ? "#000000" : "#00f3ff");
        m.emissiveIntensity = isMobile ? 0 : 0.4;
        m.transparent = true;
        m.opacity = isMobile ? 0.08 : 0.4;
        child.material = m;
      }
    });
  }, [isMobile, scene]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.18;
    if (isMobile) return;
    const pulse = Math.abs(Math.sin(clock.elapsedTime * 1.2)) * 0.5 + 0.2;
    scene.traverse((c) => {
      if (c.isMesh && c.material) c.material.emissiveIntensity = pulse;
    });
  });

  return (
    <group ref={ref} position={[0, 0.5, -3]} scale={1.6}>
      <primitive object={scene} />
    </group>
  );
}

function ParallaxGroup({ children }) {
  const groupRef = useRef();
  useFrame((state) => {
    if (!groupRef.current) return;
    const targetX = state.pointer.x * 0.15;
    const targetY = state.pointer.y * -0.15;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetX,
      0.05,
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetY,
      0.05,
    );
  });
  return <group ref={groupRef}>{children}</group>;
}

export default function AvatarScene({ isMobile }) {
  return (
    <Canvas
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: isMobile ? 1 : 1.5,
      }}
      camera={{ position: [0, 1.5, 6], fov: 40 }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.08} />
      <CanvasAssetErrorBoundary>
        <React.Suspense fallback={null}>
          <Environment
            files="/textures/blue_lagoon_night_1k.hdr"
            environmentIntensity={isMobile ? 0.45 : 1}
          />
        </React.Suspense>
      </CanvasAssetErrorBoundary>
      <React.Suspense fallback={null}>
        <ParallaxGroup>
          <MatrixBg />
          <CanvasAssetErrorBoundary>
            <Cybermask isMobile={isMobile} />
          </CanvasAssetErrorBoundary>
          <CanvasAssetErrorBoundary>
            <AvatarModel isMobile={isMobile} />
          </CanvasAssetErrorBoundary>
        </ParallaxGroup>
      </React.Suspense>
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
