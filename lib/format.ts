// Petites fonctions de mise en forme (dates, mesures).

// Date du jour côté américain : les matchs NBA sont datés à l'heure de New York.
export function todayInNewYork(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date());
}

// Décale une date "AAAA-MM-JJ" d'un certain nombre de jours.
export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function isValidDate(value: string | undefined): value is string {
  return !!value && /^\d{4}-\d{2}-\d{2}$/.test(value) && !isNaN(Date.parse(value));
}

// "2025-01-15" -> "mercredi 15 janvier 2025"
export function formatLongDate(date: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

// "2025-01-15" -> "15 janv."
export function formatShortDate(date: string): string {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", timeZone: "UTC" }).format(
    new Date(`${date}T12:00:00Z`),
  );
}

// Le champ status vaut "Final", une date ISO (match à venir) ou la période en cours.
export function formatStatus(status: string): string {
  if (status === "Final") return "Terminé";
  if (status.includes("T") && !isNaN(Date.parse(status))) {
    // Un match du soir à New York se joue souvent le lendemain à Paris : on affiche aussi le jour
    const time = new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Paris",
    }).format(new Date(status));
    return `${time} (heure de Paris)`;
  }
  return `En cours · ${status}`;
}

// "6-9" (pieds-pouces) -> "2,06 m"
export function heightInMeters(height: string | null): string {
  if (!height) return "—";
  const [feet, inches] = height.split("-").map(Number);
  if (isNaN(feet)) return "—";
  const meters = (feet * 30.48 + (inches || 0) * 2.54) / 100;
  return `${meters.toFixed(2).replace(".", ",")} m`;
}

// "250" (livres) -> "113 kg"
export function weightInKg(weight: string | null): string {
  if (!weight) return "—";
  const kg = Math.round(Number(weight) * 0.4536);
  return isNaN(kg) ? "—" : `${kg} kg`;
}
