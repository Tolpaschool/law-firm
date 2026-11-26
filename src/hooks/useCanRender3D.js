import { useState } from "react";

function detectCanRender3D() {
  try {
    const canvas = document.createElement("canvas");
    const hasWebGL = !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
    if (!hasWebGL) return false;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const lowCores =
      navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2;
    const lowMemory = navigator.deviceMemory && navigator.deviceMemory <= 2;
    const saveData = navigator.connection && navigator.connection.saveData;

    return !(reduceMotion || lowCores || lowMemory || saveData);
  } catch {
    return false;
  }
}

export function useCanRender3D() {
  const [can3D] = useState(detectCanRender3D);
  return can3D;
}