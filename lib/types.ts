// Types établis à partir des réponses de l'API balldontlie (v1).
// Seuls les champs utilisés dans l'application sont déclarés.

export interface Team {
  id: number;
  conference: string; // "East" | "West"
  division: string;
  city: string;
  name: string;
  full_name: string;
  abbreviation: string;
}

export interface Player {
  id: number;
  first_name: string;
  last_name: string;
  position: string;
  height: string | null; // en pieds-pouces, ex. "6-6"
  weight: string | null; // en livres
  jersey_number: string | null;
  college: string | null;
  country: string | null;
  draft_year: number | null;
  team: Team;
}

export interface Game {
  id: number;
  date: string; // "2025-01-15"
  season: number;
  // "Final", une date ISO si le match n'a pas commencé, ou la période en cours ("3rd Qtr")
  status: string;
  period: number;
  postseason: boolean;
  home_team_score: number;
  visitor_team_score: number;
  home_team: Team;
  visitor_team: Team;
}

// Format commun des réponses de liste
export interface ListResponse<T> {
  data: T[];
  meta?: {
    next_cursor?: number;
    per_page: number;
  };
}
