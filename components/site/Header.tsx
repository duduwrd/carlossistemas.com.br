"use client";

import { useEffect, useState } from "react";
import { WHATSAPP_URL } from "@/lib/site";

/**
 * Header que vira PÍLULA flutuante com blur ao rolar (Wolverine W2).
 */
export function Header() {
  const [pilula, setPilula] = useState(false);

  useEffect(() => {
    const f = () => setPilula(window.scrollY > 110);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={
          pilula
            ? "mx-auto mt-3 flex w-fit items-center gap-5 rounded-full border border-paper/12 bg-night/75 py-2 pr-2 pl-5 shadow-[0_16px_50px_-12px_rgba(0,0,0,0.7)] backdrop-blur-md transition-all duration-300"
            : "mx-auto flex max-w-7xl items-center justify-between px-5 py-5 transition-all duration-300 md:px-10 md:py-7"
        }
      >
        <a href="/" className="flex items-baseline gap-2.5">
          <span className={`font-display font-bold tracking-tight ${pilula ? "text-[0.95rem]" : "text-[1.1rem]"}`}>
            Carlos Sistemas
          </span>
          <span aria-hidden className="mb-0.5 inline-block h-1.5 w-1.5 bg-lime" />
        </a>
        <div className="flex items-center gap-6">
          {!pilula && (
            <span className="microlabel hidden md:inline">[ Pindamonhangaba — SP ]</span>
          )}
          <a
            href={WHATSAPP_URL}
            className={pilula ? "btn bg-lime px-4 py-2 text-[0.8rem] font-semibold text-night" : "btn btn-ghost"}
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
