import type { Metadata } from "next";
import { io } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";
import GameCard from "@/components/GameCard";
import TeamBadge from "@/components/TeamBadge";
import { addDays, todayInNewYork } from "@/lib/format";
import { getTeam, getTeamGames } from "@/lib/nba";

export async function generateMetadata({ params }: PageProps<"/equipes/[id]">): Promise<Metadata> {
  const team = await getTeam(Number((await params).id));
  return { title: team ? team.full_name : "Équipe introuvable" };
}

export default async function TeamPage({ params }: PageProps<"/equipes/[id]">) {
  const id = Number((await params).id);
  // Seules les 30 franchises actuelles (id 1 à 30) sont proposées
  if (!Number.isInteger(id) || id < 1 || id > 30) notFound();

  const team = await getTeam(id);
  if (!team) notFound();

  // Fenêtre de 3 semaines en arrière et 10 jours en avant
  await io();
  const today = todayInNewYork();
  const games = await getTeamGames(id, addDays(today, -21), addDays(today, 10));

  const played = games.filter((g) => g.status === "Final").sort((a, b) => b.date.localeCompare(a.date));
  const upcoming = games.filter((g) => g.status !== "Final").sort((a, b) => a.date.localeCompare(b.date));

  const wins = played.filter((g) =>
    g.home_team.id === id ? g.home_team_score > g.visitor_team_score : g.visitor_team_score > g.home_team_score,
  ).length;

  return (
    <>
      <p className="mb-4 text-sm">
        <Link href="/" className="inline-block py-1 underline hover:text-orange-400">
          ← Toutes les équipes
        </Link>
      </p>

      <div className="flex items-center gap-4">
        <div className="shrink-0 rounded-lg bg-white p-2">
          <TeamBadge id={team.id} large />
        </div>
        <div className="min-w-0">
          <h1 className="wrap-anywhere text-2xl font-bold sm:text-3xl">{team.full_name}</h1>
          <p className="text-stone-200">
            Conférence {team.conference === "East" ? "Est" : "Ouest"} · Division {team.division}
          </p>
        </div>
      </div>

      {played.length > 0 && (
        <p className="mt-4 inline-block rounded bg-white text-stone-900 px-3 py-2 ring-1 ring-stone-200">
          Bilan sur les 3 dernières semaines : <strong>{wins} victoire{wins > 1 ? "s" : ""}</strong>,{" "}
          <strong>
            {played.length - wins} défaite{played.length - wins > 1 ? "s" : ""}
          </strong>
        </p>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="resultats">
          <h2 id="resultats" className="mb-3 text-xl font-bold">
            Derniers résultats
          </h2>
          {played.length === 0 ? (
            <p className="text-stone-200">Aucun match joué sur cette période.</p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {played.map((game) => (
                <li key={game.id}>
                  <GameCard game={game} showDate />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="a-venir">
          <h2 id="a-venir" className="mb-3 text-xl font-bold">
            À venir
          </h2>
          {upcoming.length === 0 ? (
            <p className="text-stone-200">Aucun match prévu dans les 10 prochains jours.</p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {upcoming.map((game) => (
                <li key={game.id}>
                  <GameCard game={game} showDate />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
