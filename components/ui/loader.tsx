"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const DISPLAY_MS = 3200;
const MODEL_URL = "/models/logo-aziendeincampo-3d.glb";
const FOV_DEG = 42;
const ELEVATION_DEG = 14;
const SPIN_DURATION_MS = 2500;
const BACK_CAP_THICKNESS = 0.06;
const ECHO_COUNT = 3;
const ECHO_LAG_MS = 70;
const ECHO_COLORS = [0x3b82f6, 0x22c55e];

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function LogoScene({ spin, onReady }: { spin: boolean; onReady: () => void }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV_DEG, 1, 0.1, 2000);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setClearColor(0xffffff, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const key = new THREE.DirectionalLight(0xfff4e0, 2.1);
    key.position.set(5, 7, 9);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xdaeeff, 0.7);
    fill.position.set(-7, 2, -5);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffffff, 1.1);
    rim.position.set(-3, 5, -8);
    scene.add(rim);

    const group = new THREE.Group();
    scene.add(group);

    let frameId = 0;
    let disposed = false;
    let startTime: number | null = null;
    const elevationRad = (ELEVATION_DEG * Math.PI) / 180;
    const direction = new THREE.Vector3(0, Math.sin(elevationRad), Math.cos(elevationRad));

    function fitCameraToObject(object: THREE.Object3D) {
      const box = new THREE.Box3().setFromObject(object);
      const size = box.getSize(new THREE.Vector3());
      const { clientWidth, clientHeight } = mount!;
      const aspect = clientWidth / clientHeight;
      const fovRad = (FOV_DEG * Math.PI) / 180;
      const distanceForHeight = size.y / 2 / Math.tan(fovRad / 2);
      const distanceForWidth = size.x / 2 / (Math.tan(fovRad / 2) * aspect);
      const distance = Math.max(distanceForHeight, distanceForWidth) * 1.45;
      camera.position.copy(direction).multiplyScalar(distance);
      camera.lookAt(0, 0, 0);
      camera.near = distance / 100;
      camera.far = distance * 10;
      camera.updateProjectionMatrix();
    }

    let pair: THREE.Group | null = null;
    const echoes: THREE.Object3D[] = [];

    const loader = new GLTFLoader();
    loader.load(MODEL_URL, (gltf) => {
      if (disposed) return;
      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(center);
      model.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
          child.material.roughness = 0.38;
          child.material.metalness = 0.08;
        }
      });

      // The model is a real extruded solid, so its back cap reads as
      // mirrored text (same as a physical sign viewed from behind). To keep
      // the logo legible through a full spin without doubling its thickness,
      // glue a thin, correctly-oriented cap (a squashed, 180°-rotated clone)
      // directly behind the original back face.
      const halfDepth = box.getSize(new THREE.Vector3()).z / 2;
      const back = model.clone(true);
      back.rotation.y = Math.PI;
      back.scale.z = BACK_CAP_THICKNESS;
      back.position.z = -halfDepth - halfDepth * BACK_CAP_THICKNESS;

      pair = new THREE.Group();
      pair.add(model);
      pair.add(back);
      group.add(pair);

      // A trail of glowing, additively-blended ghost copies lagging a few
      // frames behind the main spin, for a motion-streak "light trail" feel.
      for (let i = 0; i < ECHO_COUNT; i++) {
        const echo = pair.clone(true);
        echo.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            const sourceColor =
              child.material instanceof THREE.MeshStandardMaterial ? child.material.color : undefined;
            const tint = sourceColor && sourceColor.g > sourceColor.b ? ECHO_COLORS[1] : ECHO_COLORS[0];
            child.material = new THREE.MeshBasicMaterial({
              color: tint,
              transparent: true,
              opacity: 0.2 / (i + 1),
              blending: THREE.AdditiveBlending,
              depthWrite: false,
            });
          }
        });
        group.add(echo);
        echoes.push(echo);
      }

      fitCameraToObject(pair);
      renderer.render(scene, camera);
      onReady();
    });

    function resize() {
      if (!mount) return;
      const { clientWidth, clientHeight } = mount;
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(clientWidth, clientHeight);
    }
    resize();
    window.addEventListener("resize", resize);

    function tick(now: number) {
      frameId = requestAnimationFrame(tick);
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;

      if (spin && pair) {
        const progress = Math.min(1, elapsed / SPIN_DURATION_MS);
        pair.rotation.y = easeInOutCubic(progress) * Math.PI * 2;
        group.rotation.x = progress < 1 ? Math.sin(elapsed / 1400) * 0.07 : 0;

        echoes.forEach((echo, i) => {
          const laggedElapsed = Math.max(0, elapsed - (i + 1) * ECHO_LAG_MS);
          const laggedProgress = Math.min(1, laggedElapsed / SPIN_DURATION_MS);
          echo.rotation.y = easeInOutCubic(laggedProgress) * Math.PI * 2;
        });
      }
      renderer.render(scene, camera);
    }
    frameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spin]);

  return <div ref={mountRef} className="h-full w-full" />;
}

type LoaderState = "checking" | "visible" | "hidden";

export function Loader() {
  const [state, setState] = useState<LoaderState>("checking");
  const [modelReady, setModelReady] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname?.startsWith("/jack")) {
      const timer = setTimeout(() => setState("hidden"), 0);
      return () => clearTimeout(timer);
    }
    const showTimer = setTimeout(() => setState("visible"), 0);
    const hideTimer = setTimeout(() => setState("hidden"), DISPLAY_MS);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
    // Runs once per full page load, by design: the splash should always
    // play on entry rather than only the first time per session.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {state === "visible" ? (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[100/46] w-[22rem] sm:w-[30rem]"
          >
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: modelReady ? 0 : 1 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0"
            >
              <Image
                src="/images/logo-aziende-in-campo.png"
                alt="Aziende in Campo"
                fill
                sizes="480px"
                className="object-contain"
                priority
              />
            </motion.div>
            <LogoScene spin={!prefersReducedMotion} onReady={() => setModelReady(true)} />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
