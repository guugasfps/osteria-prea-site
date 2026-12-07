import { SITE } from "@/lib/site";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";
import { WhatsAppButton } from "./WhatsAppButton";

export function Visit() {
  return (
    <section id="visita" className="bg-grove-deep px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-moss">
            Visita
          </p>
          <h2 className="mt-3 font-script text-5xl leading-none text-cream sm:text-6xl">
            Venha ao Preá
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-cream/70">
            Estamos na Av. Francisco Xavier Chaves, no coração da Praia do
            Preá. Confirme horário, pedido ou mesa pelo WhatsApp — respondemos
            por lá.
          </p>

          <div className="mt-10 space-y-6 text-cream/85">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-mist">
                Endereço
              </p>
              <p className="mt-2 text-lg">
                {SITE.addressLines[0]}
                <br />
                {SITE.addressLines[1]}
              </p>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm text-cream-soft underline-offset-4 hover:underline"
              >
                Abrir no Google Maps
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-mist">
                WhatsApp
              </p>
              <p className="mt-2 text-lg">{WHATSAPP_DISPLAY}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-mist">
                Instagram
              </p>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-lg underline-offset-4 hover:underline"
              >
                {SITE.instagramHandle}
              </a>
            </div>
          </div>

          <div className="mt-10">
            <WhatsAppButton label="Chamar no WhatsApp" pulse />
          </div>
        </div>

        <div className="relative overflow-hidden border border-cream/10 bg-leaf/40 p-6 sm:p-8">
          <div
            aria-hidden
            className="grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
          />
          <h3 className="relative font-display text-xl text-cream">
            Antes de ir
          </h3>
          <p className="relative mt-4 text-sm leading-relaxed text-cream/70">
            Horários de funcionamento variam na temporada. Mande uma mensagem
            rápida no WhatsApp para confirmar mesa, retirada ou delivery.
          </p>
          <ul className="relative mt-8 space-y-4 text-sm text-cream/80">
            <li className="flex gap-3 border-t border-cream/10 pt-4">
              <span className="font-display text-cream">01</span>
              <span>Abra o cardápio PDF e escolha o pedido</span>
            </li>
            <li className="flex gap-3 border-t border-cream/10 pt-4">
              <span className="font-display text-cream">02</span>
              <span>Chame no WhatsApp com a mensagem pronta do site</span>
            </li>
            <li className="flex gap-3 border-t border-cream/10 pt-4">
              <span className="font-display text-cream">03</span>
              <span>Confirme retirada, entrega ou reserva de mesa</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
