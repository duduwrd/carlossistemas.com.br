"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Slider antes/depois — a peça-assinatura do hero (site-brief.md).
 * Esquerda: presença digital precária (link na bio). Direita: o site do
 * Studio Sereno — design fornecido pelo operador ("Studio Sereno/index.html"),
 * miniaturizado para o painel retrato do slider (nav condensada, foto em
 * recorte retrato, tipografia em escala — decisões acordadas em 2026-07-15).
 * Arrastável por toque e mouse; teclado via role="slider".
 * Negócio FICTÍCIO de exemplo — nunca usar nome real aqui.
 */

// Paleta do design do operador (Studio Sereno/css/styles.css)
const S = {
  cream: "#f3ece3",
  sand: "#e0c9ae",
  tan: "#c9a071",
  terracotta: "#b07b4f",
  ink: "#3d3128",
  whiteSoft: "#faf6f0",
  accent: "#9a6238",
};

// Repouso fixo à esquerda: o design do "depois" domina a composição inteira;
// a fatia do linktree "antes" fica só como convite ao arrasto.
const REPOUSO = 8;

export function BeforeAfterSlider() {
  const [pct, setPct] = useState(REPOUSO);
  const [dragging, setDragging] = useState(false);
  const [nudged, setNudged] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Nudge de intro: sinaliza que é arrastável (uma vez, sem reduced-motion)
  useEffect(() => {
    if (reduced || nudged) return;
    const t1 = setTimeout(() => setPct(REPOUSO + 24), 900);
    const t2 = setTimeout(() => {
      setPct(REPOUSO);
      setNudged(true);
    }, 1900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [reduced, nudged]);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPct(Math.min(94, Math.max(6, next)));
  }, []);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      setNudged(true);
      setDragging(true);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    },
    [updateFromClientX],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    },
    [dragging, updateFromClientX],
  );

  const onPointerUp = useCallback(() => setDragging(false), []);

  const onKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      setNudged(true);
      setPct((p) => Math.max(6, p - 5));
    } else if (e.key === "ArrowRight") {
      setNudged(true);
      setPct((p) => Math.min(94, p + 5));
    }
  }, []);

  const transition = dragging ? "none" : "clip-path 550ms cubic-bezier(0.22,1,0.36,1), left 550ms cubic-bezier(0.22,1,0.36,1)";

  return (
    <div className="w-full">
      <div
        ref={containerRef}
        className="relative aspect-[4/5] w-full cursor-ew-resize overflow-hidden rounded-[6px] border border-paper/15 bg-white shadow-[0_50px_120px_-40px_rgba(0,0,0,0.85)] sm:aspect-[7/8] lg:aspect-[4/5]"
        style={{ touchAction: "pan-y" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {/* Barra de navegador */}
        <div className="absolute inset-x-0 top-0 z-20 flex h-9 items-center gap-2 border-b border-ink/10 bg-paper px-3.5">
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="mx-auto flex items-center gap-1.5 rounded-[3px] bg-sand/60 px-3 py-0.5 text-[10px] tracking-wide text-ink/50">
            <svg width="8" height="9" viewBox="0 0 8 9" fill="none" aria-hidden>
              <rect x="1" y="4" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1" />
              <path d="M2.5 4V2.75a1.5 1.5 0 0 1 3 0V4" stroke="currentColor" strokeWidth="1" />
            </svg>
            studiosereno.com.br
          </span>
        </div>

        {/* ANTES — link na bio precário, ancorado à ESQUERDA:
            mesmo com o repouso a 8%, o fragmento (margem + avatar) convida. */}
        <div className="absolute inset-0 top-9 bg-[#f2f3f5]">
          <div className="flex h-full w-full max-w-[250px] flex-col items-start gap-2.5 overflow-hidden pt-8 pl-5 font-sans">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#c9ced6] to-[#9aa3af] text-lg font-bold text-white">
              SS
            </div>
            <p className="text-[13px] font-semibold text-[#374151]">@studiosereno_pilates</p>
            <p className="-mt-1.5 text-[10.5px] text-[#6b7280]">
              Agende pelo direct 🙏 respondemos qnd der
            </p>
            <div className="mt-2 flex w-full flex-col gap-2">
              {["💬 Chama no WhatsApp", "📋 Tabela de preços (PDF)", "📍 Como chegar", "⭐ Avalie a gente"].map(
                (t) => (
                  <div
                    key={t}
                    className="w-full rounded-full border border-[#d3d7dd] bg-white py-2.5 text-center text-[11.5px] font-medium text-[#374151]"
                  >
                    {t}
                  </div>
                ),
              )}
            </div>
            <p className="mt-3 text-[9.5px] text-[#9ca3af]">link-na-bio.app/studiosereno</p>
            <p className="mt-6 text-[10px] text-[#b3b9c2]">resposta em até 2 dias 😅</p>
          </div>
        </div>

        {/* DEPOIS — o design do operador em miniatura */}
        <div
          className="absolute inset-0 top-9"
          style={{ clipPath: `inset(0 0 0 ${pct}%)`, transition, backgroundColor: S.cream }}
        >
          <div
            className="relative h-full overflow-hidden"
            style={{ color: S.ink, fontFamily: "var(--font-jost)" }}
          >
            {/* Blocos geométricos que emolduram a composição */}
            <div aria-hidden className="absolute top-0 left-0 h-[10%] w-[26%]" style={{ background: S.sand }} />
            <div
              aria-hidden
              className="absolute top-0 right-0 hidden h-[58%] w-[9%] opacity-55 sm:block"
              style={{ background: S.tan }}
            />
            <div
              aria-hidden
              className="absolute bottom-0 left-0 h-[9%] w-[32%] opacity-45"
              style={{ background: S.tan }}
            />

            {/* Moldura com a fotografia */}
            <div className="absolute inset-[8px] flex flex-col overflow-hidden shadow-[0_18px_36px_-18px_rgba(61,49,40,0.4)] sm:inset-[16px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/sereno-hero.webp"
                alt=""
                aria-hidden
                className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
              />
              {/* Gradiente de leitura: vertical no mobile, 97° no desktop (CSS do design) */}
              <div
                aria-hidden
                className="absolute inset-0 sm:hidden"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(243,236,227,.82) 0%, rgba(243,236,227,.45) 55%, rgba(243,236,227,.15) 100%)",
                }}
              />
              <div
                aria-hidden
                className="absolute inset-0 hidden sm:block"
                style={{
                  background:
                    "linear-gradient(97deg, rgba(243,236,227,.9) 0%, rgba(243,236,227,.62) 42%, rgba(243,236,227,.25) 66%, rgba(243,236,227,0) 82%)",
                }}
              />

              {/* Nav (condensada como o breakpoint <900px do design) */}
              {/* pl maior que o repouso de 8%: a marca nunca fica atrás do divisor */}
              <div className="relative flex items-center justify-between pr-3 pl-8 pt-2.5 sm:pr-4 sm:pl-10 sm:pt-3">
                <span
                  className="text-[12px] tracking-[0.06em] sm:text-[14px]"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Studio
                  <em style={{ color: S.terracotta }}>Sereno</em>
                </span>
                <div className="hidden items-center gap-3 sm:flex">
                  {["início", "o studio", "aulas", "planos"].map((l) => (
                    <span key={l} className="text-[6.5px] tracking-[0.22em] uppercase">
                      {l}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="hidden text-[6.5px] tracking-[0.12em] sm:block">
                    +55 (00) 0000-0000
                  </span>
                  <span
                    className="border px-2 py-1 text-[6px] tracking-[0.22em] uppercase"
                    style={{ borderColor: S.ink }}
                  >
                    contato
                  </span>
                </div>
              </div>

              {/* Palavra vertical (lateral esquerda) */}
              <div
                aria-hidden
                className="absolute top-1/2 left-[7%] hidden -translate-y-1/2 flex-col items-center gap-2.5 sm:flex"
              >
                <span
                  className="text-[15px] tracking-[0.55em] uppercase"
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    writingMode: "vertical-rl",
                    transform: "rotate(180deg)",
                  }}
                >
                  Pilates
                </span>
                <span className="h-10 w-px opacity-50" style={{ background: S.ink }} />
              </div>

              {/* Conteúdo principal */}
              <div className="relative flex flex-1 flex-col justify-center pr-[7%] pb-[8%] pl-[15%] sm:pl-[23%]">
                <p className="text-[13px] leading-[1.35] font-light tracking-[0.18em] uppercase sm:text-[19px]">
                  Movimento é
                </p>
                <p
                  className="text-[15px] leading-[1.35] font-light tracking-[0.14em] uppercase sm:text-[22px]"
                  style={{
                    color: S.accent,
                    textShadow: "0 0 22px rgba(243,236,227,.9), 0 0 8px rgba(243,236,227,.6)",
                  }}
                >
                  Qualidade de vida
                </p>
                <p
                  className="mt-2.5 max-w-[230px] text-[6.5px] font-light tracking-[0.16em] uppercase opacity-85 sm:mt-3.5 sm:text-[7.5px]"
                  style={{ lineHeight: 2 }}
                >
                  Pilates clássico e contemporâneo em um espaço pensado para o seu
                  conforto e bem-estar. Turmas reduzidas, atenção individual.
                </p>
                <span
                  className="mt-3 w-fit px-4 py-1.5 text-[7px] font-medium tracking-[0.28em] uppercase sm:mt-4 sm:px-5 sm:py-2 sm:text-[7.5px]"
                  style={{ background: S.tan, color: S.whiteSoft }}
                >
                  Agende sua aula
                </span>
              </div>

              {/* Redes sociais */}
              <div
                aria-hidden
                className="absolute right-[6%] bottom-[8%] flex gap-2 opacity-75"
                style={{ color: S.ink }}
              >
                <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
                </svg>
                <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M14 8h2.5V5H14a4 4 0 0 0-4 4v2H7.5v3H10v7h3v-7h2.5l.5-3H13V9a1 1 0 0 1 1-1z" />
                </svg>
                <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3z" />
                  <path d="M8.8 9.2c.3-.8.9-.8 1.2-.3l.7 1.2c.2.4-.1.8-.4 1.1-.2.2.6 1.5 1.5 2.2.9.7 1.6.9 1.9.6.3-.3.7-.6 1.1-.3l1.1.8c.5.3.4 1-.4 1.3-2.8 1-7.6-3.8-6.7-6.6z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Divisor + alça */}
        <div
          className="absolute inset-y-0 z-30 w-[2px] -translate-x-1/2 bg-ink"
          style={{ left: `${pct}%`, transition }}
        >
          <button
            type="button"
            role="slider"
            aria-label="Comparar antes e depois"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pct)}
            onKeyDown={onKeyDown}
            className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-md focus:outline-2 focus:outline-offset-2 focus:outline-accent"
            style={{ touchAction: "none" }}
          >
            <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden>
              <path d="M5 1 1 5l4 4M13 1l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* Etiquetas ANTES / DEPOIS */}
        <span
          className="microlabel absolute bottom-3 left-3 z-20 rounded-[3px] bg-ink/80 px-2 py-1 !text-paper transition-opacity duration-300"
          style={{ opacity: pct > 18 ? 1 : 0 }}
        >
          Antes
        </span>
        <span
          className="microlabel absolute right-3 bottom-3 z-20 rounded-[3px] px-2 py-1 !text-[#faf6f0] transition-opacity duration-300"
          style={{ opacity: pct < 82 ? 1 : 0, background: S.terracotta }}
        >
          Depois
        </span>
      </div>

      <p className="microlabel mt-3 pl-1 text-left">
        [ arraste para comparar — exemplo ilustrativo, negócio fictício ]
      </p>
    </div>
  );
}
