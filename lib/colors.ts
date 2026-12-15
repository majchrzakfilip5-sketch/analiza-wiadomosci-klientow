import type { CategoryId } from "@/lib/sources/types";

/**
 * Paleta kategorii dla ciemnego tła. Używana tylko tam, gdzie kategorie trzeba
 * od siebie odróżnić na jednym wykresie (przyczyny w czasie). Kolejność kolorów
 * jest sprawdzona pod kątem rozróżnialności, także przy zaburzeniach widzenia barw.
 */
export const CATEGORY_COLORS: Record<CategoryId, string> = {
  uszkodzenie_transport: "#c07a4c",
  rozmiar: "#4f9a84",
  status_przesylki: "#9277a8",
  parametry: "#b99550",
  jakosc_reklamacja: "#c0627a",
  inne: "#8d9a58",
};

export const SURFACE = "#16181a";
export const GRID = "#26292c";
export const AXIS_TEXT = "#83898f";
export const ACCENT = "#7ea6d6";

/** Główna przyczyna na paskach: jedyny kolor, reszta jest neutralna. */
export const MAIN_MARK = ACCENT;
/** Pozostałe przyczyny i serie bez własnej tożsamości. */
export const NEUTRAL_MARK = "#4c5157";
/** Pojedyncza seria bez podziału na przyczyny, np. kanały. */
export const SERIES_MARK = "#767d84";

/** Kolor paska przyczyny: główna w kolorze akcentu, pozostałe szare. */
export function causeColor(isMain: boolean): string {
  return isMain ? MAIN_MARK : NEUTRAL_MARK;
}
