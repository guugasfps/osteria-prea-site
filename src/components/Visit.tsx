import { SITE } from "@/lib/site";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { WhatsAppButton } from "./WhatsAppButton";

export function Visit() {
  return (
    <section id="visita" className="bg-cream-wash px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-grove">
            Visita
          </p>
          <h2 className="mt-3 font-script text-5xl leading-none text-grove sm:text-6xl">
            Venha ao Preá
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-ink">
            Av. Francisco Xavier Chaves, 774 — Praia do Preá. Confirme horário,
            pedido ou mesa pelo WhatsApp.
          </p>

          <div className="mt-10 space-y-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-grove">
                Endereço
              </p>
              <p className="mt-2 text-lg text-ink">
                {SITE.addressLines[0]}
                <br />
                {SITE.addressLines[1]}
              </p>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-medium text-grove underline underline-offset-4 hover:text-leaf"
              >
                Abrir no Google Maps
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-grove">
                WhatsApp
              </p>
              <p className="mt-2 text-lg text-ink">{WHATSAPP_DISPLAY}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-grove">
                Instagram
              </p>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-lg font-medium text-ink underline underline-offset-4 hover:text-grove"
              >
                {SITE.instagramHandle}
              </a>
            </div>
          </div>

          <div className="mt-10">
            <WhatsAppButton label="Chamar no WhatsApp" tone="grove" pulse />
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2.5rem] rounded-tl-[4.5rem] bg-grove px-7 py-9 text-cream sm:px-9">
          <div
            aria-hidden
            className="grain pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
          />
          <h3 className="relative font-script text-4xl leading-none text-cream">
            Como pedir
          </h3>
          <ol className="relative mt-8 space-y-5 text-sm text-cream">
            <li className="flex gap-4">
              <span className="font-display text-cream">01</span>
              <span>Abra o cardápio nesta página e escolha a categoria</span>
            </li>
            <li className="flex gap-4 border-t border-cream/20 pt-5">
              <span className="font-display text-cream">02</span>
              <span>Chame no WhatsApp com a mensagem pronta do site</span>
            </li>
            <li className="flex gap-4 border-t border-cream/20 pt-5">
              <span className="font-display text-cream">03</span>
              <span>Confirme retirada, entrega ou reserva de mesa</span>
            </li>
          </ol>
          <p className="relative mt-8 text-xs leading-relaxed text-cream">
            Horários variam na temporada — confirme pelo WhatsApp antes de sair.
          </p>
        </div>
      </div>
    </section>
  );
}
