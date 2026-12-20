"use client";

import { useEffect, useRef } from "react";
import styles from "./Intro.module.css";

// Intro dessinée en SVG (nette sur tous les écrans, même en 4K), jouée une fois par visite.
// <dialog> gère déjà la touche Échap et bloque le reste de la page pendant l'animation.
export default function Intro() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || sessionStorage.getItem("intro")) return;
    sessionStorage.setItem("intro", "vue");
    dialog.current?.showModal();
  }, []);

  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      aria-label="Introduction"
      className={styles.intro}
      onClick={close}
      // On ignore la fin des animations des éléments enfants (ballon, filet, titre)
      onAnimationEnd={(e) => e.target === e.currentTarget && close()}
    >
      <svg viewBox="0 0 900 900" className={styles.scene} aria-hidden="true" fill="none" stroke="white" strokeWidth="6">
        {/* Panneau, support et arrière du cercle */}
        <path d="M600 60V-400" />
        <rect x="480" y="60" width="240" height="170" rx="6" />
        <rect x="555" y="130" width="90" height="70" />
        <path d="M530 262a70 16 0 0 1 140 0" />

        {/* Ballon */}
        <g className={styles.ballonX}>
          <g className={styles.ballonY}>
            <circle r="44" fill="#f97316" stroke="#1c1917" />
            <path d="M-44 0H44M0-44V44M-31-31Q0 0-31 31M31-31Q0 0 31 31" stroke="#1c1917" strokeWidth="4" />
          </g>
        </g>

        {/* Filet et avant du cercle, dessinés devant le ballon */}
        <path
          className={styles.filet}
          d="M530 262L555 370M670 262L645 370M555 274L600 370L645 274M577 277L555 370L530 262M623 277L645 370L670 262M540 310H660M550 345H650"
          strokeWidth="4"
        />
        <path d="M530 262a70 16 0 0 0 140 0" strokeWidth="9" />

        <path d="M40 763H860" />
        <text
          className={styles.titre}
          x="450"
          y="862"
          textAnchor="middle"
          fontSize="90"
          fontWeight="700"
          fill="white"
          stroke="none"
        >
          Parquet.
        </text>
      </svg>

      <button type="button" onClick={close} className="absolute right-4 top-4 min-h-11 rounded border border-white px-4">
        Passer
      </button>
    </dialog>
  );
}
