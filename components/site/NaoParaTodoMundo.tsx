import { GridVerticais, ReguaSecao } from "./Registro";

/**
 * "Não é para todo mundo" — a franqueza como assinatura (brief).
 * Seção escura e QUASE ESTÁTICA: no meio de uma página em movimento,
 * a ausência de animação é o que faz parar de ler.
 */

const FICA_NO_SAAS = [
  "uma agenda de prateleira já resolve",
  "seu volume é pequeno e estável",
  "a mensalidade genérica cabe no fluxo",
];

const FALA_COMIGO = [
  "o app genérico não segue o SEU fluxo",
  "você cobra recorrente e persegue pix no chat",
  "quer marca própria — não alugada",
];

export function NaoParaTodoMundo() {
  return (
    <section className="relative bg-night text-paper">
      <div className="relative mx-auto max-w-7xl px-5 pt-4 pb-20 md:px-10 md:pb-28">
        <ReguaSecao className="mb-14 md:mb-20" />
        <GridVerticais />

        <p className="microlabel">[ 04 — um aviso honesto ]</p>

        <h2 className="mt-6 max-w-[56rem]">
          <span className="font-display block text-[clamp(2.2rem,5.4vw,4.2rem)] leading-[1.0] font-bold tracking-[-0.02em] uppercase">
            Isso aqui não é
          </span>
          <span className="font-serif block text-[clamp(2.2rem,5.4vw,4.2rem)] leading-[1.08] font-light text-paper/85 italic">
            para todo mundo.
          </span>
        </h2>

        <p className="mt-8 max-w-[34rem] text-[1.05rem] leading-relaxed text-paper/65">
          Se um sistema de prateleira resolve o seu caso — Tecnofit, iClinic,
          a agenda do Instagram — usa. Sério. Eu mesmo vou te dizer isso na
          primeira conversa. Eu construo para quem precisa do que a prateleira
          não tem.
        </p>

        <div className="mt-14 grid max-w-[52rem] gap-10 border-t border-paper/12 pt-10 sm:grid-cols-2">
          <div>
            <p className="microlabel">fica no saas se —</p>
            <ul className="mt-4 space-y-2.5">
              {FICA_NO_SAAS.map((t) => (
                <li key={t} className="font-mono flex items-start gap-2.5 text-[11.5px] tracking-wide text-paper/50 uppercase">
                  <span aria-hidden className="mt-[4px] inline-block h-1 w-1 shrink-0 bg-paper/30" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="microlabel !text-lime/80">fala comigo se —</p>
            <ul className="mt-4 space-y-2.5">
              {FALA_COMIGO.map((t) => (
                <li key={t} className="font-mono flex items-start gap-2.5 text-[11.5px] tracking-wide text-paper/75 uppercase">
                  <span aria-hidden className="mt-[4px] inline-block h-1 w-1 shrink-0 bg-lime/80" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
