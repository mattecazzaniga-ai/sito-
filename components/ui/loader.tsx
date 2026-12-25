"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const MODEL_URL = "/models/logo-icon-3d.glb";
const FOV_DEG = 40;
const ELEVATION_DEG = 12;
const ZOOM_MS = 1300;
const SWAY_AMPLITUDE = 0.12;
const SWAY_PERIOD_MS = 2600;
const CROSSFADE_MS = 350;

const BRAND_SEGMENTS = [{ text: "Aziende" }, { text: "In", green: true }, { text: "Campo" }];
const BRAND_LETTERS = BRAND_SEGMENTS.flatMap((segment, segmentIndex) =>
  segment.text.split("").map((char, charIndex) => ({
    char,
    green: segment.green ?? false,
    key: `${segmentIndex}-${charIndex}`,
  }))
);
const TEXT_DELAY_MS = 150;
const TEXT_STAGGER_MS = 40;
const TEXT_SETTLE_MS = 400;
const HOLD_MS = 900;
const POST_ZOOM_MS = TEXT_DELAY_MS + BRAND_LETTERS.length * TEXT_STAGGER_MS + TEXT_SETTLE_MS + HOLD_MS;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function LogoScene({ onReady, onZoomComplete }: { onReady: () => void; onZoomComplete: () => void }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV_DEG, 1, 0.1, 2000);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Kept neutral/white so the model's true brand colors (navy/green vertex
    // colors baked into the mesh) read accurately instead of being tinted.
    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const key = new THREE.DirectionalLight(0xffffff, 2.1);
    key.position.set(5, 7, 9);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xffffff, 0.6);
    fill.position.set(-7, 2, -4);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffffff, 0.9);
    rim.position.set(-3, 5, -8);
    scene.add(rim);

    const group = new THREE.Group();
    scene.add(group);

    let frameId = 0;
    let disposed = false;
    let zoomStart: number | null = null;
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

    let model: THREE.Object3D | null = null;

    const loader = new GLTFLoader();
    loader.load(MODEL_URL, (gltf) => {
      if (disposed) return;
      model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(center);
      model.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
          child.material.roughness = 0.24;
          child.material.metalness = 0.2;
        }
      });

      group.add(model);
      fitCameraToObject(model);
      model.scale.setScalar(0.001);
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

    let zoomReported = false;

    function tick(now: number) {
      frameId = requestAnimationFrame(tick);

      if (model) {
        // Delay the visible start until the flat-logo crossfade (see the
        // Loader component below) has faded out, so the zoom-in actually
        // plays on screen instead of mid-fade underneath it.
        if (zoomStart === null) zoomStart = now + CROSSFADE_MS;
        const elapsed = Math.max(0, now - zoomStart);
        const zoomProgress = Math.min(1, elapsed / ZOOM_MS);
        model.scale.setScalar(Math.max(0.001, easeInOutCubic(zoomProgress)));
        group.rotation.y = Math.sin(elapsed / SWAY_PERIOD_MS) * SWAY_AMPLITUDE;

        if (zoomProgress >= 1 && !zoomReported) {
          zoomReported = true;
          onZoomComplete();
        }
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
    // Mounts the Three.js scene once; onReady/onZoomComplete are read via
    // closure and don't need to re-trigger the setup.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={mountRef} className="h-full w-full" />;
}

type LoaderState = "checking" | "visible" | "hidden";

export function Loader() {
  const [state, setState] = useState<LoaderState>("checking");
  const [modelReady, setModelReady] = useState(false);
  const [showText, setShowText] = useState(false);
  const pathname = usePathname();
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    if (pathname?.startsWith("/jack")) {
      const timer = setTimeout(() => setState("hidden"), 0);
      return () => clearTimeout(timer);
    }
    const showTimer = setTimeout(() => setState("visible"), 0);
    const timers = timersRef.current;
    return () => {
      clearTimeout(showTimer);
      timers.forEach(clearTimeout);
    };
    // Runs once per full page load, by design: the splash should always
    // play on entry rather than only the first time per session.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The 3D zoom's on-screen duration depends on how long the model took to
  // load, so the text reveal and hide are scheduled off the zoom actually
  // finishing instead of a fixed delay from mount.
  function handleZoomComplete() {
    timersRef.current.push(setTimeout(() => setShowText(true), TEXT_DELAY_MS));
    timersRef.current.push(setTimeout(() => setState("hidden"), POST_ZOOM_MS));
  }

  return (
    <AnimatePresence>
      {state === "visible" ? (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6"
          style={{
            background:
              "radial-gradient(ellipse at center, var(--color-navy) 0%, var(--color-navy-dark) 55%, #080b16 100%)",
          }}
        >
          <div
            className="relative h-36 w-36 sm:h-52 sm:w-52"
            style={{
              filter:
                "drop-shadow(0 0 14px rgba(34,168,85,0.85)) drop-shadow(0 0 32px rgba(255,255,255,0.55)) drop-shadow(0 0 60px rgba(34,168,85,0.5)) drop-shadow(0 14px 18px rgba(0,0,0,0.55))",
            }}
          >
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: modelReady ? 0 : 1 }}
              transition={{ duration: CROSSFADE_MS / 1000 }}
              className="absolute inset-0"
            >
              <Image
                src="/images/logo-mark-color.png"
                alt=""
                fill
                sizes="208px"
                className="object-contain"
                priority
              />
            </motion.div>
            <LogoScene onReady={() => setModelReady(true)} onZoomComplete={handleZoomComplete} />
          </div>

          <div className="flex h-8 items-center justify-center sm:h-11">
            {showText ? (
              <div className="flex font-display text-2xl font-bold uppercase tracking-tight text-white sm:text-4xl">
                {BRAND_LETTERS.map((letter, index) => (
                  <motion.span
                    key={letter.key}
                    initial={{ opacity: 0, y: 14, scale: 0.6 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      delay: (index * TEXT_STAGGER_MS) / 1000,
                      type: "spring",
                      stiffness: 320,
                      damping: 14,
                    }}
                    className={letter.green ? "text-green-light" : undefined}
                  >
                    {letter.char}
                  </motion.span>
                ))}
              </div>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
