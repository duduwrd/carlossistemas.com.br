import type { CSSProperties, ReactNode } from "react";

/**
 * Entradas em CSS puro (.anim-rise / .anim-fade em globals.css):
 * rodam no primeiro paint, sem depender de hidratação — no Next 16 a animação
 * de mount do motion não dispara na hidratação inicial, e entradas via JS
 * deixavam a página invisível até o JS chegar. prefers-reduced-motion é
 * tratado globalmente no CSS.
 */

/** Reveal mascarado linha a linha (slide-up com clip). */
export function RevealLines({
  lines,
  className,
  delay = 0,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
}) {
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <span
            className="anim-rise block will-change-transform"
            style={{ animationDelay: `${delay + i * 0.09}s` } satisfies CSSProperties}
          >
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Fade-up simples para elementos de apoio (sub, CTAs). */
export function FadeUp({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div
      className={`anim-fade ${className ?? ""}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
