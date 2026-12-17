// Affiché par les fichiers loading.tsx pendant l'appel à l'API.
export default function Loading({ label }: { label: string }) {
  return (
    <div role="status" className="animate-pulse motion-reduce:animate-none">
      <p className="text-stone-700">{label}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div key={n} className="h-28 rounded-lg bg-stone-200" />
        ))}
      </div>
    </div>
  );
}
