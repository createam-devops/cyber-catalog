"use client";

import { useEffect, useRef } from "react";

/** Movimientos que siguen solos en reposo y se aceleran con el cursor encima. */
const AMBIENT = ["iso-spin", "iso-stripes", "iso-flow"];

/**
 * Mueve un objeto 3D: en reposo flota apenas (CSS) y al pasar el cursor sobre él,
 * o sobre la tarjeta que lo contiene, se desarma. En pantallas táctiles, donde no
 * hay cursor, se desarma al pasar por el centro de la pantalla. Fuera de pantalla
 * se pausa, para no gastar batería.
 */
export default function IsoStage({ label, className = "", children }: { label?: string; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const travels = Array.from(el.querySelectorAll(".iso-travel"));
    const isOpen = () => el.hasAttribute("data-iso-open");
    const setOpen = (open: boolean) => {
      if (open === isOpen()) return;
      el.toggleAttribute("data-iso-open", open);
      if (open) travels.forEach((t) => t.setAttribute("data-iso-go", ""));
      el.getAnimations({ subtree: true }).forEach((a) => {
        if (a instanceof CSSAnimation && AMBIENT.includes(a.animationName)) a.updatePlaybackRate(open ? 3 : 1);
      });
    };
    // El producto termina su viaje antes de quedarse quieto, para que no salte.
    const endTravel = (e: AnimationEvent) => {
      if (e.animationName === "iso-travel" && !isOpen()) (e.target as Element).removeAttribute("data-iso-go");
    };
    el.addEventListener("animationiteration", endTravel);

    const visible = new IntersectionObserver(([entry]) => el.style.setProperty("--iso-state", entry.isIntersecting ? "running" : "paused"));
    visible.observe(el);

    const trigger = el.closest<HTMLElement>(".group") ?? el;
    const enter = () => setOpen(true);
    const leave = () => setOpen(false);
    let centered: IntersectionObserver | undefined;
    if (window.matchMedia("(hover: hover)").matches) {
      trigger.addEventListener("pointerenter", enter);
      trigger.addEventListener("pointerleave", leave);
    } else {
      centered = new IntersectionObserver(([entry]) => setOpen(entry.isIntersecting), { rootMargin: "-42% 0px -42% 0px" });
      centered.observe(el);
    }
    return () => {
      visible.disconnect();
      centered?.disconnect();
      el.removeEventListener("animationiteration", endTravel);
      trigger.removeEventListener("pointerenter", enter);
      trigger.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <div ref={ref} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={`iso-stage ${className}`}>
      {children}
    </div>
  );
}
