import { WhatsAppButton } from "./WhatsAppButton";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-grove px-5 py-24 sm:px-8 sm:py-32">
      <div
        aria-hidden
        className="absolute inset-0 animate-breathe opacity-50"
        style={{
          background:
            "radial-gradient(ellipse 50% 55% at 50% 40%, rgba(47,107,61,0.55), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
      />
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <h2 className="font-script text-5xl leading-none text-cream sm:text-6xl text-balance">
          Mesa, pedido ou armazém
        </h2>
        <p className="mx-auto mt-5 max-w-md text-base text-cream/75">
          Chama no WhatsApp — a gente confirma o que você precisa.
        </p>
        <div className="mt-8 flex justify-center">
          <WhatsAppButton label="Falar com a Osteria" pulse />
        </div>
      </div>
    </section>
  );
}
