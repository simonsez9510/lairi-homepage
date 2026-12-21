"use client";

import { useEffect } from "react";

export function RevealOnScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const items = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.reveal = "in";
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -10% 0px" });
    for (const item of items) {
      if (item.getBoundingClientRect().top < innerHeight * 0.92) continue;
      item.dataset.reveal = "pending";
      observer.observe(item);
    }
    return () => {
      observer.disconnect();
      for (const item of items) item.dataset.reveal = "";
    };
  }, []);
  return null;
}
