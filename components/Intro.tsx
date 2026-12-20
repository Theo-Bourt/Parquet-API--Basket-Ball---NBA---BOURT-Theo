"use client";

import { useEffect, useRef } from "react";

// Vidéo d'ouverture, jouée une fois par visite.
// <dialog> gère déjà la touche Échap et bloque le reste de la page pendant la lecture.
export default function Intro() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  const close = () => dialog.current?.close();

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || sessionStorage.getItem("intro")) return;
    sessionStorage.setItem("intro", "vue");
    dialog.current?.showModal();

    // preload="none" : la vidéo n'est téléchargée qu'ici, quand elle est vraiment jouée.
    // Si le navigateur refuse la lecture, on passe directement au site.
    video.current?.play().catch(close);
    // Sécurité : sur un réseau trop lent, l'intro ne bloque jamais plus de 8 secondes
    const timer = setTimeout(close, 8000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-label="Introduction"
      onClick={close}
      onClose={() => video.current?.pause()}
      className="intro h-dvh max-h-none w-screen max-w-none bg-stone-900 text-white"
    >
      {/* Mobile : vidéo plein écran, titre par-dessus. À partir de lg : titre et vidéo côte à côte */}
      <div className="grid h-full grid-rows-1 lg:grid-cols-2">
        <video
          ref={video}
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          onEnded={close}
          className="col-start-1 row-start-1 h-full w-full object-cover object-[50%_35%] lg:col-start-2"
        >
          <source src="/intro/mobile.mp4" type="video/mp4" media="(width < 40rem)" />
          <source src="/intro/grand.mp4" type="video/mp4" />
        </video>
        <p className="z-10 col-start-1 row-start-1 self-end p-6 pb-16 text-6xl font-bold tracking-tight lg:self-center lg:p-16 lg:text-8xl">
          Parquet<span className="text-orange-400">.</span>
        </p>
      </div>

      <button
        type="button"
        onClick={close}
        className="absolute right-4 top-4 z-10 min-h-11 rounded border border-white bg-stone-900/70 px-4"
      >
        Passer
      </button>
    </dialog>
  );
}
