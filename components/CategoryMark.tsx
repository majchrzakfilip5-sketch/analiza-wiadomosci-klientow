import { categoryLabel } from "@/lib/categories";
import type { CategoryId } from "@/lib/sources/types";

/** Nazwa przyczyny. Bez kolorowej kropki: kolor kategorii jest tylko na wykresie w czasie. */
export function CategoryMark({ category, label }: { category: CategoryId; label?: string }) {
  return <span className="cat-mark">{label ?? categoryLabel(category)}</span>;
}
