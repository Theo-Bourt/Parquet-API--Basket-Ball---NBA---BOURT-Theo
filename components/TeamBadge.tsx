import Image from "next/image";

// Logo de l'équipe, rangé dans public/logos sous son id balldontlie.
// alt vide : le nom de l'équipe est toujours écrit à côté.
export default function TeamBadge({ id, large = false }: { id: number; large?: boolean }) {
  const size = large ? 72 : 40;

  return (
    <Image
      src={`/logos/${id}.webp`}
      alt=""
      width={size}
      height={size}
      unoptimized // déjà en WebP à la bonne taille
      className="shrink-0"
    />
  );
}
