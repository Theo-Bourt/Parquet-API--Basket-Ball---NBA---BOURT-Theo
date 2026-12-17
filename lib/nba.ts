// Couche de service : les pages appellent ces fonctions sans connaître l'API.
// Étape 1 : données simulées, avec la même signature que les futures fonctions réelles.
import { mockGames, mockPlayers, mockTeams } from "./mock";
import type { Game, Player, Team } from "./types";

export async function getTeams(): Promise<Team[]> {
  return mockTeams;
}

export async function getTeam(id: number): Promise<Team | null> {
  return mockTeams.find((team) => team.id === id) ?? null;
}

export async function getGamesByDate(date: string): Promise<Game[]> {
  return mockGames(date);
}

export async function getTeamGames(teamId: number, startDate: string, endDate: string): Promise<Game[]> {
  return mockGames(startDate).filter(
    (game) => game.home_team.id === teamId || game.visitor_team.id === teamId,
  );
}

export async function searchPlayers(query: string): Promise<Player[]> {
  const q = query.toLowerCase();
  return mockPlayers.filter((p) => `${p.first_name} ${p.last_name}`.toLowerCase().includes(q));
}
