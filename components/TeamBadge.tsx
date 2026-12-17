// Pastille avec l'abréviation de l'équipe (l'API ne fournit pas de logos).
export default function TeamBadge({ abbreviation, large = false }: { abbreviation: string; large?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-stone-900 font-bold text-white ${
        large ? "size-16 text-lg" : "size-10 text-xs"
      }`}
    >
      {abbreviation}
    </span>
  );
}
