"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carrega react-confetti em um chunk separado, fora do JS crítico da página.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

// Agenda trabalho não crítico para quando o navegador estiver ocioso,
// com fallback para navegadores sem requestIdleCallback (ex.: Safari).
function whenIdle(callback) {
  if ("requestIdleCallback" in window) {
    const id = window.requestIdleCallback(callback, { timeout: 1000 });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(callback, 200);
  return () => window.clearTimeout(id);
}

export default function Confetti() {
  const [size, setSize] = useState(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function updateSize() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }

    // Só começa (e só baixa o chunk do confete) depois que a hidratação
    // terminou e a thread principal ficou livre.
    const cancelIdle = whenIdle(updateSize);
    window.addEventListener("resize", updateSize, { passive: true });
    return () => {
      cancelIdle();
      window.removeEventListener("resize", updateSize);
    };
  }, [done]);

  if (!size || done) return null;

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      recycle={false}
      numberOfPieces={400}
      onConfettiComplete={() => setDone(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}
