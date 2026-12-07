import Image from "next/image";
import { WhatsAppButton } from "./WhatsAppButton";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <div className="absolute inset-0">
        <Image
          src="/images/fish.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-grove-deep/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-grove-deep via-grove-deep/85 to-grove/55" />
      </div>
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <h2 className="font-script text-5xl leading-none text-cream sm:text-6xl text-balance">
          Mesa, pizza ou armazém
        </h2>
        <p className="mx-auto mt-5 max-w-md text-base text-cream/75">
          Chama no WhatsApp — a gente confirma o que você precisa.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <WhatsAppButton label="Falar com a Osteria" pulse />
          <a
            href="#cardapio"
            className="rounded-full border border-cream/35 px-5 py-3 text-sm font-medium text-cream/85 transition hover:border-cream hover:text-cream"
          >
            Voltar ao cardápio
          </a>
        </div>
      </div>
    </section>
  );
}
