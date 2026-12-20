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

      {/* Mobile : la date au-dessus, les deux boutons côte à côte. À partir de sm : tout sur une ligne */}
      <nav aria-label="Changer de jour" className="mt-4 flex flex-wrap items-center gap-2">
        <p className="order-first basis-full text-center text-lg font-semibold first-letter:uppercase sm:order-none sm:flex-1 sm:basis-auto">
          {formatLongDate(day)}
        </p>
        <Link
          href={`/matchs?date=${addDays(day, -1)}`}
          className="flex-1 rounded border border-stone-300 bg-white px-4 py-3 text-center hover:border-accent sm:order-first sm:flex-none"
        >
          ← Veille
        </Link>
        <Link
          href={`/matchs?date=${addDays(day, 1)}`}
          className="flex-1 rounded border border-stone-300 bg-white px-4 py-3 text-center hover:border-accent sm:flex-none"
        >
          Lendemain →
        </Link>
      </nav>

      <form className="mt-4 flex flex-wrap items-end gap-2" action="/matchs">
        <label className="flex flex-col text-sm">
          Aller à une date
          <input type="date" name="date" defaultValue={day} className="mt-1 min-h-11 rounded border border-stone-300 bg-white px-3" />
        </label>
        <button type="submit" className="min-h-11 rounded bg-accent px-4 font-semibold text-white hover:bg-accent-dark">
          Afficher
        </button>
      </form>

      <p className="mt-6 text-sm text-stone-600">Les journées suivent le calendrier américain, les horaires sont à l&apos;heure de Paris.</p>

      {games.length === 0 ? (
        <p className="mt-6 rounded-lg border border-stone-200 bg-white p-4">Aucun match NBA ce jour-là.</p>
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
