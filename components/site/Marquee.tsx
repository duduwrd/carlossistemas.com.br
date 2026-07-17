/**
 * Faixa marquee — banda LIMA de alta voltagem entre o hero escuro e a
 * seção clara. Alterna voz da máquina (grotesca caps) e voz humana
 * (serif itálico). CSS puro; para com reduced-motion.
 */
const ITENS = [
  "presença digital",
  "sistemas sob medida",
  "agendamento online",
  "cobrança recorrente",
  "whatsapp automatizado",
  "app nas lojas",
];

export function Marquee() {
  const faixa = [...ITENS, ...ITENS];
  return (
    <div className="overflow-hidden bg-lime py-3.5 text-night">
      <div className="marquee flex w-max items-center">
        {faixa.map((t, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span
              className={
                i % 2
                  ? "font-serif px-7 text-[17px] font-light italic"
                  : "font-display px-7 text-[12px] font-bold tracking-[0.22em] uppercase"
              }
            >
              {t}
            </span>
            <span aria-hidden className="text-[13px] opacity-50">
              ✳
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
