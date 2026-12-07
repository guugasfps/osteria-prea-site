import Image from "next/image";
import { SITE } from "@/lib/site";
import { WhatsAppButton } from "./WhatsAppButton";

export function Hero() {
  return (
    <section
      id="topo"
      className="relative min-h-[100svh] overflow-hidden bg-grove-deep"
    >
      <div className="absolute inset-0 bg-grove-wash" />
      <div
        aria-hidden
        className="absolute inset-0 animate-breathe opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 55% 40% at 70% 35%, rgba(47,107,61,0.45), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
      />
      <div className="absolute inset-0 bg-hero-veil" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-24">
        <div className="animate-rise max-w-2xl">
          <Image
            src="/brand/logo.png"
            alt="Osteria Preá — Restaurante & Armazém"
            width={820}
            height={340}
            className="h-auto w-full max-w-[min(100%,32rem)] sm:max-w-[38rem]"
            priority
          />
        </div>
        <p className="animate-ink-draw mt-5 text-[0.7rem] uppercase tracking-[0.28em] text-cream/70 sm:text-xs">
          {SITE.tagline} · {SITE.place}
        </p>
        <p className="animate-rise-delay mt-5 max-w-md text-base leading-relaxed text-cream/85 sm:text-lg">
          Mesa de casa, pratos da terra e do mar — e o armazém ao lado, no Preá.
        </p>
        <div className="animate-rise-delay-2 mt-8 flex flex-wrap items-center gap-4">
          <WhatsAppButton pulse />
          <a
            href="#cardapio"
            className="text-sm font-medium text-cream/75 underline-offset-4 transition hover:text-cream hover:underline"
          >
            Ver cardápio
          </a>
        </div>
      </div>
    </section>
  );
}
