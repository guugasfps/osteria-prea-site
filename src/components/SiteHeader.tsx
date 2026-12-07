import Image from "next/image";
import { WhatsAppButton } from "./WhatsAppButton";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <a href="#topo" className="block shrink-0">
          <Image
            src="/brand/logo.png"
            alt="Osteria Preá"
            width={220}
            height={90}
            className="h-11 w-auto sm:h-12"
            priority
          />
        </a>
        <nav className="hidden items-center gap-8 text-sm text-cream/80 md:flex">
          <a href="#cardapio" className="transition hover:text-cream">
            Cardápio
          </a>
          <a href="#casa" className="transition hover:text-cream">
            A casa
          </a>
          <a href="#visita" className="transition hover:text-cream">
            Visita
          </a>
          <WhatsAppButton
            label="WhatsApp"
            className="!px-4 !py-2.5 !text-xs"
          />
        </nav>
        <div className="md:hidden">
          <WhatsAppButton label="Pedir" className="!px-4 !py-2.5 !text-xs" />
        </div>
      </div>
    </header>
  );
}
