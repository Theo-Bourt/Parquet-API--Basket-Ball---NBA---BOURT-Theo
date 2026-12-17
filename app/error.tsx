"use client";

// Affiché si un appel à l'API échoue (clé invalide, quota dépassé, API indisponible…).
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  const message = error instanceof Error ? error.message : "Erreur inconnue";

  return (
    <div role="alert" className="rounded-lg border border-red-300 bg-red-50 p-6">
      <h1 className="text-xl font-bold">Impossible de charger les données</h1>
      <p className="mt-2 text-stone-800">{message}</p>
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
