import Link from "next/link";
import TeamBadge from "@/components/TeamBadge";
import { getTeams } from "@/lib/nba";
import type { Team } from "@/lib/types";

const conferences = [
  { key: "East", label: "Conférence Est", divisions: ["Atlantic", "Central", "Southeast"] },
  { key: "West", label: "Conférence Ouest", divisions: ["Northwest", "Pacific", "Southwest"] },
];

export default async function HomePage() {
  const teams = await getTeams();

  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">Les 30 équipes NBA</h1>
      <p className="mt-2 max-w-prose text-stone-700">
        Choisissez une équipe pour voir ses derniers résultats et ses prochains matchs.
      </p>

      {conferences.map((conf) => (
        <section key={conf.key} aria-labelledby={`conf-${conf.key}`} className="mt-8">
          <h2 id={`conf-${conf.key}`} className="border-b-2 border-accent pb-1 text-xl font-bold">
            {conf.label}
          </h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {conf.divisions.map((division) => (
              <Division
                key={division}
                name={division}
                teams={teams.filter((t) => t.conference === conf.key && t.division === division)}
              />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

function Division({ name, teams }: { name: string; teams: Team[] }) {
  return (
    <div>
      <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-stone-600">Division {name}</h3>
      <ul className="divide-y divide-stone-200 rounded-lg border border-stone-200 bg-white">
        {teams.map((team) => (
          <li key={team.id}>
            <Link href={`/equipes/${team.id}`} className="flex min-h-14 items-center gap-3 px-3 py-2 hover:bg-orange-50">
              <TeamBadge abbreviation={team.abbreviation} />
              <span>
                <span className="block font-medium">{team.name}</span>
                <span className="block text-sm text-stone-600">{team.city}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
