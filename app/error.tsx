"use client";

import { useEffect } from "react";

// Affiché si un appel à l'API échoue (quota dépassé, clé invalide, API indisponible…).
// En production, Next.js masque le message d'erreur du serveur : on affiche donc un texte fixe.
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="rounded-lg border border-red-300 bg-red-50 text-stone-900 p-6">
      <h1 className="text-xl font-bold">Impossible de charger les données</h1>
      <p className="mt-2 text-stone-800">
        L&apos;API NBA n&apos;a pas répondu. Elle limite le nombre de requêtes à 5 par minute : patientez un
        instant puis réessayez.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-4 min-h-11 rounded bg-stone-900 px-4 font-semibold text-white hover:bg-stone-700"
      >
        Réessayer
      </button>
    </div>
  );
}
