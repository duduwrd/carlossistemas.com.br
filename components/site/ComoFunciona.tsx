"use client";

import { useEffect, useRef, useState } from "react";
import { WHATSAPP_URL } from "@/lib/site";
import { GridVerticais, ReguaSecao } from "./Registro";

/**
 * Como funciona — 3 passos com trilho que se desenha conforme o scroll
 * (ref 3 + brief de motion). Seção CLARA: a voz humana do processo.
 * O mecanismo demo-first é o herói: prévia grátis antes de contrato.
 */

type Passo = {
  numero: string;
  titulo: string;
  corpo: string;
  aparte: string; // nota mono — o detalhe que constrói confiança
};

const PASSOS: Passo[] = [
  {
    numero: "01",
    titulo: "Você chama no WhatsApp",
    corpo:
      "Me conta o que você tem hoje e o que trava a sua operação — agenda, cobrança, site, tudo. Quinze minutos de conversa, sem formulário.",
    aparte: "[ pode ser áudio, do jeito que sair ]",
  },
  {
    numero: "02",
    titulo: "Eu monto a prévia do seu site",
    corpo:
      "Em poucos dias você recebe um link com uma prévia real: sua marca, seus horários, suas avaliações do Google. Feita à mão para o seu negócio.",
    aparte: "[ custo até aqui: R$ 0 ]",
  },
  {
    numero: "03",
    titulo: "Você aprova — e só então a gente fecha",
    corpo:
      "Gostou? Vai ao ar no seu domínio. Não gostou? Sem custo e sem mágoa. E se o que você usa hoje já resolve, eu mesmo digo.",
    aparte: "[ sem contrato até você ver o resultado ]",
  },
];

export function ComoFunciona() {
  const trilhoRef = useRef<HTMLDivElement>(null);
  const [progresso, setProgresso] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgresso(1);
      return;
    }
    let raf = 0;
    const calcular = () => {
      const el = trilhoRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // começa a desenhar quando o trilho entra a 78% da tela; completa
      // quando o fim do trilho passa de 55% da tela
      const p = (vh * 0.78 - r.top) / (r.height + vh * 0.23);
      setProgresso(Math.max(0, Math.min(1, p)));
    };
    const aoRolar = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(calcular);
    };
    calcular();
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRolar);
    };
  }, []);

  return (
    <div className="section-light">
      <section
        id="como-funciona"
        className="relative mx-auto max-w-7xl scroll-mt-24 px-5 pt-4 pb-20 md:px-10 md:pb-28"
      >
        <ReguaSecao className="mb-14 md:mb-20" />
        <GridVerticais />

        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          {/* Coluna-título (sticky no desktop) */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="microlabel">[ 03 — como funciona ]</p>
            <h2 className="font-display mt-5 text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.0] font-bold tracking-[-0.02em] uppercase">
              Do oi no WhatsApp ao site no ar
            </h2>
            <p className="font-serif mt-3 text-[clamp(1.15rem,2.2vw,1.55rem)] font-light text-ink/70 italic">
              — com o risco inteiro do meu lado.
            </p>
            <a href={WHATSAPP_URL} className="btn btn-primary mt-9">
              Começar pelo passo 01
              <svg width="15" height="10" viewBox="0 0 15 10" fill="none" aria-hidden>
                <path
                  d="M1 5h12m0 0L9.5 1.5M13 5 9.5 8.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          {/* Trilho + passos */}
          <div ref={trilhoRef} className="relative pl-10 md:pl-14">
            {/* trilho: fundo + progresso desenhado */}
            <div aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-ink/12 md:left-[9px]" />
            <div
              aria-hidden
              className="absolute top-2 left-[7px] w-px bg-accent md:left-[9px]"
              style={{ height: `calc(${progresso} * (100% - 16px))` }}
            />

            <ol className="space-y-16 md:space-y-20">
              {PASSOS.map((p, i) => {
                const ativo = progresso >= i / 3 + 0.09;
                return (
                  <li key={p.numero} className="relative">
                    {/* nó do trilho */}
                    <span
                      aria-hidden
                      className="absolute top-[6px] -left-10 flex h-[15px] w-[15px] items-center justify-center md:-left-14"
                    >
                      <span
                        className={`h-[15px] w-[15px] rounded-full border-2 transition-all duration-500 ${
                          ativo ? "scale-100 border-accent bg-accent" : "scale-75 border-ink/25 bg-paper"
                        }`}
                      />
                    </span>

                    <div
                      className="transition-all duration-600 ease-out"
                      style={{
                        opacity: ativo ? 1 : 0.25,
                        transform: ativo ? "none" : "translateY(10px)",
                      }}
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-display text-[1.9rem] leading-none font-bold transition-colors duration-500 ${
                            ativo ? "text-accent" : "text-ink/25"
                          }`}
                        >
                          {p.numero}
                        </span>
                        <h3 className="font-display text-[1.35rem] leading-tight font-bold tracking-[-0.01em] uppercase md:text-[1.6rem]">
                          {p.titulo}
                        </h3>
                      </div>
                      <p className="mt-3 max-w-[30rem] text-[1.02rem] leading-relaxed text-ink/70">
                        {p.corpo}
                      </p>
                      <p className="microlabel mt-3.5 !text-accent/80">{p.aparte}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
