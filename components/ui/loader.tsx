"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const DISPLAY_MS = 2600;
const MODEL_URL = "/models/logo-aziendeincampo-3d.glb";

type LoaderState = "checking" | "visible" | "hidden";

function LogoScene({ spin }: { spin: boolean }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 1000);
    camera.position.set(0, 30, 160);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setClearColor(0xffffff, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(4, 6, 8);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xffffff, 0.6);
    fill.position.set(-6, 3, -4);
    scene.add(fill);

    const group = new THREE.Group();
    scene.add(group);

    let frameId = 0;
    let disposed = false;
    const loader = new GLTFLoader();
    loader.load(MODEL_URL, (gltf) => {
      if (disposed) return;
      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      model.position.sub(center);
      group.add(model);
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

    let lastTime = performance.now();
    function tick(now: number) {
      frameId = requestAnimationFrame(tick);
      if (spin) {
        group.rotation.y += ((now - lastTime) / 1000) * 1.6;
      }
      lastTime = now;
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
  }, [spin]);

  return <div ref={mountRef} className="h-full w-full" />;
}

export function Loader() {
  const [state, setState] = useState<LoaderState>("checking");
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
          <div className="aspect-[100/46] w-[22rem] sm:w-[30rem]">
            <LogoScene spin={!prefersReducedMotion} />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
