"use client";

import { useEffect, useState } from "react";

/**
 * Vídeo ambiente de fundo do hero-cartão (W1): pedra 3D estilhaçando em
 * verde escuro (vídeo do operador, borrão gblur=6 embutido no encode) +
 * scrim para legibilidade. Poster estático como base e para
 * prefers-reduced-motion.
 */
export function VideoBackdrop() {
  const [comVideo, setComVideo] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mq.matches) setComVideo(true);
  }, []);

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/hero-veil-poster.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      />
      {comVideo && (
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-70"
          src="/assets/hero-veil.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      )}
      {/* scrim: garante contraste do texto sobre o movimento */}
      <div className="absolute inset-0 bg-gradient-to-b from-night/62 via-night/72 to-night/92" />
    </div>
  );
}
