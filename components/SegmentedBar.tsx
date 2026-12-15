import { causeColor } from "@/lib/colors";
import type { CategoryId } from "@/lib/sources/types";

/**
 * Jeden pasek podzielony na udziały przyczyn. Główna przyczyna idzie pierwsza
 * i jako jedyna ma kolor, pozostałe są szare, od największej do najmniejszej.
 */
export function SegmentedBar({
  byCategory,
  total,
  main,
}: {
  byCategory: Record<CategoryId, number>;
  total: number;
  main?: CategoryId;
}) {
  if (total <= 0) return <span className="segbar" />;

  const parts = (Object.keys(byCategory) as CategoryId[])
    .filter((category) => byCategory[category] > 0)
    .sort((a, b) => {
      if (a === main) return -1;
      if (b === main) return 1;
      return byCategory[b] - byCategory[a];
    });

  return (
    <span className="segbar" aria-hidden="true">
      {parts.map((category) => (
        <span
          key={category}
          className="segbar__part"
          style={{
            width: `${(byCategory[category] / total) * 100}%`,
            background: causeColor(category === main),
          }}
        />
      ))}
    </span>
  );
}
