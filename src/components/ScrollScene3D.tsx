import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type SceneTheme = 'cyber' | 'plasma' | 'emerald' | 'gold';

interface ScrollScene3DProps {
  theme: SceneTheme;
  warpBoost: boolean;
}

const THEME_PALETTES: Record<
  SceneTheme,
  { primary: number; secondary: number; tertiary: number; core: number }
> = {
  cyber: {
    primary: 0x00f0ff,
    secondary: 0x8b5cf6,
    tertiary: 0x10b981,
    core: 0x0ea5e9,
  },
  plasma: {
    primary: 0xf43f5e,
    secondary: 0xa855f7,
    tertiary: 0x38bdf8,
    core: 0xec4899,
  },
  emerald: {
    primary: 0x10b981,
    secondary: 0x06b6d4,
    tertiary: 0xa3e635,
    core: 0x059669,
  },
  gold: {
    primary: 0xf59e0b,
    secondary: 0xf97316,
    tertiary: 0x38bdf8,
    core: 0xd97706,
  },
};

/**
 * Scroll-choreographed 3D WebGL world:
 * - Flowing 3D perspective horizon grid floor moving under camera on scroll
 * - Morphing TorusKnot + Geodesic Shell + Dual Orbital Rings + 8 Shards
 * - Floating 3D Wireframe Cubes + Cyber Tunnel Arches + Ascending Helix
 * - 1,700 warp-speed stars synced to scroll velocity & click pulse
 */
