"use client";

import { useEffect, type RefObject } from "react";

/**
 * Panel przykleja się do góry okna tylko wtedy, gdy cały się w nim mieści.
 * Jeśli jest wyższy niż okno, zostaje w zwykłym przepływie strony i przewija
 * się razem z nią, zamiast dostawać własny pasek przewijania.
 */
export function useStickyPanel(ref: RefObject<HTMLElement | null>, offsetTop: number) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const update = () => {
      const fits = element.offsetHeight + offsetTop + 16 <= window.innerHeight;
      element.classList.toggle("is-sticky", fits);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [ref, offsetTop]);
}
