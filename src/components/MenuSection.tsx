"use client";

import { useState } from "react";
import { MENU_CATEGORIES } from "@/lib/menu";
import { WhatsAppButton } from "./WhatsAppButton";

export function MenuSection() {
  const [activeId, setActiveId] = useState(MENU_CATEGORIES[0].id);
  const active =
    MENU_CATEGORIES.find((c) => c.id === activeId) ?? MENU_CATEGORIES[0];

  return (
    <section id="cardapio" className="bg-linen px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-grove">
            Cardápio
          </p>
          <h2 className="mt-3 font-script text-5xl leading-none text-grove sm:text-6xl">
            Escolha e peça
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink">
            Cardápio completo no site. Selecione a categoria, confira preços e
            mande o pedido pelo WhatsApp.
          </p>
        </div>

        <div className="mt-10 -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {MENU_CATEGORIES.map((cat) => {
            const selected = cat.id === active.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveId(cat.id)}
                className={[
                  "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition",
                  selected
                    ? "bg-grove text-cream"
                    : "bg-cream-soft text-ink hover:bg-cream hover:text-grove",
                ].join(" ")}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_17rem]">
          <div>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-grove/15 pb-4">
              <h3 className="font-script text-4xl text-grove">{active.label}</h3>
              {active.intro ? (
                <p className="max-w-md text-sm text-ink">{active.intro}</p>
              ) : null}
            </div>

            <ul className="divide-y divide-grove/15">
              {active.items.map((item) => (
                <li
                  key={`${active.id}-${item.name}`}
                  className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                >
                  <div className="min-w-0">
                    <p className="font-display text-base tracking-tight text-grove">
                      {item.name}
                    </p>
                    {item.description ? (
                      <p className="mt-1 text-sm leading-relaxed text-ink">
                        {item.description}
                      </p>
                    ) : null}
                  </div>
                  {item.price ? (
                    <p className="shrink-0 font-display text-sm font-semibold text-grove sm:text-right">
                      {item.price}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit rounded-[2rem] bg-grove px-6 py-8 text-cream lg:sticky lg:top-8">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cream">
              Pedido rápido
            </p>
            <h4 className="mt-3 font-script text-3xl leading-none text-cream">
              WhatsApp da casa
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-cream">
              Diga o prato e a porção. A mensagem já sai preenchida pelo site.
            </p>
            <div className="mt-7">
              <WhatsAppButton
                label="Pedir este cardápio"
                pulse
                message={`Olá! Vim pelo site da Osteria Preá e gostaria de pedir algo da categoria ${active.label}.`}
              />
            </div>
            <p className="mt-6 text-xs leading-relaxed text-cream">
              Taxa de serviço 10% opcional. Informe alergias ou intolerâncias no
              pedido.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
