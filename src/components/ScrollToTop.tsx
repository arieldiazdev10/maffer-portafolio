"use client";

import { useEffect } from "react";

/** Al abrir una página de proyecto, empieza siempre desde arriba (sin animación de scroll). */
export default function ScrollToTop() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);
  return null;
}
