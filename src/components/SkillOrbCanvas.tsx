import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface SkillOrbCanvasProps {
  activeGroup: string;
}

const GROUP_COLORS: Record<string, number> = {
  All: 0x00f0ff,
  Web: 0x38bdf8,
  AI: 0x8b5cf6,
  Web3: 0xf59e0b,
  Design: 0x22d3ee,
  Ops: 0xf43f5e,
  Media: 0x10b981,
};

/**
 * Interactive 3D WebGL neural sphere that responds to drag rotation and skill filter group.
 */
export function SkillOrbCanvas({ activeGroup }: SkillOrbCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const targetColorRef = useRef<THREE.Color>(new THREE.Color(GROUP_COLORS.All));

  useEffect(() => {
    const hex = GROUP_COLORS[activeGroup] ?? GROUP_COLORS.All;
    targetColorRef.current.setHex(hex);
  }, [activeGroup]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50);
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const coreGeo = new THREE.DodecahedronGeometry(1.1, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.45,
      metalness: 0.85,
      roughness: 0.2,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    const latticeGeo = new THREE.IcosahedronGeometry(1.65, 2);
    const latticeMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const latticeMesh = new THREE.Mesh(latticeGeo, latticeMat);
    group.add(latticeMesh);

    const ringGeo = new THREE.TorusGeometry(2.05, 0.02, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.55,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    group.add(ringMesh);

    const light1 = new THREE.PointLight(0xffffff, 18, 20);
    light1.position.set(3, 3, 4);
    scene.add(light1);

    const light2 = new THREE.AmbientLight(0x94a3b8, 0.8);
    scene.add(light2);

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0.005;
    let velY = 0.008;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      velY = dx * 0.005;
      velX = dy * 0.005;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const ro = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);

      coreMat.emissive.lerp(targetColorRef.current, 0.06);
      latticeMat.color.lerp(targetColorRef.current, 0.06);

      if (!isDragging) {
        velX *= 0.96;
        velY = velY * 0.96 + 0.004 * 0.04;
      }

      group.rotation.y += velY;
      group.rotation.x += velX;
      ringMesh.rotation.z += 0.01;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      ro.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);

      coreGeo.dispose();
      coreMat.dispose();
      latticeGeo.dispose();
      latticeMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      title="Drag to rotate 3D Skill Core"
      className="h-64 w-full sm:h-72"
    />
  );
}
