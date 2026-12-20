"use client";

// Composant client : il gère l'ouverture du menu sur mobile et le lien actif.
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { Suspense, useRef, useState } from "react";

// segments : premier dossier de l'URL pour lequel le lien est considéré comme actif
const links = [
  { href: "/", label: "Équipes", segments: [null, "equipes"] },
  { href: "/matchs", label: "Matchs", segments: ["matchs"] },
  { href: "/joueurs", label: "Joueurs", segments: ["joueurs"] },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  // Échap ferme le menu et rend le focus au bouton, sinon il serait perdu avec le lien masqué
  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape" && open) {
      close();
      menuButton.current?.focus();
    }
  }

  return (
    <header className="bg-stone-900 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-4 sm:px-6">
        <Link href="/" className="py-3 text-xl font-bold tracking-tight">
          Parquet<span className="text-orange-400">.</span>
        </Link>

        <button
          ref={menuButton}
          type="button"
          className="min-h-11 min-w-11 rounded px-3 md:hidden"
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen(!open)}
          onKeyDown={handleKeyDown}
        >
          {open ? "Fermer" : "Menu"}
        </button>

        <nav
          id="menu-principal"
          aria-label="Navigation principale"
          className={`${open ? "block" : "hidden"} w-full pb-3 md:block md:w-auto md:pb-0`}
          onKeyDown={handleKeyDown}
        >
          {/* L'URL n'est connue qu'à la requête : en attendant, les liens s'affichent sans état actif */}
          <Suspense fallback={<NavLinks segment={undefined} onNavigate={close} />}>
            <ActiveNavLinks onNavigate={close} />
          </Suspense>
        </nav>
      </div>
    </header>
  );
}

function ActiveNavLinks({ onNavigate }: { onNavigate: () => void }) {
  const segment = useSelectedLayoutSegment();
  return <NavLinks segment={segment} onNavigate={onNavigate} />;
}

function NavLinks({ segment, onNavigate }: { segment: string | null | undefined; onNavigate: () => void }) {
  return (
    <ul className="flex flex-col md:flex-row md:gap-2">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            onClick={onNavigate}
            aria-current={segment !== undefined && link.segments.includes(segment) ? "page" : undefined}
            className="block rounded px-3 py-3 hover:bg-stone-800 aria-[current=page]:text-orange-400 md:py-4"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
