// Données simulées, copiées d'après des réponses réelles de l'API.
// Utilisées pendant le développement et quand aucune clé d'API n'est configurée.
import type { Game, Player, Team } from "./types";

function team(
  id: number,
  abbreviation: string,
  city: string,
  name: string,
  conference: string,
  division: string,
): Team {
  return { id, abbreviation, city, name, full_name: `${city} ${name}`, conference, division };
}

export const mockTeams: Team[] = [
  team(1, "ATL", "Atlanta", "Hawks", "East", "Southeast"),
  team(2, "BOS", "Boston", "Celtics", "East", "Atlantic"),
  team(3, "BKN", "Brooklyn", "Nets", "East", "Atlantic"),
  team(4, "CHA", "Charlotte", "Hornets", "East", "Southeast"),
  team(5, "CHI", "Chicago", "Bulls", "East", "Central"),
  team(6, "CLE", "Cleveland", "Cavaliers", "East", "Central"),
  team(7, "DAL", "Dallas", "Mavericks", "West", "Southwest"),
  team(8, "DEN", "Denver", "Nuggets", "West", "Northwest"),
  team(9, "DET", "Detroit", "Pistons", "East", "Central"),
  team(10, "GSW", "Golden State", "Warriors", "West", "Pacific"),
  team(11, "HOU", "Houston", "Rockets", "West", "Southwest"),
  team(12, "IND", "Indiana", "Pacers", "East", "Central"),
  team(13, "LAC", "LA", "Clippers", "West", "Pacific"),
  team(14, "LAL", "Los Angeles", "Lakers", "West", "Pacific"),
  team(15, "MEM", "Memphis", "Grizzlies", "West", "Southwest"),
  team(16, "MIA", "Miami", "Heat", "East", "Southeast"),
  team(17, "MIL", "Milwaukee", "Bucks", "East", "Central"),
  team(18, "MIN", "Minnesota", "Timberwolves", "West", "Northwest"),
  team(19, "NOP", "New Orleans", "Pelicans", "West", "Southwest"),
  team(20, "NYK", "New York", "Knicks", "East", "Atlantic"),
  team(21, "OKC", "Oklahoma City", "Thunder", "West", "Northwest"),
  team(22, "ORL", "Orlando", "Magic", "East", "Southeast"),
  team(23, "PHI", "Philadelphia", "76ers", "East", "Atlantic"),
  team(24, "PHX", "Phoenix", "Suns", "West", "Pacific"),
  team(25, "POR", "Portland", "Trail Blazers", "West", "Northwest"),
  team(26, "SAC", "Sacramento", "Kings", "West", "Pacific"),
  team(27, "SAS", "San Antonio", "Spurs", "West", "Southwest"),
  team(28, "TOR", "Toronto", "Raptors", "East", "Atlantic"),
  team(29, "UTA", "Utah", "Jazz", "West", "Northwest"),
  team(30, "WAS", "Washington", "Wizards", "East", "Southeast"),
];

const t = (id: number) => mockTeams[id - 1];

export const mockPlayers: Player[] = [
  {
    id: 237, first_name: "LeBron", last_name: "James", position: "F", height: "6-9", weight: "250",
    jersey_number: "23", college: "St. Vincent-St. Mary HS (OH)", country: "USA", draft_year: 2003, team: t(14),
  },
  {
    id: 115, first_name: "Stephen", last_name: "Curry", position: "G", height: "6-2", weight: "185",
    jersey_number: "30", college: "Davidson", country: "USA", draft_year: 2009, team: t(10),
  },
  {
    id: 56677866, first_name: "Victor", last_name: "Wembanyama", position: "C", height: "7-4", weight: "235",
    jersey_number: "1", college: null, country: "France", draft_year: 2023, team: t(27),
  },
  {
    id: 246, first_name: "Nikola", last_name: "Jokic", position: "C", height: "6-11", weight: "284",
    jersey_number: "15", college: null, country: "Serbia", draft_year: 2014, team: t(8),
  },
  {
    id: 666786, first_name: "Rudy", last_name: "Gobert", position: "C", height: "7-1", weight: "258",
    jersey_number: "27", college: null, country: "France", draft_year: 2013, team: t(18),
  },
];

function game(
  id: number,
  date: string,
  home: number,
  visitor: number,
  homeScore: number,
  visitorScore: number,
  status = "Final",
): Game {
  return {
    id, date, season: 2026, status, period: status === "Final" ? 4 : 0, postseason: false,
    home_team_score: homeScore, visitor_team_score: visitorScore,
    home_team: t(home), visitor_team: t(visitor),
  };
}

export function mockGames(date: string): Game[] {
  return [
    game(1, date, 2, 20, 112, 104),
    game(2, date, 14, 10, 118, 121),
    game(3, date, 27, 8, 109, 102),
    game(4, date, 16, 23, 97, 101),
    game(5, date, 21, 7, 0, 0, `${date}T00:30:00Z`),
    game(6, date, 6, 17, 0, 0, `${date}T01:00:00Z`),
  ];
}
