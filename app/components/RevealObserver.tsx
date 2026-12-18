"use client";

import { useEffect } from "react";

/**
 * Progressively reveals `[data-reveal]` elements once when scrolled into view.
 * Elements are visible by default in SSR HTML so content works without JS.
 */
export function RevealObserver() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    if (elements.length === 0) return;

    const viewportH = window.innerHeight;
    const toObserve: HTMLElement[] = [];

    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      if (rect.top > viewportH * 0.92) {
        el.classList.add("reveal-pending");
        toObserve.push(el);
      }
    }

    if (toObserve.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            target.classList.remove("reveal-pending");
            target.classList.add("reveal-visible");
            observer.unobserve(target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    for (const el of toObserve) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
