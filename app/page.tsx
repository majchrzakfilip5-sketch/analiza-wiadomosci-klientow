"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { BarRows } from "@/components/charts/BarRows";
import { CategoryMark } from "@/components/CategoryMark";
import { useData } from "@/components/DataProvider";
import { HowItWorks, DataNote } from "@/components/HowItWorks";
import { RecommendationBlock } from "@/components/RecommendationBlock";
import { SegmentedBar } from "@/components/SegmentedBar";
import { buildProductRows, formatDate, formatPercent } from "@/lib/analytics";
import { DEPARTMENT_LABELS, categoryLabel, channelLabel } from "@/lib/categories";
import { causeColor } from "@/lib/colors";
import { useStickyPanel } from "@/components/useStickyPanel";

export default function ProductsToFixPage() {
  const { messages, insights, addedCount } = useData();
  const rows = useMemo(() => buildProductRows(messages, insights), [messages, insights]);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const shouldScroll = useRef(false);
  useStickyPanel(detailRef, 82);

  const selected = rows.find((row) => row.product.id === selectedId) ?? rows[0] ?? null;

  useEffect(() => {
    if (!shouldScroll.current) return;
    shouldScroll.current = false;
    const panel = detailRef.current;
    if (!panel) return;
    // Na wąskim ekranie panel jest pod rankingiem. Na szerokim, gdy nie mieści się
    // w oknie i nie jest przyklejony, mógł zostać nad widocznym obszarem.
    const narrow = window.matchMedia("(max-width: 1040px)").matches;
    const hiddenAbove = !panel.classList.contains("is-sticky") && panel.getBoundingClientRect().top < 0;
    if (narrow || hiddenAbove) {
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [selectedId]);

  const avoidableTotal = rows.reduce((sum, row) => sum + row.avoidable, 0);
  const topThree = rows.slice(0, 3);
  const topThreeShare =
    messages.length > 0
      ? topThree.reduce((sum, row) => sum + row.total, 0) / messages.length
      : 0;

  const samples = useMemo(() => {
    if (!selected) return [];
    const mainCause = selected.main?.category;
    return messages
      .filter((message) => message.product.id === selected.product.id)
      .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
      .sort((a, b) => Number(b.category === mainCause) - Number(a.category === mainCause))
      .slice(0, 2);
  }, [messages, selected]);

  function select(id: string) {
    shouldScroll.current = true;
    setSelectedId(id);
  }

  return (
    <>
      <div className="home">
        <div className="home__main">
          <section className="intro">
            <h2 className="intro__title">Które produkty generują najwięcej wiadomości</h2>
            <p className="intro__sub">
              Ranking produktów według liczby pytań i reklamacji z ostatnich trzech miesięcy. Przy
              każdym produkcie: z jakiego powodu klienci piszą i co poprawić, żeby pisali rzadziej.
            </p>
            <dl className="stats">
              <div className="stats__item">
                <dt>Wiadomości</dt>
                <dd>
                  {messages.length}
                  <span className="stats__aside">z 3 miesięcy</span>
                </dd>
              </div>
              <div className="stats__item">
                <dt>Produkty</dt>
                <dd>
                  {rows.length}
                  <span className="stats__aside">z wiadomościami</span>
                </dd>
              </div>
              <div className="stats__item">
                <dt>Do uniknięcia</dt>
                <dd>
                  {avoidableTotal}
                  <span className="stats__aside">
                    {formatPercent(avoidableTotal / Math.max(1, messages.length))} wszystkich
                  </span>
                </dd>
              </div>
              <div
                className="stats__item"
                title="Udział trzech produktów z góry rankingu we wszystkich wiadomościach"
              >
                <dt>Top 3 produkty</dt>
                <dd>
                  {formatPercent(topThreeShare)}
                  <span className="stats__aside">wszystkich</span>
                </dd>
              </div>
            </dl>
          </section>

          <section className="section">
            <div className="section__head section__head--stack">
              <h2>Ranking produktów</h2>
              <div className="legend legend--compact">
                <span className="legend__item">
                  <span className="legend__swatch" style={{ background: causeColor(true) }} />
                  Główna przyczyna
                </span>
                <span className="legend__item">
                  <span className="legend__swatch" style={{ background: causeColor(false) }} />
                  Pozostałe przyczyny
                </span>
              </div>
            </div>

            <div className="rows-head">
              <span />
              <span>Produkt</span>
              <span>Przyczyny</span>
              <span title="Liczba wiadomości o produkcie">Wiad.</span>
              <span title="Szacunek wiadomości do uniknięcia po wdrożeniu rekomendacji">Do unik.</span>
            </div>
            <ol className="rows">
              {rows.map((row, index) => (
                <li key={row.product.id}>
                  <button
                    type="button"
                    className={`row${selected?.product.id === row.product.id ? " row--active" : ""}`}
                    onClick={() => select(row.product.id)}
                    aria-pressed={selected?.product.id === row.product.id}
                  >
                    <span className="row__rank">{index + 1}</span>
                    <span>
                      <span className="row__name">{row.product.name}</span>
                      <span className="row__cause">
                        {row.main
                          ? `${categoryLabel(row.main.category)} ${formatPercent(row.main.share)}`
                          : "brak danych"}
                      </span>
                    </span>
                    <span className="row__bar">
                      <SegmentedBar byCategory={row.byCategory} total={row.total} main={row.main?.category} />
                    </span>
                    <span className="row__count">{row.total}</span>
                    <span className="row__avoid">{row.avoidable || "0"}</span>
                  </button>
                </li>
              ))}
            </ol>
            {addedCount > 0 && (
              <p className="section__note" style={{ marginTop: 14 }}>
                Do bazy dopisano {addedCount} {addedCount === 1 ? "wiadomość" : "wiadomości"}{" "}
                w tej sesji.{" "}
                <Link href="/wiadomosci" className="accent">
                  Zobacz bazę
                </Link>
              </p>
            )}
          </section>

          <section className="section section--how">
            <HowItWorks />
            <DataNote />
          </section>
        </div>

        {selected && (
          <aside className="detail" ref={detailRef}>
            <p className="detail__name">{selected.product.name}</p>
            <p className="detail__meta">
              {DEPARTMENT_LABELS[selected.product.department]} · {selected.product.id}
            </p>

            <div className="detail__figures">
              <div>
                <span className="detail__figure-value">{selected.total}</span>
                <span className="detail__figure-label">wiadomości</span>
              </div>
              <div>
                <span className="detail__figure-value detail__figure-value--accent">
                  {selected.avoidable}
                </span>
                <span className="detail__figure-label">do uniknięcia</span>
              </div>
              <div>
                <span className="detail__figure-value">
                  {selected.main ? formatPercent(selected.main.share) : "0%"}
                </span>
                <span className="detail__figure-label">główna przyczyna</span>
              </div>
            </div>

            {selected.recommendation && (
              <RecommendationBlock row={selected} />
            )}

            <div className="detail__block">
              <span className="label">Rozkład przyczyn</span>
              <BarRows
                rows={selected.causes.map((cause) => ({
                  key: cause.category,
                  label: categoryLabel(cause.category),
                  value: cause.count,
                  share: cause.share,
                  color: causeColor(cause.category === selected.main?.category),
                }))}
              />
            </div>

            {samples.length > 0 && (
              <div className="detail__block">
                <span className="label">Przykładowe wiadomości</span>
                <div className="msg-list" style={{ marginTop: 10 }}>
                  {samples.map((message) => (
                    <article className="msg" key={message.id}>
                      <div className="msg__meta">
                        <span>{formatDate(message.date)}</span>
                        <span>{channelLabel(message.channel)}</span>
                        <CategoryMark category={message.category} />
                      </div>
                      <p className="msg__text">{message.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            )}

            <Link href={`/produkt/${selected.product.id}`} className="detail__link">
              Otwórz pełny widok produktu
            </Link>
          </aside>
        )}
      </div>
    </>
  );
}
