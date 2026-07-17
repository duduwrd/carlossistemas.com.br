"use client";

import { useEffect, useRef, useState } from "react";
import { GridVerticais, ReguaSecao } from "./Registro";

type Palavra = { t: string; accent?: boolean; marca?: boolean };

const PALAVRAS: Palavra[] = [
  { t: "Seu" },
  { t: "cliente" },
  { t: "decide" },
  { t: "no", accent: true },
  { t: "WhatsApp", accent: true },
  { t: "e", accent: true },
  { t: "no", accent: true },
  { t: "Google.", accent: true },
  { t: "Enquanto" },
  { t: "isso," },
  { t: "muito" },
  { t: "negócio" },
  { t: "bom" },
  { t: "ainda" },
  { t: "atende" },
  { t: "por" },
  { t: "link na bio", marca: true },
  { t: "e" },
  { t: "caderno." },
];

const PROVAS = ["app na App Store", "app no Google Play", "EEFE — USP", "presencial em Pinda"];

/**
 * Statement — seção CLARA com reveal palavra-a-palavra no scroll (Wolverine W3)
 * + régua de registro no topo (Longbow L1).
 */
export function Statement() {
  const ref = useRef<HTMLHeadingElement>(null);
  const [visto, setVisto] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisto(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisto(true);
          obs.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="section-light">
      <section className="relative mx-auto max-w-7xl px-5 pt-4 pb-20 md:px-10 md:pb-28">
        <ReguaSecao className="mb-14 md:mb-20" />
        <GridVerticais />

        {/* arco escultural como objeto (desktop) */}
        <div aria-hidden className="absolute top-24 right-8 hidden w-[200px] rotate-2 xl:block">
          <div className="overflow-hidden rounded-[6px] border border-ink/10 shadow-[0_24px_60px_-28px_rgba(20,35,31,0.35)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/arc-ink.jpg" alt="" className="block h-[270px] w-full object-cover" />
          </div>
          <p className="microlabel mt-2 text-right">[ estrutura própria ]</p>
        </div>

        <p className="microlabel">[ 01 — por quê ]</p>
        <h2
          ref={ref}
          className="font-serif mt-6 max-w-[30rem] text-[clamp(1.9rem,4vw,3.3rem)] leading-[1.14] font-medium lg:max-w-[50rem]"
        >
          {PALAVRAS.map((p, i) => (
            <span
              key={i}
              className={`mr-[0.26em] inline-block transition-all duration-500 ease-out ${
                p.accent ? "text-accent italic" : ""
              } ${p.marca ? "relative" : ""}`}
              style={{
                opacity: visto ? 1 : 0.1,
                transform: visto ? "none" : "translateY(8px)",
                transitionDelay: `${i * 45}ms`,
              }}
            >
              {p.marca && (
                <span
                  aria-hidden
                  className="absolute inset-x-[-2px] bottom-[0.06em] -z-10 h-[0.38em] -rotate-1 bg-sand"
                />
              )}
              {p.t}
            </span>
          ))}
        </h2>

        <div className="mt-10 flex flex-wrap items-center gap-2.5">
          {PROVAS.map((p) => (
            <span
              key={p}
              className="font-mono flex items-center gap-2 rounded-[3px] border border-ink/20 px-3.5 py-2 text-[10.5px] font-medium tracking-wide text-ink/80 uppercase"
            >
              <span aria-hidden className="text-[9px] text-accent">
                ✦
              </span>
              {p}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
