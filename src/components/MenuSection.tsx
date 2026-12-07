"use client";

import { useMemo, useState } from "react";
import {
  buildOrderWhatsAppMessage,
  cartItemCount,
  cartLineKey,
  cartTotal,
  formatBRL,
  priceOptionsForItem,
  type CartLine,
} from "@/lib/cart";
import { MENU_CATEGORIES } from "@/lib/menu";
import { whatsappUrl } from "@/lib/whatsapp";

export function MenuSection() {
  const [activeId, setActiveId] = useState(MENU_CATEGORIES[0].id);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [pickedOption, setPickedOption] = useState<Record<string, string>>({});

  const active =
    MENU_CATEGORIES.find((c) => c.id === activeId) ?? MENU_CATEGORIES[0];

  const total = useMemo(() => cartTotal(cart), [cart]);
  const count = useMemo(() => cartItemCount(cart), [cart]);
  const orderMessage = useMemo(() => buildOrderWhatsAppMessage(cart), [cart]);

  function getSelectedOption(categoryId: string, name: string, price?: string) {
    const options = priceOptionsForItem(price, categoryId);
    if (options.length === 0) return null;
    const itemKey = `${categoryId}::${name}`;
    const selectedLabel = pickedOption[itemKey] ?? options[0].label;
    return (
      options.find((o) => o.label === selectedLabel) ?? options[0]
    );
  }

  function addItem(
    categoryId: string,
    categoryLabel: string,
    name: string,
    price?: string,
  ) {
    const option = getSelectedOption(categoryId, name, price);
    if (!option) return;

    const key = cartLineKey(categoryId, name, option.label);
    setCart((prev) => {
      const existing = prev.find((line) => line.key === key);
      if (existing) {
        return prev.map((line) =>
          line.key === key ? { ...line, qty: line.qty + 1 } : line,
        );
      }
      return [
        ...prev,
        {
          key,
          name,
          category: categoryLabel,
          optionLabel: option.label,
          unitPrice: option.value,
          qty: 1,
        },
      ];
    });
  }

  function changeQty(key: string, delta: number) {
    setCart((prev) =>
      prev
        .map((line) =>
          line.key === key ? { ...line, qty: line.qty + delta } : line,
        )
        .filter((line) => line.qty > 0),
    );
  }

  function clearCart() {
    setCart([]);
  }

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
            Monte o pedido aqui: adicione itens, ajuste quantidades e envie
            tudo pronto no WhatsApp.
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

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-grove/15 pb-4">
              <h3 className="font-script text-4xl text-grove">{active.label}</h3>
              {active.intro ? (
                <p className="max-w-md text-sm text-ink">{active.intro}</p>
              ) : null}
            </div>

            <ul className="divide-y divide-grove/15">
              {active.items.map((item) => {
                const options = priceOptionsForItem(item.price, active.id);
                const itemKey = `${active.id}::${item.name}`;
                const selected =
                  getSelectedOption(active.id, item.name, item.price);
                const canAdd = Boolean(selected);

                return (
                  <li
                    key={itemKey}
                    className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-base tracking-tight text-grove">
                        {item.name}
                      </p>
                      {item.description ? (
                        <p className="mt-1 text-sm leading-relaxed text-ink">
                          {item.description}
                        </p>
                      ) : null}
                      {item.price ? (
                        <p className="mt-2 text-sm font-semibold text-grove">
                          {item.price}
                        </p>
                      ) : (
                        <p className="mt-2 text-sm text-ink">
                          Consulte no WhatsApp
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-end">
                      {options.length > 1 ? (
                        <select
                          aria-label={`Tamanho de ${item.name}`}
                          className="rounded-full border border-grove/20 bg-cream px-3 py-2 text-sm text-ink"
                          value={pickedOption[itemKey] ?? options[0].label}
                          onChange={(e) =>
                            setPickedOption((prev) => ({
                              ...prev,
                              [itemKey]: e.target.value,
                            }))
                          }
                        >
                          {options.map((opt) => (
                            <option key={opt.label} value={opt.label}>
                              {opt.label} · {formatBRL(opt.value)}
                            </option>
                          ))}
                        </select>
                      ) : null}

                      <button
                        type="button"
                        disabled={!canAdd}
                        onClick={() =>
                          addItem(active.id, active.label, item.name, item.price)
                        }
                        className="rounded-full bg-grove px-4 py-2 text-sm font-semibold text-cream transition hover:bg-leaf disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Adicionar
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <aside className="h-fit rounded-[2rem] bg-grove px-5 py-7 text-cream lg:sticky lg:top-8">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cream">
                  Seu pedido
                </p>
                <h4 className="mt-2 font-script text-3xl leading-none text-cream">
                  {count === 0 ? "Vazio" : `${count} item${count > 1 ? "s" : ""}`}
                </h4>
              </div>
              {cart.length > 0 ? (
                <button
                  type="button"
                  onClick={clearCart}
                  className="rounded-full border border-cream/40 px-3 py-1.5 text-xs font-semibold text-cream transition hover:bg-cream/10"
                >
                  Limpar tudo
                </button>
              ) : null}
            </div>

            {cart.length === 0 ? (
              <p className="mt-5 text-sm leading-relaxed text-cream">
                Adicione pratos do cardápio. O total e a mensagem do WhatsApp
                montam sozinhos.
              </p>
            ) : (
              <ul className="mt-5 max-h-72 space-y-3 overflow-y-auto pr-1">
                {cart.map((line) => (
                  <li
                    key={line.key}
                    className="rounded-2xl bg-grove-deep/45 px-3 py-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-snug text-cream">
                          {line.name}
                        </p>
                        {line.optionLabel !== "un" ? (
                          <p className="mt-0.5 text-xs text-cream">
                            {line.optionLabel}
                          </p>
                        ) : null}
                        <p className="mt-1 text-xs text-cream">
                          {formatBRL(line.unitPrice)} · un
                        </p>
                      </div>
                      <p className="shrink-0 text-sm font-semibold text-cream">
                        {formatBRL(line.unitPrice * line.qty)}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Diminuir ${line.name}`}
                        onClick={() => changeQty(line.key, -1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-base font-bold text-grove"
                      >
                        −
                      </button>
                      <span className="min-w-6 text-center text-sm font-semibold text-cream">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Aumentar ${line.name}`}
                        onClick={() => changeQty(line.key, 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-base font-bold text-grove"
                      >
                        +
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 border-t border-cream/20 pt-4">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm text-cream">Total estimado</span>
                <span className="font-display text-xl text-cream">
                  {formatBRL(total)}
                </span>
              </div>
              <a
                href={whatsappUrl(orderMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={[
                  "mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition",
                  cart.length > 0
                    ? "animate-soft-pulse bg-cream text-grove-deep hover:bg-cream-soft"
                    : "bg-cream/25 text-cream",
                ].join(" ")}
              >
                <WhatsAppIcon className="h-5 w-5" />
                {cart.length > 0
                  ? "Enviar pedido no WhatsApp"
                  : "Abrir WhatsApp"}
              </a>
              <p className="mt-4 text-xs leading-relaxed text-cream">
                Taxa de serviço 10% opcional. Informe alergias no chat.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
