"use client";

import { useEffect, useRef, useState } from "react";
import { WHATSAPP_URL } from "@/lib/site";
import { GridVerticais, ReguaSecao } from "./Registro";

/**
 * Oferta em degraus — spec-sheet blocks (Longbow L4): número mono, nome na
 * voz da máquina, dor resolvida na voz humana, specs em mono, CTA.
 * Sem preços públicos (decisão do brief) — a conversa acontece no WhatsApp.
 */

type Degrau = {
  numero: string;
  nome: string;
  dor: string;
  specs: string[];
  cta: string;
  thumb: string;
};

const DEGRAUS: Degrau[] = [
  {
    numero: "01",
    nome: "Presença Digital",
    dor: "Quem te acha no Google precisa decidir em segundos — hoje ele acha um link na bio.",
    specs: [
      "site próprio no seu domínio",
      "agendamento direto no WhatsApp",
      "Google Business alinhado",
      "pronto em dias, não meses",
    ],
    cta: "Ver minha prévia grátis",
    thumb: "/assets/texture-silk.jpg",
  },
  {
    numero: "02",
    nome: "Sistema sob medida",
    dor: "Agenda, cobrança e confirmação rodando sozinhas — do jeito que a SUA operação funciona.",
    specs: [
      "agendamento online com confirmação",
      "cobrança recorrente sem planilha",
      "automação de WhatsApp",
      "o que o SaaS genérico não cobre",
    ],
    cta: "Conversar sobre meu fluxo",
    thumb: "/assets/arc-ink.jpg",
  },
  {
    numero: "03",
    nome: "Manutenção & evolução",
    dor: "Sistema vivo: quem construiu segue por perto, ajustando conforme o negócio cresce.",
    specs: [
      "suporte direto com o Carlos",
      "melhorias todo mês",
      "monitoramento contínuo",
      "sem fidelidade",
    ],
    cta: "Como funciona",
    thumb: "/assets/hero-form.jpg",
  },
];

export function Oferta() {
  const ref = useRef<HTMLDivElement>(null);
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
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="relative bg-night text-paper">
      <div className="relative mx-auto max-w-7xl px-5 pt-4 pb-20 md:px-10 md:pb-28">
        <ReguaSecao className="mb-14 md:mb-20" />
        <GridVerticais />

        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="microlabel">[ 02 — o que eu construo ]</p>
            <h2 className="font-display mt-5 text-[clamp(2rem,4.6vw,3.6rem)] leading-[1.0] font-bold tracking-[-0.02em] uppercase">
              Comece pequeno.
            </h2>
            <p className="font-serif mt-2 text-[clamp(1.2rem,2.4vw,1.7rem)] font-light text-paper/80 italic">
              — cresça quando fizer sentido.
            </p>
          </div>
          <p className="microlabel max-w-[280px] leading-relaxed">
            [ todo mundo entra pelo degrau 01 — e a prévia grátis é dele. você
            vê o site pronto antes de qualquer contrato ]
          </p>
        </div>

        <div ref={ref} className="mt-14 md:mt-20">
          {DEGRAUS.map((d, i) => (
            <a
              key={d.numero}
              href={WHATSAPP_URL}
              className="group relative block border-t border-paper/12 transition-colors duration-300 last:border-b hover:bg-panel"
              style={{
                opacity: visto ? 1 : 0,
                transform: visto ? "none" : "translateY(26px)",
                transition: `opacity 700ms cubic-bezier(0.22,1,0.36,1) ${i * 140}ms, transform 700ms cubic-bezier(0.22,1,0.36,1) ${i * 140}ms, background-color 300ms ease`,
              }}
            >
              <div className="grid gap-6 px-2 py-9 md:py-12 lg:grid-cols-12 lg:items-center lg:gap-8">
                {/* número + degrau */}
                <div className="lg:col-span-2">
                  <p className="font-display text-[2.4rem] leading-none font-bold text-paper/25 transition-colors duration-300 group-hover:text-lime">
                    {d.numero}
                  </p>
                  <p className="microlabel mt-2">degrau {d.numero}</p>
                </div>

                {/* nome + dor */}
                <div className="lg:col-span-5">
                  <h3 className="font-display text-[1.5rem] leading-tight font-bold tracking-[-0.01em] uppercase md:text-[1.8rem]">
                    {d.nome}
                  </h3>
                  <p className="font-serif mt-2.5 max-w-[26rem] text-[1.02rem] leading-relaxed font-light text-paper/65 italic">
                    {d.dor}
                  </p>
                </div>

                {/* specs mono */}
                <ul className="space-y-2 lg:col-span-3">
                  {d.specs.map((s) => (
                    <li key={s} className="font-mono flex items-start gap-2.5 text-[11px] tracking-wide text-paper/60 uppercase">
                      <span aria-hidden className="mt-[3px] inline-block h-1 w-1 shrink-0 bg-lime/70" />
                      {s}
                    </li>
                  ))}
                </ul>

                {/* thumb + cta */}
                <div className="flex items-center gap-5 lg:col-span-2 lg:flex-col lg:items-end">
                  <div className="hidden h-[72px] w-[92px] shrink-0 overflow-hidden rounded-[4px] border border-paper/10 opacity-70 transition-all duration-300 group-hover:opacity-100 md:block">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={d.thumb} alt="" className="h-full w-full object-cover" />
                  </div>
                  <span className="font-mono flex items-center gap-2 text-[11.5px] font-medium tracking-wide whitespace-nowrap text-paper/80 uppercase transition-colors duration-300 group-hover:text-lime">
                    {d.cta} <span aria-hidden>+</span>
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <p className="microlabel mt-8 text-paper/40">
          [ valores conversados no whatsapp — cada operação é um projeto diferente ]
        </p>
      </div>
    </section>
  );
}
