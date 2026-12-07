import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const CONVERSATION_SCENE_IMAGE =
  '/src/assets/images/therapy_conversation_scene_1796577074651.jpg';

interface Therapy3DBackdropProps {
  videoSrc?: string;
}

const _dummyObj = new THREE.Object3D();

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

export function Therapy3DBackdrop({ videoSrc }: Therapy3DBackdropProps) {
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
        alpha: false,
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 620;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x161513);
    scene.fog = new THREE.FogExp2(0x161513, 0.065);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 40);
    camera.position.set(0, 0.05, 5.2);

    // 3-Point Subtle Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xf6ebd8, 0x1c1a17, 0.8);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf3dec0, 1.3);
    keyLight.position.set(-3.2, 2.8, 3.5);
    scene.add(keyLight);

    // 1. Living Cinematographic Backdrop Plane (VideoTexture if videoSrc provided, else animated editorial scene texture)
    let videoEl: HTMLVideoElement | null = null;
    let sceneTexture: THREE.Texture | null = null;
    let disposed = false;

    const planeGeo = new THREE.PlaneGeometry(10.8, 6.08, 24, 16);
    // Subtle concave architectural curvature for authentic 3D depth wrap
    const pPos = planeGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pPos.count; i++) {
      const x = pPos.getX(i);
      const curveZ = (x * x) * 0.028;
      pPos.setZ(i, curveZ);
    }
    planeGeo.computeVertexNormals();

    const backdropMat = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: null },
        uHasMap: { value: 0 },
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        uniform float uHasMap;
        uniform float uTime;
        varying vec2 vUv;

        void main() {
          // Subtle living cinematographic camera breathing & soft window-light drift
          vec2 driftUv = (vUv - 0.5) * (0.94 - 0.025 * sin(uTime * 0.22)) + 0.5;
          driftUv.x += sin(uTime * 0.18) * 0.012;
          driftUv.y += cos(uTime * 0.14) * 0.008;

          vec3 baseCol = vec3(0.11, 0.10, 0.09);
          if (uHasMap > 0.5) {
            baseCol = texture2D(uMap, clamp(driftUv, 0.01, 0.99)).rgb;
          }

          // Warm natural sunlight shaft shimmer drifting softly across the room
          float sunShaft = smoothstep(0.65, 0.0, abs(vUv.x - 0.25 + vUv.y * 0.35 - sin(uTime * 0.25) * 0.06));
          baseCol += vec3(0.14, 0.11, 0.07) * sunShaft * 0.28;

          // Measured dark espresso vignette for serene foreground legibility
          float edge = distance(vUv, vec2(0.5, 0.5));
          float vignette = smoothstep(0.95, 0.28, edge);
          vec3 graded = mix(vec3(0.085, 0.08, 0.072), baseCol * 0.62, vignette);

          gl_FragColor = vec4(graded, 1.0);
        }
      `,
    });

    if (videoSrc) {
      videoEl = document.createElement('video');
      videoEl.src = videoSrc;
      videoEl.crossOrigin = 'anonymous';
      videoEl.loop = true;
      videoEl.muted = true;
      videoEl.playsInline = true;
      videoEl.play().catch(() => {});
      const vTex = new THREE.VideoTexture(videoEl);
      vTex.colorSpace = THREE.SRGBColorSpace;
      sceneTexture = vTex;
      backdropMat.uniforms.uMap.value = vTex;
      backdropMat.uniforms.uHasMap.value = 1;
    } else {
      const loader = new THREE.TextureLoader();
      loader.load(CONVERSATION_SCENE_IMAGE, (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        sceneTexture = tex;
        backdropMat.uniforms.uMap.value = tex;
        backdropMat.uniforms.uHasMap.value = 1;
      });
    }

    const backdropMesh = new THREE.Mesh(planeGeo, backdropMat);
    backdropMesh.position.set(0, 0, -2.4);
    scene.add(backdropMesh);

    // 2. Sculptural 3D Spatial Ribbons & Architectural Rings (Foreground Depth)
    const spatialGroup = new THREE.Group();
    const ringMat = new THREE.MeshPhysicalMaterial({
      color: 0xd6b47c,
      metalness: 0.85,
      roughness: 0.25,
      transparent: true,
      opacity: 0.28,
    });

    const ringGeo1 = new THREE.TorusGeometry(2.85, 0.006, 10, 120);
    const ring1 = new THREE.Mesh(ringGeo1, ringMat);
    ring1.position.set(0, 0, -0.4);
    ring1.rotation.x = Math.PI * 0.42;
    ring1.rotation.y = -Math.PI * 0.12;

    const ringGeo2 = new THREE.TorusGeometry(3.45, 0.005, 10, 120);
    const ringMat2 = new THREE.MeshPhysicalMaterial({
      color: 0xeae5dc,
      metalness: 0.6,
      roughness: 0.35,
      transparent: true,
      opacity: 0.16,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.position.set(0.2, -0.1, -0.8);
    ring2.rotation.x = -Math.PI * 0.36;
    ring2.rotation.z = Math.PI * 0.08;

    spatialGroup.add(ring1, ring2);
    scene.add(spatialGroup);

    // 3. Soft Sunlit Dust Motes Floating in 3D Space (InstancedMesh)
    const moteCount = 44;
    const moteGeo = new THREE.SphereGeometry(0.016, 8, 8);
    const moteMat = new THREE.MeshBasicMaterial({
      color: 0xf2dec0,
      transparent: true,
      opacity: 0.45,
    });
    const motes = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
    motes.frustumCulled = false;
    const moteSeeds = Array.from({ length: moteCount }, (_, i) => ({
      x: Math.sin(i * 1.73) * 4.2,
      y: Math.cos(i * 2.41) * 2.1,
      z: -1.4 + (i % 7) * 0.45,
      speed: 0.25 + (i % 5) * 0.08,
      scale: 0.55 + (i % 4) * 0.25,
    }));
    scene.add(motes);

    // Subtle pointer parallax on the section container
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
      }
    });
    resizeObserver.observe(container);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    let frameId = 0;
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

      backdropMat.uniforms.uTime.value = simTime;

      // Smooth 3D camera parallax
      const targetCamX = pointerRef.current.x * 0.24;
      const targetCamY = 0.05 - pointerRef.current.y * 0.14;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 3.5, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 3.5, delta);
      camera.lookAt(0, 0, -1.6);

      // Gentle 3D sculptural ring drift
      ring1.rotation.z = simTime * 0.04;
      ring2.rotation.y = -simTime * 0.03;

      for (let i = 0; i < moteCount; i++) {
        const s = moteSeeds[i];
        _dummyObj.position.set(
          s.x + Math.sin(simTime * s.speed + i) * 0.18,
          s.y + Math.cos(simTime * s.speed * 0.8 + i) * 0.16,
          s.z
        );
        _dummyObj.scale.setScalar(s.scale);
        _dummyObj.updateMatrix();
        motes.setMatrixAt(i, _dummyObj.matrix);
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

      if (videoEl) {
        videoEl.pause();
        videoEl.src = '';
      }
      if (sceneTexture) sceneTexture.dispose();

      planeGeo.dispose();
      backdropMat.dispose();
      ringGeo1.dispose();
      ringMat.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      moteGeo.dispose();
      moteMat.dispose();

      if (scene.environment) scene.environment.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [videoSrc]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
