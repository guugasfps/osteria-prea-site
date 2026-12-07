import { SITE } from "@/lib/site";
import { WhatsAppButton } from "./WhatsAppButton";

const highlights = [
  {
    title: "Cozinha de osteria",
    text: "Pratos feitos para a mesa — sabor de casa no ritmo do Preá.",
  },
  {
    title: "Armazém",
    text: "Produtos selecionados para levar: o que a casa serve, você encontra no balcão.",
  },
  {
    title: "Pedidos e reservas",
    text: "Cardápio em PDF e atendimento direto no WhatsApp.",
  },
];

export function MenuSection() {
  return (
    <section id="cardapio" className="bg-cream-field px-5 py-20 text-ink sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <p className="font-display text-xs uppercase tracking-[0.28em] text-moss">
            Cardápio
          </p>
          <h2 className="mt-3 font-script text-5xl leading-none text-grove sm:text-6xl">
            O que a casa serve
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink/70">
            Abra o cardápio oficial em PDF ou chame no WhatsApp para pedir e
            reservar.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <ul className="grid gap-8 sm:grid-cols-3 lg:grid-cols-1 lg:gap-7">
            {highlights.map((item) => (
              <li key={item.title} className="border-t border-grove/15 pt-5">
                <h3 className="font-display text-lg tracking-tight text-grove">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>

          <div className="relative overflow-hidden bg-grove px-7 py-9 text-cream sm:px-9 sm:py-11">
            <div
              aria-hidden
              className="grain pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay"
            />
            <p className="relative text-xs uppercase tracking-[0.24em] text-cream/60">
              PDF oficial
            </p>
            <h3 className="relative mt-3 font-script text-4xl leading-none sm:text-5xl">
              Cardápio Osteria
            </h3>
            <p className="relative mt-4 max-w-sm text-sm leading-relaxed text-cream/75">
              Mesmo arquivo publicado pela casa — abre no navegador ou baixa
              para consultar offline.
            </p>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <a
                href={SITE.menuPdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-sm bg-cream px-5 py-3 text-sm font-semibold text-grove-deep transition hover:bg-cream-soft"
              >
                Abrir cardápio PDF
              </a>
              <WhatsAppButton
                label="Pedir pelo WhatsApp"
                className="!bg-leaf !text-cream hover:!bg-moss"
                message="Olá! Vim pelo site da Osteria Preá e quero fazer um pedido pelo cardápio."
              />
            </div>
            <a
              href={SITE.menuPdfExternal}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-5 inline-block text-xs text-cream/55 underline-offset-4 hover:text-cream hover:underline"
            >
              Fonte original do cardápio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
