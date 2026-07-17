import { WHATSAPP_URL } from "@/lib/site";

/**
 * Wordmark colossal cortado pela borda (Longbow L2) — fechamento da página.
 * Edge-to-edge, some sob a dobra inferior.
 */
export function WordmarkBand() {
  return (
    <section className="relative overflow-hidden bg-night pt-24 md:pt-32">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-5 pb-16 md:flex-row md:items-end md:justify-between md:px-10 md:pb-20">
        <p className="microlabel max-w-[300px] leading-relaxed">
          [ prévia grátis · sem contrato até você aprovar · pindamonhangaba — sp ]
        </p>
        <a href={WHATSAPP_URL} className="btn btn-primary">
          Quero minha prévia grátis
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
      <div
        aria-hidden
        className="font-display translate-y-[26%] text-center leading-none font-bold tracking-[-0.03em] whitespace-nowrap text-paper uppercase select-none"
        style={{ fontSize: "12.5vw" }}
      >
        Carlos Sistemas<span className="text-lime">.</span>
      </div>
    </section>
  );
}
