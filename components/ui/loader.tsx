"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const DISPLAY_MS = 3000;
const MODEL_URL = "/models/logo-aziendeincampo-3d.glb";
const FOV_DEG = 42;
const ELEVATION_DEG = 14;
const SPIN_SPEED = 3.4;
const SPIN_UP_MS = 550;

function makeShadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  gradient.addColorStop(0, "rgba(10, 20, 50, 0.38)");
  gradient.addColorStop(0.6, "rgba(10, 20, 50, 0.16)");
  gradient.addColorStop(1, "rgba(10, 20, 50, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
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

      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(size.x * 2.1, size.z * 2.1 + size.x * 0.6),
        new THREE.MeshBasicMaterial({ map: makeShadowTexture(), transparent: true, depthWrite: false })
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = box.min.y - 0.4;
      scene.add(shadow);
    }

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
      // the logo legible through a full spin, fuse a second copy rotated
      // 180° back-to-back with the first: whichever face is turned toward
      // the camera is always a correctly-oriented "front".
      const halfDepth = box.getSize(new THREE.Vector3()).z / 2;
      const back = model.clone(true);
      back.rotation.y = Math.PI;
      back.position.z = -halfDepth;
      model.position.z = halfDepth;

      const pair = new THREE.Group();
      pair.add(model);
      pair.add(back);
      group.add(pair);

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

      if (spin) {
        const rampProgress = Math.min(1, elapsed / SPIN_UP_MS);
        const eased = 1 - Math.pow(1 - rampProgress, 3);
        group.rotation.y = (elapsed / 1000) * SPIN_SPEED * eased;
        group.rotation.x = Math.sin(elapsed / 1400) * 0.07;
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
