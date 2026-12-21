"use client";

import { useEffect, useRef, useState } from "react";
import st from "./HomeStage.module.css";

const SLOW_AT = 3400;
const STOP_AT = 4800;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export function HomeStage({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<"static" | "pinned">("static");
  const [playable, setPlayable] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let pinned = false;
    let raf = 0;
    let smooth = 0;
    let settled = false;

    const runway = () => el.offsetHeight - (pin.current?.offsetHeight ?? innerHeight);
    const target = () => (runway() > 0 ? clamp(-el.getBoundingClientRect().top / runway()) : 0);

    function fits() {
      const header = parseFloat(getComputedStyle(el!).getPropertyValue("--header-h")) || 88;
      return [...el!.querySelectorAll<HTMLElement>("[data-fit]")].every((inner) => {
        const content = [...inner.children].reduce((sum, child) => sum + (child as HTMLElement).offsetHeight, 0);
        return content + header + 80 <= document.documentElement.clientHeight;
      });
    }

    function frame() {
      raf = 0;
      if (!pinned) return;
      const goal = target();
      smooth = settled ? smooth + (goal - smooth) * 0.16 : goal;
      settled = true;
      if (Math.abs(goal - smooth) < 0.0005) smooth = goal;
      el!.style.setProperty("--p", smooth.toFixed(4));
      el!.dataset.live = smooth < 0.24 ? "1" : "2";
      if (smooth !== goal) tick();
    }

    function tick() {
      if (!raf) raf = requestAnimationFrame(frame);
    }

    function evaluate() {
      const next = !reduce.matches && document.documentElement.clientHeight >= 520 && fits();
      if (next !== pinned) {
        pinned = next;
        settled = false;
        setMode(next ? "pinned" : "static");
        if (!next) {
          el!.style.removeProperty("--p");
          delete el!.dataset.live;
        }
      }
      tick();
    }

    function onFocus(event: FocusEvent) {
      if (!pinned) return;
      const beat = (event.target as Element).closest<HTMLElement>("[data-at]");
      if (!beat) return;
      const at = Number(beat.dataset.at);
      if (Math.abs(target() - at) < 0.04) return;
      scrollTo({ top: el!.getBoundingClientRect().top + scrollY + at * runway() });
    }

    evaluate();
    document.fonts?.ready.then(evaluate);
    addEventListener("scroll", tick, { passive: true });
    addEventListener("resize", evaluate);
    reduce.addEventListener("change", evaluate);
    el.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", tick);
      removeEventListener("resize", evaluate);
      reduce.removeEventListener("change", evaluate);
      el.removeEventListener("focusin", onFocus);
    };
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce.matches || saveData) return;

    v.muted = true;
    v.src = matchMedia("(max-width: 768px)").matches ? "/media/cliffs-1080.mp4" : "/media/cliffs-1600.mp4";
    let raf = 0;
    let startedAt = 0;

    function settle(now: number) {
      const elapsed = now - startedAt;
      if (elapsed >= STOP_AT) return v!.pause();
      if (elapsed > SLOW_AT) v!.playbackRate = Math.max(0.1, 1 - (elapsed - SLOW_AT) / (STOP_AT - SLOW_AT));
      raf = requestAnimationFrame(settle);
    }
    const onPlaying = () => {
      setPlayable(true);
      startedAt = performance.now();
      raf = requestAnimationFrame(settle);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      v.pause();
    };
    v.addEventListener("playing", onPlaying, { once: true });
    v.play().catch(() => {});
    reduce.addEventListener("change", stop);
    return () => {
      v.removeEventListener("playing", onPlaying);
      reduce.removeEventListener("change", stop);
      stop();
    };
  }, []);

  return (
    <section ref={root} className={st.stage} data-mode={mode}>
      <div ref={pin} className={st.pin}>
        <div className={st.plate} aria-hidden="true">
          <picture>
            <source media="(max-width: 768px)" srcSet="/media/cliffs-poster-m.jpg" />
            <img className={st.media} src="/media/cliffs-poster.jpg" alt="" />
          </picture>
          <video ref={video} className={`${st.media} ${st.video}`} data-ready={playable}
            muted playsInline preload="none" tabIndex={-1} />
          <div className={st.scrim} />
          <div className={st.shade} />
        </div>
        {children}
        <div className={st.progress} aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
