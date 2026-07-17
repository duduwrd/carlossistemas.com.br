/**
 * Grid de registro (Longbow L1): linhas finas + crop marks "+" nos cruzamentos.
 * A página como blueprint de engenharia. Tudo herda a cor via currentColor.
 */

/** Crop mark "+" — posicionar via className (absolute + coordenadas). */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`pointer-events-none absolute h-3 w-3 ${className}`}>
      <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-current opacity-40" />
      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current opacity-40" />
    </span>
  );
}

/** Régua horizontal de seção: hairline + marks nos terços (usar no topo de seções). */
export function ReguaSecao({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none relative h-3 ${className}`}>
      <span className="absolute top-1/2 right-0 left-0 h-px -translate-y-1/2 bg-current opacity-[0.12]" />
      <Mark className="top-0 left-0 -translate-x-1/2" />
      <Mark className="top-0 left-1/3 -translate-x-1/2" />
      <Mark className="top-0 left-2/3 -translate-x-1/2" />
      <Mark className="top-0 right-0 translate-x-1/2" />
    </div>
  );
}

/** Verticais de grid para dentro de uma seção (terços). */
export function GridVerticais() {
  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/3 w-px bg-current opacity-[0.06]" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-2/3 w-px bg-current opacity-[0.06]" />
    </>
  );
}