export function ScrollScene3D({ theme, warpBoost }: ScrollScene3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef<SceneTheme>(theme);
  const warpBoostRef = useRef<boolean>(warpBoost);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    warpBoostRef.current = warpBoost;
  }, [warpBoost]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x04060c, 0.026);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(54, width / height, 0.1, 145);
    camera.position.set(0, 0.4, 10);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xb8d4ff, 0.7);
    scene.add(ambient);

    const lightA = new THREE.PointLight(0x00f0ff, 36, 44);
    lightA.position.set(5, 4, 6);
    scene.add(lightA);

    const lightB = new THREE.PointLight(0x8b5cf6, 32, 44);
    lightB.position.set(-6, -4, 4);
    scene.add(lightB);

    // 3D Scrolling Horizon Grid Floor (creates unmistakable forward 3D flight feel!)
    const gridFloor = new THREE.GridHelper(90, 45, 0x00f0ff, 0x1e293b);
    gridFloor.position.set(0, -4.4, -18);
    const gridMats = Array.isArray(gridFloor.material)
      ? gridFloor.material
      : [gridFloor.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.24;
    });
    scene.add(gridFloor);

    // Core Assembly
    const coreAssembly = new THREE.Group();
    scene.add(coreAssembly);

    const knotGeo = new THREE.TorusKnotGeometry(1.1, 0.3, 140, 22);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      emissive: 0x1e1b4b,
      emissiveIntensity: 0.75,
      metalness: 0.85,
      roughness: 0.16,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    coreAssembly.add(knotMesh);

    const shellGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    coreAssembly.add(shellMesh);

    const nodeMat = new THREE.PointsMaterial({
      color: 0xa78bfa,
      size: 0.1,
      transparent: true,
      opacity: 0.95,
    });
    const nodePoints = new THREE.Points(shellGeo, nodeMat);
    coreAssembly.add(nodePoints);

    const ringGeo1 = new THREE.TorusGeometry(2.85, 0.022, 16, 128);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.48,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI * 0.38, Math.PI * 0.12, 0);
    coreAssembly.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.45, 0.016, 16, 128);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.36,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.42, 0);
    coreAssembly.add(ring2);

    const shardGeo = new THREE.OctahedronGeometry(0.19, 0);
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.9,
      metalness: 0.72,
      roughness: 0.18,
    });
    const shards: THREE.Mesh[] = [];
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(shardGeo, shardMat);
      coreAssembly.add(m);
      shards.push(m);
    }

    // Floating 3D Corridor Cubes + Cyber Tunnel Arches
    const tunnelGroup = new THREE.Group();
    scene.add(tunnelGroup);

    const archGeo = new THREE.TorusGeometry(5.3, 0.028, 8, 6);
    const archMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.2,
    });
    const arches: THREE.Mesh[] = [];
    for (let i = 0; i < 11; i++) {
      const arch = new THREE.Mesh(archGeo, archMat);
      arch.position.z = -5 - i * 4.3;
      arch.rotation.z = i * 0.25;
      tunnelGroup.add(arch);
      arches.push(arch);
    }

    const cubeGeo = new THREE.BoxGeometry(1.1, 1.1, 1.1);
    const cubeMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const floatCubes: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const cube = new THREE.Mesh(cubeGeo, cubeMat);
      const side = i % 2 === 0 ? 1 : -1;
      cube.position.set(side * (3.6 + (i % 3) * 0.9), (i % 2 === 0 ? 1.5 : -1.2), -7 - i * 5.8);
      scene.add(cube);
      floatCubes.push(cube);
    }

    // Ascending Helix Constellation
    const helixGroup = new THREE.Group();
    helixGroup.position.set(0, -1, -26);
    scene.add(helixGroup);

    const helixSphereGeo = new THREE.SphereGeometry(0.12, 12, 12);
    for (let i = 0; i < 24; i++) {
      const node = new THREE.Mesh(
        helixSphereGeo,
        i % 2 === 0 ? shardMat : knotMat
      );
      const angle = i * 0.55;
      const side = i % 2 === 0 ? 1 : -1;
      node.position.set(
        Math.cos(angle) * 2.5 * side,
        (i - 12) * 0.35,
        Math.sin(angle) * 2.5 * side
      );
      helixGroup.add(node);
    }

    // Warp Starfield
    const particleCount = 1700;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const baseColors = [
      new THREE.Color(0x00f0ff),
      new THREE.Color(0x8b5cf6),
      new THREE.Color(0x10b981),
      new THREE.Color(0xe2e8f0),
    ];

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      pPositions[i3] = (Math.random() - 0.5) * 36;
      pPositions[i3 + 1] = (Math.random() - 0.5) * 25;
      pPositions[i3 + 2] = Math.random() * -52 + 8;

      const c = baseColors[i % baseColors.length];
      pColors[i3] = c.r;
      pColors[i3 + 1] = c.g;
      pColors[i3 + 2] = c.b;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.072,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let targetScroll = 0;
    let smoothScroll = 0;
    let lastScrollY = window.scrollY || 0;
    let scrollVelocity = 0;
    let clickPulse = 0;

    const updateScrollTarget = () => {
      const y = window.scrollY || 0;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      targetScroll = Math.min(Math.max(y / maxScroll, 0), 1);
      scrollVelocity = Math.min(Math.abs(y - lastScrollY) * 0.018, 1.8);
      lastScrollY = y;
    };
    updateScrollTarget();

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onClick = () => {
      clickPulse = 1.1;
    };

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    const targetPrimary = new THREE.Color();
    const targetSecondary = new THREE.Color();
    const targetCore = new THREE.Color();

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();

      smoothScroll += (targetScroll - smoothScroll) * 0.075;
      scrollVelocity *= 0.9;
      clickPulse *= 0.91;
      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      const pal = THEME_PALETTES[themeRef.current];
      targetPrimary.setHex(pal.primary);
      targetSecondary.setHex(pal.secondary);
      targetCore.setHex(pal.core);

      shellMat.color.lerp(targetPrimary, 0.06);
      ringMat1.color.lerp(targetPrimary, 0.06);
      archMat.color.lerp(targetPrimary, 0.06);
      lightA.color.lerp(targetPrimary, 0.06);
      ringMat2.color.lerp(targetSecondary, 0.06);
      nodeMat.color.lerp(targetSecondary, 0.06);
      cubeMat.color.lerp(targetSecondary, 0.06);
      lightB.color.lerp(targetSecondary, 0.06);
      knotMat.color.lerp(targetCore, 0.06);
      shardMat.emissive.lerp(targetPrimary, 0.06);

      const isWide = (container.clientWidth || window.innerWidth) >= 1024;

      const camTargetZ = 10 - smoothScroll * 36;
      const camTargetX =
        Math.sin(smoothScroll * Math.PI * 2.2) * (isWide ? 1.85 : 0.75) +
        pointer.x * 1.05;
      const camTargetY =
        0.4 + Math.cos(smoothScroll * Math.PI * 1.5) * 0.8 + pointer.y * 0.65;

      camera.position.x += (camTargetX - camera.position.x) * 0.065;
      camera.position.y += (camTargetY - camera.position.y) * 0.065;
      camera.position.z += (camTargetZ - camera.position.z) * 0.08;

      const boostFactor = warpBoostRef.current ? 5 : 0;
      const desiredFov = 54 + scrollVelocity * 11 + boostFactor + clickPulse * 3.5;
      camera.fov += (desiredFov - camera.fov) * 0.08;
      camera.updateProjectionMatrix();

      camera.lookAt(
        pointer.x * 0.45,
        pointer.y * 0.3,
        camera.position.z - 10
      );

      // Keep 3D Grid Floor tracking cleanly under camera while wrapping seamlessly per grid cell (2.0 unit repeat)
      gridFloor.position.z = Math.floor((camera.position.z - 16) / 2) * 2;
      gridFloor.rotation.z = pointer.x * 0.03;

      const heroOffsetX = isWide ? 2.6 : 0;
      const scrollCoreX =
        heroOffsetX * (1 - Math.min(smoothScroll * 3.4, 1)) -
        Math.sin(smoothScroll * Math.PI * 2.2) * (isWide ? 2.9 : 1.0);
      const scrollCoreY =
        Math.sin(t * 0.95) * 0.18 + Math.sin(smoothScroll * Math.PI * 3) * 0.7;
      const scrollCoreZ = -smoothScroll * 22;

      coreAssembly.position.set(scrollCoreX, scrollCoreY, scrollCoreZ);

      const expandScale =
        (isWide ? 1.04 : 0.74) +
        Math.sin(smoothScroll * Math.PI) * 0.42 +
        clickPulse * 0.2;
      coreAssembly.scale.setScalar(expandScale);

      const scrollAngle = smoothScroll * Math.PI * 6.5;
      knotMesh.rotation.x = t * 0.35 + scrollAngle * 0.45 + pointer.y * 0.4;
      knotMesh.rotation.y = t * 0.48 + scrollAngle * 0.65 + pointer.x * 0.5;

      const shellExpand =
        1 + Math.sin(smoothScroll * Math.PI * 2) * 0.24 + clickPulse * 0.22;
      shellMesh.scale.setScalar(shellExpand);
      shellMesh.rotation.y = -t * 0.22 - scrollAngle * 0.32;
      shellMesh.rotation.z = t * 0.15 + scrollAngle * 0.22;
      nodePoints.scale.copy(shellMesh.scale);
      nodePoints.rotation.copy(shellMesh.rotation);

      ring1.rotation.z = t * 0.6 + scrollAngle;
      ring2.rotation.z = -t * 0.42 - scrollAngle * 0.75;

      const orbitRadius = 2.65 + Math.sin(smoothScroll * Math.PI) * 1.55 + clickPulse * 0.6;
      shards.forEach((shard, idx) => {
        const a = t * 0.82 + idx * ((Math.PI * 2) / shards.length) + scrollAngle * 0.3;
        shard.position.set(
          Math.cos(a) * orbitRadius,
          Math.sin(a * 1.5) * 1.4,
          Math.sin(a) * orbitRadius
        );
        shard.rotation.x = t + idx;
        shard.rotation.y = t * 1.2 + idx;
      });

      floatCubes.forEach((cube, idx) => {
        cube.rotation.x = t * 0.4 + idx + smoothScroll * 4;
        cube.rotation.y = t * 0.55 + idx - smoothScroll * 3;
      });

      arches.forEach((arch, idx) => {
        arch.rotation.z = idx * 0.25 + t * 0.08 + smoothScroll * 2.6;
        const dist = Math.abs(arch.position.z - (camera.position.z - 8));
        arch.scale.setScalar(1 + Math.max(0, 1 - dist / 15) * 0.2);
      });

      helixGroup.rotation.y = t * 0.38 + smoothScroll * Math.PI * 4.5;
      helixGroup.position.x = isWide ? 2.7 : 0;

      const flowSpeed = (warpBoostRef.current ? 16 : 2.6) + scrollVelocity * 32;
      const posAttr = starGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let z = posAttr.getZ(i) + flowSpeed * dt;
        if (z > camera.position.z + 6) {
          z = camera.position.z - 50;
        } else if (z < camera.position.z - 54) {
          z = camera.position.z + 4;
        }
        posAttr.setZ(i, z);
      }
      posAttr.needsUpdate = true;
      stars.rotation.z = pointer.x * 0.06 + smoothScroll * 0.55;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('click', onClick);

      gridFloor.geometry.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      shellGeo.dispose();
      shellMat.dispose();
      nodeMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      shardGeo.dispose();
      shardMat.dispose();
      archGeo.dispose();
      archMat.dispose();
      cubeGeo.dispose();
      cubeMat.dispose();
      helixSphereGeo.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-95"
    />
  );
}
