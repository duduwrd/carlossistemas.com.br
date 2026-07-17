/** Constantes do site. */

// Número público (aparece em todo CTA do site). A env NEXT_PUBLIC_WHATSAPP
// sobrepõe o fallback — usar na migração para o chip business.
const WHATSAPP_NUMERO = process.env.NEXT_PUBLIC_WHATSAPP ?? "5512988753362";

const MENSAGEM_PADRAO = encodeURIComponent(
  "Oi, Carlos! Vi o carlossistemas.com.br e quero a prévia grátis do meu negócio.",
);

export const WHATSAPP_URL = WHATSAPP_NUMERO
  ? `https://wa.me/${WHATSAPP_NUMERO}?text=${MENSAGEM_PADRAO}`
  : "#contato"; // fallback até o número existir
