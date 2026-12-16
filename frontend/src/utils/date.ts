// Unités de la plus grande à la plus petite, avec leur durée en secondes.
const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 60 * 60 * 24 * 365],
  ["month", 60 * 60 * 24 * 30],
  ["week", 60 * 60 * 24 * 7],
  ["day", 60 * 60 * 24],
  ["hour", 60 * 60],
  ["minute", 60],
];

// Créé une seule fois : inutile de le recréer à chaque appel.
// numeric: "auto" donne « hier » plutôt que « il y a 1 jour ».
const rtf = new Intl.RelativeTimeFormat("fr", { numeric: "auto" });

/**
 * Date relative : « il y a 2 heures », « hier », « il y a 3 jours ».
 * Fonction pure : `now` est un paramètre, même entrée → même sortie.
 */
export function formatRelativeTime(iso: string, now: Date = new Date()): string {
  const diffSeconds = (new Date(iso).getTime() - now.getTime()) / 1000;

  for (const [unit, seconds] of UNITS) {
    if (Math.abs(diffSeconds) >= seconds) {
      return rtf.format(Math.round(diffSeconds / seconds), unit);
    }
  }
  return "à l'instant";
}

/** Date complète pour l'infobulle : « 14/12/2026 09:30 ». */
export function formatFullDate(iso: string): string {
  return new Date(iso).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });
}
