"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Loads the 3D scene only after the page is idle, so text paints instantly. */
export default function SceneLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const go = () => {
      if (hasWebGL()) setReady(true);
    };
    const start = () => {
      if ("requestIdleCallback" in window) {
        const id = window.requestIdleCallback(go, { timeout: 2500 });
        return () => window.cancelIdleCallback(id);
      }
      const t = setTimeout(go, 1200);
      return () => clearTimeout(t);
    };
    if (document.readyState === "complete") return start();
    let cancel: (() => void) | undefined;
    const onLoad = () => (cancel = start());
    window.addEventListener("load", onLoad, { once: true });
    return () => {
      window.removeEventListener("load", onLoad);
      cancel?.();
    };
  }, []);

  return ready ? <Scene /> : null;
}
