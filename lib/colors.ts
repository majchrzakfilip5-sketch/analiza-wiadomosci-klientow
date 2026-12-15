import type { CategoryId } from "@/lib/sources/types";

/**
 * Kolory kategorii na wykresie przyczyn w czasie: jedna stonowana gama zamiast
 * sześciu nasyconych barw. Trzy odcienie akcentu i trzy szarości, ułożone tak,
 * żeby sąsiednie warstwy słupka wyraźnie różniły się jasnością.
 */
export const CATEGORY_COLORS: Record<CategoryId, string> = {
  uszkodzenie_transport: "#7ea6d6",
  rozmiar: "#3f5f86",
  status_przesylki: "#b9cce4",
  parametry: "#5d636a",
  jakosc_reklamacja: "#9ca3aa",
  inne: "#3a3f44",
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
