import Link from "next/link";
import { formatShortDate, formatStatus } from "@/lib/format";
import type { Game, Team } from "@/lib/types";
import TeamBadge from "./TeamBadge";

interface Props {
  game: Game;
  showDate?: boolean;
}

export default function GameCard({ game, showDate = false }: Props) {
  const finished = game.status === "Final";
  const homeWins = finished && game.home_team_score > game.visitor_team_score;
  const visitorWins = finished && game.visitor_team_score > game.home_team_score;

  return (
    <article className="rounded-lg border border-stone-200 bg-white p-4">
      <p className="mb-3 flex justify-between gap-2 text-sm text-stone-600">
        <span>{showDate && finished ? formatShortDate(game.date) : game.postseason ? "Playoffs" : "Saison régulière"}</span>
        <span className="text-right">{formatStatus(game.status)}</span>
      </p>
      {/* Visiteur d'abord, puis l'équipe à domicile, comme dans les résultats américains */}
      <TeamRow team={game.visitor_team} score={game.visitor_team_score} winner={visitorWins} played={game.period > 0} />
      <TeamRow team={game.home_team} score={game.home_team_score} winner={homeWins} played={game.period > 0} home />
    </article>
  );
}

function TeamRow({
  team,
  score,
  winner,
  played,
  home = false,
}: {
  team: Team;
  score: number;
  winner: boolean;
  played: boolean;
  home?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 py-1">
      <TeamBadge abbreviation={team.abbreviation} />
      <Link href={`/equipes/${team.id}`} className={`min-w-0 flex-1 wrap-anywhere hover:underline ${winner ? "font-semibold" : ""}`}>
        {team.full_name}
        {home && <span className="sr-only"> (à domicile)</span>}
      </Link>
      <span className={`text-lg tabular-nums ${winner ? "font-bold" : "text-stone-600"}`}>
        {played ? score : "–"}
      </span>
    </div>
  );
}
