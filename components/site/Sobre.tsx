import { WHATSAPP_URL } from "@/lib/site";
import { GridVerticais, Mark, ReguaSecao } from "./Registro";

/**
 * Sobre o Carlos — o entrelaçamento texto-foto (princípio 2 / GAZU):
 * tipografia colossal atravessando ATRÁS do recorte da foto. Seção clara:
 * o respiro humano. Em mercado local, compra-se a pessoa antes do serviço.
 */
export function Sobre() {
  return (
    <div className="section-light">
      <section className="relative mx-auto max-w-7xl overflow-hidden px-5 pt-4 pb-0 md:px-10">
        <ReguaSecao className="mb-14 md:mb-20" />
        <GridVerticais />

        <p className="microlabel">[ 05 — quem constrói ]</p>

        {/* Palco do entrelaçamento — altura dita pela FOTO, texto ancorado à base */}
        <div className="relative mt-4 h-[440px] sm:h-[540px] md:h-[640px]">
          {/* Tipografia colossal — camada de trás. Mobile: no TOPO (só a cabeça
              invade as letras — legível). Desktop: colada na base (entrelaçamento pleno). */}
          <h2
            aria-label="Prazer, Carlos."
            className="font-display pointer-events-none absolute top-[12%] left-0 z-0 leading-[0.92] font-bold tracking-[-0.03em] uppercase select-none md:top-auto md:bottom-0"
            style={{ fontSize: "clamp(4rem, 11.5vw, 10.5rem)" }}
          >
            Prazer,
            <br />
            Carlos<span className="text-accent">.</span>
          </h2>

          {/* Foto recortada — camada da frente. Mobile menor: cabeça toca a 2ª linha. */}
          <div className="pointer-events-none absolute right-0 bottom-0 z-10 h-[74%] md:right-[6%] md:h-[94%]">
            {/* arco sand atrás do recorte, aterrando a figura */}
            <div
              aria-hidden
              className="absolute inset-x-[6%] top-[16%] bottom-0 -z-10 rounded-t-full bg-sand"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/carlos.webp"
              alt="Carlos, sorrindo, de terno claro"
              className="block h-full w-auto drop-shadow-[0_24px_40px_rgba(20,35,31,0.25)]"
            />
          </div>

          {/* Anotação com linha-guia apontando para a foto (desktop) */}
          <div
            aria-hidden
            className="absolute top-[34%] right-[38%] z-20 hidden items-center gap-2 xl:flex"
          >
            <span className="microlabel whitespace-nowrap">quem responde no seu whatsapp</span>
            <span className="h-px w-[70px] bg-ink/30" />
            <span className="h-1.5 w-1.5 rounded-full bg-ink/45" />
          </div>

          <Mark className="top-2 right-2 text-ink" />
        </div>

        {/* Texto — volta para a frente, abaixo do palco */}
        <div className="relative z-20 -mt-2 grid gap-10 border-t border-ink/12 bg-paper pt-10 pb-20 md:grid-cols-[1.2fr_1fr] md:gap-16 md:pb-28">
          <div>
            <p className="font-serif text-[clamp(1.25rem,2.4vw,1.7rem)] leading-snug font-light text-ink/85 italic">
              Sistema bom é feito por quem entende do balcão — e do código.
            </p>
            <p className="mt-6 max-w-[32rem] text-[1.03rem] leading-relaxed text-ink/70">
              Sou estudante de Educação Física na EEFE-USP e desenvolvedor.
              Construí um app de treino publicado na App Store e no Google
              Play — e hoje construo os sites e sistemas que academias,
              estúdios e clínicas usam todo dia.
            </p>
            <p className="mt-4 max-w-[32rem] text-[1.03rem] leading-relaxed text-ink/70">
              E sou de Pindamonhangaba. A primeira conversa pode ser
              presencial, o suporte é no meu WhatsApp — e quem responde sou
              eu, não um atendente.
            </p>
          </div>
          <div className="flex flex-col items-start gap-6 md:items-end md:justify-between">
            <div className="flex flex-wrap gap-2.5 md:justify-end">
              {["eefe — usp", "app nas lojas", "pinda — sp"].map((p) => (
                <span
                  key={p}
                  className="font-mono rounded-[3px] border border-ink/20 px-3.5 py-2 text-[10.5px] font-medium tracking-wide text-ink/80 uppercase"
                >
                  {p}
                </span>
              ))}
            </div>
            <a href={WHATSAPP_URL} className="btn btn-primary">
              Falar com o Carlos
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
        </div>
      </section>
    </div>
  );
}
