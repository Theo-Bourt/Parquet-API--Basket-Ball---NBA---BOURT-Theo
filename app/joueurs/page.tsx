import type { Metadata } from "next";
import Link from "next/link";
import PlayerList from "@/components/PlayerList";
import { searchPlayers } from "@/lib/nba";

export const metadata: Metadata = { title: "Joueurs" };

const suggestions = ["Wembanyama", "Curry", "James", "Jokic"];

export default async function PlayersPage({ searchParams }: PageProps<"/joueurs">) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const players = query.length >= 2 ? await searchPlayers(query) : [];

  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">Rechercher un joueur</h1>

      {/* Formulaire GET : la recherche fonctionne sans JavaScript et l'URL peut être partagée */}
      <form action="/joueurs" role="search" className="mt-4 flex max-w-xl gap-2">
        <label htmlFor="q" className="sr-only">
          Nom du joueur
        </label>
        <input
          id="q"
          name="q"
          type="search"
          defaultValue={query}
          placeholder="Nom ou prénom, ex. Gobert"
          minLength={2}
          className="min-h-11 min-w-0 flex-1 rounded border border-stone-300 bg-white px-3"
        />
        <button type="submit" className="min-h-11 rounded bg-accent px-4 font-semibold text-white hover:bg-accent-dark">
          Chercher
        </button>
      </form>

      {query.length < 2 ? (
        <p className="mt-6 text-stone-700">
          Quelques idées :{" "}
          {suggestions.map((name, i) => (
            <span key={name}>
              <Link href={`/joueurs?q=${name}`} className="text-accent underline">
                {name}
              </Link>
              {i < suggestions.length - 1 && ", "}
            </span>
          ))}
        </p>
      ) : players.length === 0 ? (
        <p className="mt-6 rounded-lg border border-stone-200 bg-white p-4">
          Aucun joueur trouvé pour « {query} ». Vérifiez l&apos;orthographe ou essayez seulement le nom de famille.
        </p>
      ) : (
        <section aria-labelledby="resultats" className="mt-6">
          <h2 id="resultats" className="mb-3 text-lg font-semibold">
            {players.length} résultat{players.length > 1 ? "s" : ""} pour « {query} »
          </h2>
          <PlayerList players={players} />
        </section>
      )}
    </>
  );
}
