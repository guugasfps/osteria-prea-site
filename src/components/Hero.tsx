import Image from "next/image";
import { SITE } from "@/lib/site";
import { WhatsAppButton } from "./WhatsAppButton";

export function Hero() {
  return (
    <section
      id="topo"
      className="relative min-h-[100svh] overflow-hidden bg-grove-deep"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/ambiance.jpg"
          alt="Ambiente da Osteria Preá"
          fill
          priority
          className="object-cover object-[center_35%] animate-drift"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-grove-deep via-grove-deep/88 to-grove-deep/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-grove-deep via-grove-deep/40 to-grove-deep/55" />
        <div
          aria-hidden
          className="grain pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay"
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-24">
        <div className="animate-rise max-w-2xl">
          <Image
            src="/brand/logo.png"
            alt="Osteria Preá — Restaurante & Armazém"
            width={860}
            height={360}
            className="h-auto w-full max-w-[min(100%,34rem)] sm:max-w-[40rem]"
            priority
          />
        </div>
        <p className="animate-rise-delay mt-6 max-w-md text-base leading-relaxed text-cream sm:text-lg">
          Ristorante italiano no Preá — mesa, pizza de longa fermentação e
          armazém ao lado.
        </p>
        <div className="animate-rise-delay-2 mt-8 flex flex-wrap items-center gap-4">
          <WhatsAppButton pulse />
          <a
            href="#cardapio"
            className="rounded-full border border-cream/60 bg-grove-deep/35 px-5 py-3 text-sm font-medium text-cream transition hover:border-cream hover:bg-grove-deep/55"
          >
            Ver cardápio
          </a>
        </div>
        <p className="mt-8 text-[0.7rem] font-medium uppercase tracking-[0.28em] text-cream">
          {SITE.place}
        </p>
      </div>
    </section>
  );
}
