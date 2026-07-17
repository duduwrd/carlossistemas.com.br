"use client";

import { WHATSAPP_URL } from "@/lib/site";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { FadeUp, RevealLines } from "./RevealText";

/** Estatísticas reais da operação — nunca inventar números. */
const STATS: Array<[string, string]> = [
  ["251", "negócios analisados na região"],
  ["10", "prévias na fila agora"],
  ["1", "app publicado nas lojas"],
];

export function Hero() {
  return (
    // Hero refatorado a partir de Hero.dc.html (claude.ai/design, 2026-07-16).
    // Linguagem própria — pílulas e raio generoso — contra o resto da página,
    // que ainda usa --radius-btn: 3px. Divergência aprovada pelo operador.
    <section
      className="relative w-full overflow-hidden font-sans"
      style={{
        background:
          "radial-gradient(120% 90% at 78% 8%, rgba(184,240,77,0.10), transparent 55%), radial-gradient(90% 70% at 0% 100%, rgba(184,240,77,0.05), transparent 60%), var(--color-hero-night)",
      }}
    >
      {/* Malha técnica, esmaecida nas bordas */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(244,241,232,0.028) 1px, transparent 1px), linear-gradient(90deg, rgba(244,241,232,0.028) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(80% 70% at 60% 30%, #000, transparent 85%)",
          WebkitMaskImage: "radial-gradient(80% 70% at 60% 30%, #000, transparent 85%)",
        }}
      />

      {/* lg:pt-44 abre a faixa entre o header fixo e o topo da moldura: é onde
          o cartão "prévia real" flutua, e com pt-36 ele esbarrava no botão do
          WhatsApp do header. */}
      <div className="relative mx-auto max-w-[1560px] px-6 pt-28 pb-24 md:px-12 md:pt-36 lg:px-[72px] lg:pt-44 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-[clamp(32px,4vw,72px)]">
          {/* Coluna de texto */}
          <div>
            <FadeUp delay={0.05}>
              <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-lime/35 bg-lime/6 px-4 py-2">
                <span aria-hidden className="blink-soft h-2 w-2 rounded-full bg-lime" />
                <span className="font-mono text-[11.5px] tracking-[0.06em] text-[#cdeb8f] uppercase">
                  prévia grátis · sem compromisso
                </span>
              </div>
            </FadeUp>

            {/* Teto de 4.25rem preserva a quebra em 3 linhas do design: a frase
                mais larga ("seu negócio pronto") mede 8.79em e a coluna trava em
                618px (max-w-1560 − padding − gap, × 0.46). Acima de ~70px ela
                quebra e o h1 vira 4 linhas. */}
            <h1 className="font-display text-[clamp(2.25rem,4.2vw,4.25rem)] leading-[0.96] font-semibold tracking-[-0.035em] text-hero-paper">
              <RevealLines
                delay={0.12}
                lines={[
                  <>Veja o site do</>,
                  <>
                    seu negócio{" "}
                    <span className="font-medium text-hero-paper/55 italic">pronto</span>
                  </>,
                  <>
                    <span className="text-lime">— antes de pagar.</span>
                  </>,
                ]}
              />
            </h1>

            <FadeUp delay={0.55}>
              <p className="mt-7 max-w-[490px] text-[clamp(1rem,1.15vw,1.15rem)] leading-[1.55] text-pretty text-hero-paper/66">
                Sites e sistemas sob medida para academias, estúdios e clínicas —
                feitos por quem é da área da saúde. Você aprova a prévia real antes
                de fechar qualquer coisa.
              </p>
            </FadeUp>

            <FadeUp delay={0.7}>
              <div className="mt-9 flex flex-wrap gap-3.5">
                <a
                  href={WHATSAPP_URL}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-lime px-6.5 py-4 font-display text-[0.97rem] font-semibold text-hero-night transition-[background-color,box-shadow] duration-150 hover:bg-[color-mix(in_srgb,var(--color-lime)_85%,white)] hover:shadow-[0_0_44px_-8px_rgba(184,240,77,0.55)]"
                >
                  Quero minha prévia grátis
                  <span aria-hidden className="font-mono">
                    →
                  </span>
                </a>
                <a
                  href="#como-funciona"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-hero-paper/16 bg-hero-paper/4 px-6.5 py-4 font-display text-[0.97rem] font-semibold text-hero-paper transition-colors duration-150 hover:border-hero-paper/40"
                >
                  Ver como funciona
                </a>
              </div>
            </FadeUp>

            {/* Números reais, na grade do design */}
            <FadeUp delay={0.85}>
              <div className="mt-12 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-hero-paper/8 bg-hero-paper/8">
                {STATS.map(([n, rotulo]) => (
                  <div key={rotulo} className="bg-hero-panel px-4.5 py-5">
                    <p className="font-display text-[1.875rem] leading-none font-semibold tracking-[-0.02em] text-hero-paper">
                      {n}
                      <span className="text-lime">.</span>
                    </p>
                    <p className="mt-1.5 font-mono text-[10.5px] leading-[1.4] tracking-[0.04em] text-hero-paper/50 uppercase">
                      {rotulo}
                    </p>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Objeto central — o slider, inclinado e iluminado.
              O slider é retrato (4/5, decisão de 2026-07-15) enquanto o mock do
              design era paisagem: sem um teto de largura, a coluna de 1.08fr o
              esticava para ~950px de altura e o hero passava de 1180px. */}
          <FadeUp delay={0.35} className="relative mx-auto w-full max-w-[440px] lg:max-w-[540px]">
            <div
              aria-hidden
              className="glow-breathe pointer-events-none absolute top-[-8%] left-[8%] -z-10 h-[84%] w-[84%] blur-[40px]"
              style={{
                background: "radial-gradient(closest-side, rgba(184,240,77,0.28), transparent)",
              }}
            />

            {/* O slider já traz a própria barra de navegador; a moldura aqui é só
                a casca inclinada em volta — duas barras empilhadas ficariam falsas. */}
            <div className="relative rounded-[18px] border border-hero-paper/14 bg-[#111311] p-2 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.85)] lg:[transform:perspective(1800px)_rotateY(-7deg)_rotateX(2.5deg)]">
              <BeforeAfterSlider />
              <span className="absolute top-5 right-5 z-30 inline-flex items-center gap-1.5 rounded-full bg-hero-night/82 px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-lime uppercase backdrop-blur-sm">
                <span aria-hidden className="blink-soft h-1.5 w-1.5 rounded-full bg-lime" />
                ao vivo
              </span>
            </div>

            {/* Cartão flutuante — R$ 0. Fica fora da moldura, à esquerda: por
                dentro ele cobriria a dica "arraste para comparar", que o slider
                desenha centralizada no rodapé. */}
            <div className="float-slow absolute bottom-[9%] -left-[30%] z-40 hidden w-[188px] rounded-2xl border border-hero-paper/14 bg-[rgba(16,19,16,0.82)] px-5 py-4.5 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.8)] backdrop-blur-[14px] xl:block">
              <p className="font-display text-[2.125rem] leading-none font-bold tracking-[-0.03em] text-lime">
                R$ 0
              </p>
              <p className="mt-1.5 font-mono text-[10.5px] leading-[1.4] tracking-[0.04em] text-hero-paper/62 uppercase">
                investimento inicial
                <br />
                até você aprovar a prévia
              </p>
            </div>

            {/* Cartão flutuante — prévia real. Sobe 64px para liberar o selo
                "ao vivo": no Hero.dc.html os dois disputam o mesmo canto e o
                cartão cobre o selo por inteiro. Os 64px cobrem os 10px de
                deriva do float-slower — só a folga de repouso não bastava. */}
            <div className="float-slower absolute -top-16 -right-[6%] z-40 hidden items-center gap-3 rounded-[14px] border border-hero-paper/14 bg-[rgba(16,19,16,0.82)] px-4 py-3 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.8)] backdrop-blur-[14px] lg:flex">
              <span
                aria-hidden
                className="flex h-8.5 w-8.5 items-center justify-center rounded-[9px] bg-lime/14 text-[17px] font-bold text-lime"
              >
                ✓
              </span>
              <div>
                <p className="text-[13.5px] font-semibold text-hero-paper">Prévia real, sua marca</p>
                <p className="mt-0.5 font-mono text-[10px] text-hero-paper/55">
                  sem contrato até aprovar
                </p>
              </div>
            </div>

            {/* Trilho vertical */}
            <div
              aria-hidden
              className="absolute top-1/2 right-[-52px] hidden -translate-y-1/2 flex-col items-center gap-3.5 2xl:flex"
            >
              <span
                className="font-mono text-[10.5px] tracking-[0.22em] text-hero-paper/40 uppercase"
                style={{ writingMode: "vertical-rl" }}
              >
                presença · sistema · app
              </span>
              <span className="h-8.5 w-px bg-hero-paper/18" />
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
