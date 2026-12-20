import type { Metadata } from "next";
import Link from "next/link";
import PlayerList from "@/components/PlayerList";
import { getPlayers, searchPlayers } from "@/lib/nba";

export const metadata: Metadata = { title: "Joueurs" };

const pageLink = "rounded border border-stone-300 bg-white text-stone-900 px-4 py-3 hover:border-accent";
const suggestions = ["Wembanyama", "Curry", "James", "Jokic"];

export default async function PlayersPage({ searchParams }: PageProps<"/joueurs">) {
  const { q, cursor } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const searching = query.length >= 2;
  const start = Number(cursor) > 0 ? Math.floor(Number(cursor)) : 0;
  const { players, nextCursor } = searching
    ? { players: await searchPlayers(query), nextCursor: undefined }
    : await getPlayers(start);

  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">Joueurs NBA</h1>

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
          className="min-h-11 min-w-0 flex-1 rounded border border-stone-300 bg-white text-stone-900 px-3"
        />
        <button type="submit" className="min-h-11 rounded bg-accent px-4 font-semibold text-white hover:bg-accent-dark">
          Chercher
        </button>
      </form>

      <p className="mt-3 text-stone-200">
        Quelques idées :{" "}
        {suggestions.map((name, i) => (
          <span key={name}>
            <Link href={`/joueurs?q=${name}`} className="underline hover:text-orange-400">
              {name}
            </Link>
            {i < suggestions.length - 1 && ", "}
          </span>
        ))}
      </p>

      {players.length === 0 ? (
        <p className="mt-6 rounded-lg border border-stone-200 bg-white text-stone-900 p-4">
          Aucun joueur trouvé pour « {query} ». Vérifiez l&apos;orthographe ou essayez seulement le nom de famille.
        </p>
      ) : (
        <section aria-labelledby="resultats" className="mt-6">
          <h2 id="resultats" className="mb-3 text-lg font-semibold">
            {searching
              ? `${players.length} résultat${players.length > 1 ? "s" : ""} pour « ${query} »`
              : "Tous les joueurs, actifs et retraités"}
          </h2>
          <PlayerList players={players} />
          {!searching && (
            <nav aria-label="Pages de joueurs" className="mt-6 flex justify-between gap-2">
              {start > 0 ? (
                <Link href="/joueurs" className={pageLink}>
                  ← Première page
                </Link>
              ) : (
                <span />
              )}
              {nextCursor && (
                <Link href={`/joueurs?cursor=${nextCursor}`} className={pageLink}>
                  Page suivante →
                </Link>
              )}
            </nav>
          )}
        </section>
      )}
    </>
  );
}
