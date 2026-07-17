/**
 * Selo circular com texto rotativo — mono lima sobre o escuro,
 * centro na voz humana (serif itálico). CSS puro.
 */
export function RotatingBadge() {
  const raio = 38;
  return (
    <div className="relative h-[104px] w-[104px] shrink-0 text-lime select-none" aria-hidden="true">
      <svg viewBox="0 0 104 104" className="badge-spin absolute inset-0">
        <defs>
          <path
            id="badge-circle"
            d={`M 52,52 m -${raio},0 a ${raio},${raio} 0 1,1 ${raio * 2},0 a ${raio},${raio} 0 1,1 -${raio * 2},0`}
          />
        </defs>
        <text
          fill="currentColor"
          style={{
            fontSize: "9.8px",
            letterSpacing: "0.2em",
            fontWeight: 600,
            textTransform: "uppercase",
            fontFamily: "var(--font-jbmono), monospace",
          }}
        >
          <textPath href="#badge-circle">
            Prévia grátis · sem compromisso · prévia grátis ·
          </textPath>
        </text>
      </svg>
      <span className="font-serif absolute inset-0 flex items-center justify-center text-[1.6rem] text-paper/90 italic">
        cs
      </span>
    </div>
  );
}
