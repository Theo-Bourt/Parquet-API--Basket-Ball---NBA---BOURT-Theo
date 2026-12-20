import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import GameCard from "@/components/GameCard";
import { addDays, formatLongDate, isValidDate, todayInNewYork } from "@/lib/format";
import { getGamesByDate } from "@/lib/nba";

export const metadata: Metadata = { title: "Matchs du jour" };

export default async function GamesPage({ searchParams }: PageProps<"/matchs">) {
  const { date } = await searchParams;
  await io(); // la date du jour doit être lue à chaque requête, pas figée au build
  const day = typeof date === "string" && isValidDate(date) ? date : todayInNewYork();
  const games = await getGamesByDate(day);

  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">Matchs</h1>

      {/* Mobile : la date au-dessus des deux boutons. À partir de sm : tout sur une ligne */}
      <nav aria-label="Changer de jour" className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-lg font-semibold first-letter:uppercase">{formatLongDate(day)}</p>
        <div className="flex gap-2">
          <Link
            href={`/matchs?date=${addDays(day, -1)}`}
            className="flex-1 whitespace-nowrap rounded border border-stone-300 bg-white text-stone-900 px-4 py-3 text-center hover:border-accent"
          >
            ← Veille
          </Link>
          <Link
            href={`/matchs?date=${addDays(day, 1)}`}
            className="flex-1 whitespace-nowrap rounded border border-stone-300 bg-white text-stone-900 px-4 py-3 text-center hover:border-accent"
          >
            Lendemain →
          </Link>
        </div>
      </nav>

      <form className="mt-4 flex flex-wrap items-end gap-2" action="/matchs">
        <label className="flex flex-col text-sm">
          Aller à une date
          <input type="date" name="date" defaultValue={day} className="mt-1 min-h-11 rounded border border-stone-300 bg-white text-stone-900 px-3" />
        </label>
        <button type="submit" className="min-h-11 rounded bg-accent px-4 font-semibold text-white hover:bg-accent-dark">
          Afficher
        </button>
      </form>

      <p className="mt-6 text-sm text-stone-200">Les journées suivent le calendrier américain, les horaires sont à l&apos;heure de Paris.</p>

      {games.length === 0 ? (
        <p className="mt-6 rounded-lg border border-stone-200 bg-white text-stone-900 p-4">Aucun match NBA ce jour-là.</p>
      ) : (
        <ul className="mt-3 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {games.map((game) => (
            <li key={game.id}>
              <GameCard game={game} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
