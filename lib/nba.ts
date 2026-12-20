// Couche de service : les pages appellent ces fonctions sans connaître l'API.
// Documentation : https://docs.balldontlie.io
import { cacheLife } from "next/cache";
import { mockGames, mockPlayers, mockTeams } from "./mock";
import type { Game, ListResponse, Player, Team } from "./types";

const BASE_URL = "https://api.balldontlie.io/v1";

// La clé reste côté serveur (pas de préfixe NEXT_PUBLIC_).
// Sans clé, l'application tourne sur les données simulées de lib/mock.ts.
const API_KEY = process.env.BALLDONTLIE_API_KEY;

async function request<T>(path: string, params?: URLSearchParams): Promise<T> {
  const url = `${BASE_URL}${path}${params ? `?${params}` : ""}`;
  const res = await fetch(url, { headers: { Authorization: API_KEY ?? "" } });

  if (res.status === 429) {
    throw new Error("Trop de requêtes envoyées à l'API (limite : 5 par minute). Réessayez dans un instant.");
  }
  if (res.status === 401) {
    throw new Error("Clé d'API refusée : vérifiez BALLDONTLIE_API_KEY.");
  }
  if (!res.ok) {
    throw new Error(`L'API a répondu avec une erreur ${res.status}.`);
  }
  return (await res.json()) as T;
}

// "use cache" suffit pour l'accueil, généré au build. Les autres pages sont rendues à la requête :
// sur Vercel, le cache en mémoire y serait perdu entre deux visites, d'où "use cache: remote",
// partagé entre toutes les instances (indispensable avec 5 requêtes par minute).

// GET /teams — la liste ne change quasiment jamais
export async function getTeams(): Promise<Team[]> {
  "use cache";
  cacheLife("weeks");
  if (!API_KEY) return mockTeams;

  try {
    const { data } = await request<ListResponse<Team>>("/teams");
    // L'API renvoie aussi d'anciennes franchises : les 30 actuelles ont les id 1 à 30
    return data.filter((team) => team.id <= 30);
  } catch {
    // Quota atteint pendant le build : on garde la copie locale, identique à la réponse de l'API
    return mockTeams;
  }
}

// GET /teams/{id}
export async function getTeam(id: number): Promise<Team | null> {
  "use cache: remote";
  cacheLife("weeks");
  if (!API_KEY) return mockTeams.find((team) => team.id === id) ?? null;

  try {
    const { data } = await request<{ data: Team }>(`/teams/${id}`);
    return data;
  } catch {
    // On s'appuie sur la liste en cache plutôt que de multiplier les appels
    const teams = await getTeams();
    return teams.find((team) => team.id === id) ?? null;
  }
}

// GET /games?dates[]=...
export async function getGamesByDate(date: string): Promise<Game[]> {
  "use cache: remote";
  cacheLife("minutes"); // les scores évoluent pendant les matchs
  if (!API_KEY) return mockGames(date);

  const params = new URLSearchParams({ "dates[]": date, per_page: "30" });
  const { data } = await request<ListResponse<Game>>("/games", params);
  return data;
}

// GET /games?team_ids[]=...&start_date=...&end_date=...
export async function getTeamGames(teamId: number, startDate: string, endDate: string): Promise<Game[]> {
  "use cache: remote";
  cacheLife("minutes");
  if (!API_KEY) {
    return mockGames(startDate).filter((g) => g.home_team.id === teamId || g.visitor_team.id === teamId);
  }

  const params = new URLSearchParams({
    "team_ids[]": String(teamId),
    start_date: startDate,
    end_date: endDate,
    per_page: "30",
  });
  const { data } = await request<ListResponse<Game>>("/games", params);
  return data;
}

// GET /players?cursor=... — tous les joueurs, actifs et retraités, 25 par page.
// next_cursor indique où commence la page suivante (absent sur la dernière).
export async function getPlayers(cursor: number): Promise<{ players: Player[]; nextCursor?: number }> {
  "use cache: remote";
  cacheLife("days");
  if (!API_KEY) return { players: mockPlayers };

  const params = new URLSearchParams({ per_page: "25" });
  if (cursor > 0) params.set("cursor", String(cursor));
  const { data, meta } = await request<ListResponse<Player>>("/players", params);
  return { players: data, nextCursor: meta?.next_cursor };
}

// GET /players?search=...
export async function searchPlayers(query: string): Promise<Player[]> {
  "use cache: remote";
  cacheLife("days");
  const q = query.toLowerCase();
  const matches = (p: Player) => `${p.first_name} ${p.last_name}`.toLowerCase().includes(q);
  if (!API_KEY) return mockPlayers.filter(matches);

  // L'API cherche dans le prénom OU le nom : pour "LeBron James", on cherche "James"
  // puis on garde les joueurs dont le nom complet correspond.
  const lastWord = query.split(/\s+/).pop() ?? query;
  const params = new URLSearchParams({ search: lastWord, per_page: "100" });
  const { data } = await request<ListResponse<Player>>("/players", params);
  return data.filter(matches).slice(0, 25);
}
