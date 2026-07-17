"use client";

import { useEffect, useState } from "react";

/**
 * Véu de seda vivo no topo do hero — vídeo FAL (93 KB, h264 web-safe) gerado
 * por image-to-video a partir da textura aprovada. Fallback estático (a própria
 * textura) até o vídeo carregar e quando o usuário prefere menos movimento.
 */
export function SilkVeil() {
  const [comVideo, setComVideo] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mq.matches) setComVideo(true);
  }, []);

  // Sobre o fundo escuro: blend "screen" transforma a seda creme numa névoa
  // luminosa sutil descendo do topo.
  const estilo: React.CSSProperties = {
    maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 85%)",
    WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 85%)",
    mixBlendMode: "screen",
    filter: "saturate(0.4)",
  };

  return (
    <div className="absolute -inset-x-10 top-[-140px] h-[460px] overflow-hidden opacity-[0.09]" style={estilo}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/texture-silk.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      {comVideo && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/assets/hero-loop.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      )}
    </div>
  );
}
