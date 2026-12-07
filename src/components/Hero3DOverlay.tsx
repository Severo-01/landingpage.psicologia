import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const _moteDummy = new THREE.Object3D();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function Hero3DOverlay() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 640;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 40);
    camera.position.set(0, 0, 5.5);

    // Subtle warm-cool studio lighting for metallic & glass elements
    const hemiLight = new THREE.HemisphereLight(0xf9f0e2, 0x2a251f, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe8c2, 1.5);
    keyLight.position.set(2.5, 3.5, 4.0);
    scene.add(keyLight);

    // Sculptural 3D Orbital Rings & Floating Glass Prisms (positioned calmly on the right-center depth plane)
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(1.45, 0.05, 0);
    scene.add(sculptureGroup);

    const bronzeMat = new THREE.MeshPhysicalMaterial({
      color: 0xdcc08e,
      metalness: 0.9,
      roughness: 0.22,
      transparent: true,
      opacity: 0.42,
    });

    const silverMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4efe6,
      metalness: 0.7,
      roughness: 0.28,
      transparent: true,
      opacity: 0.26,
    });

    const prismMat = new THREE.MeshPhysicalMaterial({
      color: 0xf7efe2,
      metalness: 0.15,
      roughness: 0.12,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.3,
    });

    const ringGeo1 = new THREE.TorusGeometry(1.55, 0.008, 12, 120);
    const ring1 = new THREE.Mesh(ringGeo1, bronzeMat);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.14;

    const ringGeo2 = new THREE.TorusGeometry(1.95, 0.006, 12, 120);
    const ring2 = new THREE.Mesh(ringGeo2, silverMat);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.18;

    const ringGeo3 = new THREE.TorusGeometry(1.12, 0.005, 10, 96);
    const ring3 = new THREE.Mesh(ringGeo3, bronzeMat);
    ring3.rotation.y = Math.PI * 0.42;

    // Gentle floating octahedral prism elements along orbital paths
    const prismGeo = new THREE.OctahedronGeometry(0.11, 0);
    const prism1 = new THREE.Mesh(prismGeo, prismMat);
    prism1.position.set(-1.1, 0.72, 0.4);

    const prism2 = new THREE.Mesh(prismGeo, prismMat);
    prism2.scale.setScalar(0.75);
    prism2.position.set(1.25, -0.58, 0.25);

    sculptureGroup.add(ring1, ring2, ring3, prism1, prism2);

    // Sunlit Ambient Dust Motes Drifting Across the Window Light (InstancedMesh)
    const moteCount = 36;
    const moteGeo = new THREE.SphereGeometry(0.017, 8, 8);
    const moteMat = new THREE.MeshBasicMaterial({
      color: 0xf6e6c8,
      transparent: true,
      opacity: 0.48,
    });
    const motes = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
    motes.frustumCulled = false;

    const moteSeeds = Array.from({ length: moteCount }, (_, i) => ({
      x: -0.4 + Math.sin(i * 1.91) * 3.4,
      y: Math.cos(i * 2.37) * 1.8,
      z: -0.6 + (i % 5) * 0.45,
      speed: 0.22 + (i % 4) * 0.09,
      scale: 0.55 + (i % 4) * 0.22,
    }));
    scene.add(motes);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, entry.contentRect.width);
        const h = Math.max(1, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        // Keep sculpture centered gracefully on narrow mobile screens vs right-aligned on desktop
        sculptureGroup.position.x = w < 640 ? 0.55 : 1.45;
        sculptureGroup.scale.setScalar(w < 640 ? 0.78 : 1.0);
      }
    });
    resizeObserver.observe(container);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    let frameId = 0;
    let disposed = false;
    let simTime = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      if (!prefersReducedMotion) {
        simTime += delta;
      }

      // Gentle orbital rotation & prism levitation
      ring1.rotation.z = simTime * 0.08;
      ring1.rotation.y = Math.PI * 0.14 + Math.sin(simTime * 0.25) * 0.08;

      ring2.rotation.z = Math.PI * 0.18 - simTime * 0.06;
      ring2.rotation.x = -Math.PI * 0.28 + Math.cos(simTime * 0.22) * 0.06;

      ring3.rotation.x = simTime * 0.1;
      ring3.rotation.z = Math.sin(simTime * 0.3) * 0.12;

      prism1.rotation.y = simTime * 0.35;
      prism1.rotation.x = simTime * 0.22;
      prism1.position.y = 0.72 + Math.sin(simTime * 0.9) * 0.12;

      prism2.rotation.y = -simTime * 0.3;
      prism2.rotation.z = simTime * 0.2;
      prism2.position.y = -0.58 + Math.cos(simTime * 0.85) * 0.1;

      // Subtle pointer parallax on the entire 3D sculpture group
      const targetRotY = pointerRef.current.x * 0.14;
      const targetRotX = -pointerRef.current.y * 0.1;
      sculptureGroup.rotation.y = THREE.MathUtils.damp(
        sculptureGroup.rotation.y,
        targetRotY,
        4,
        delta
      );
      sculptureGroup.rotation.x = THREE.MathUtils.damp(
        sculptureGroup.rotation.x,
        targetRotX,
        4,
        delta
      );

      // Sunlit dust motes floating slowly
      for (let i = 0; i < moteCount; i++) {
        const s = moteSeeds[i];
        _moteDummy.position.set(
          s.x + Math.sin(simTime * s.speed + i) * 0.16,
          s.y + Math.cos(simTime * s.speed * 0.85 + i) * 0.18,
          s.z
        );
        _moteDummy.scale.setScalar(s.scale);
        _moteDummy.updateMatrix();
        motes.setMatrixAt(i, _moteDummy.matrix);
      }
      motes.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      ringGeo1.dispose();
      ringGeo2.dispose();
      ringGeo3.dispose();
      prismGeo.dispose();
      moteGeo.dispose();
      bronzeMat.dispose();
      silverMat.dispose();
      prismMat.dispose();
      moteMat.dispose();

      if (scene.environment) scene.environment.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-[2]"
    />
  );
}
