import Link from "next/link";
import { heightInMeters, weightInKg } from "@/lib/format";
import type { Player } from "@/lib/types";

// Sur mobile : une carte par joueur. À partir de md : un tableau, plus facile à comparer.
export default function PlayerList({ players }: { players: Player[] }) {
  return (
    <>
      <ul className="grid gap-3 sm:grid-cols-2 md:hidden">
        {players.map((p) => (
          <li key={p.id} className="rounded-lg border border-stone-200 bg-white text-stone-900 p-4">
            <p className="font-semibold">
              {p.first_name} {p.last_name}
              {p.jersey_number && <span className="ml-2 font-normal text-stone-600">#{p.jersey_number}</span>}
            </p>
            <p className="text-sm">
              <Link href={`/equipes/${p.team.id}`} className="inline-block py-1 text-accent underline">
                {p.team.full_name}
              </Link>
            </p>
            <dl className="mt-2 grid grid-cols-3 gap-2 text-sm">
              <div>
                <dt className="text-stone-600">Poste</dt>
                <dd>{p.position || "—"}</dd>
              </div>
              <div>
                <dt className="text-stone-600">Taille</dt>
                <dd>{heightInMeters(p.height)}</dd>
              </div>
              <div>
                <dt className="text-stone-600">Poids</dt>
                <dd>{weightInKg(p.weight)}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>

      <table className="hidden w-full border-collapse bg-white text-stone-900 text-left md:table">
        <thead className="border-b-2 border-stone-300 text-sm text-stone-600">
          <tr>
            <th scope="col" className="p-3">Joueur</th>
            <th scope="col" className="p-3">Équipe</th>
            <th scope="col" className="p-3">Poste</th>
            <th scope="col" className="p-3">Taille</th>
            <th scope="col" className="p-3">Poids</th>
            <th scope="col" className="hidden p-3 lg:table-cell">Pays</th>
            <th scope="col" className="hidden p-3 lg:table-cell">Draft</th>
          </tr>
        </thead>
        <tbody>
          {players.map((p) => (
            <tr key={p.id} className="border-b border-stone-200">
              <th scope="row" className="p-3 font-semibold">
                {p.first_name} {p.last_name}
              </th>
              <td className="p-3">
                <Link href={`/equipes/${p.team.id}`} className="inline-block py-1 text-accent underline">
                  {p.team.abbreviation}
                </Link>
              </td>
              <td className="p-3">{p.position || "—"}</td>
              <td className="p-3 tabular-nums">{heightInMeters(p.height)}</td>
              <td className="p-3 tabular-nums">{weightInKg(p.weight)}</td>
              <td className="hidden p-3 lg:table-cell">{p.country || "—"}</td>
              <td className="hidden p-3 lg:table-cell">{p.draft_year ?? "Non drafté"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
