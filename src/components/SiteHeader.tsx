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
            width={240}
            height={100}
            className="h-12 w-auto drop-shadow-sm sm:h-14"
            priority
          />
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-cream md:flex">
          <a href="#sabores" className="transition hover:text-cream-soft">
            Sabores
          </a>
          <a href="#cardapio" className="transition hover:text-cream-soft">
            Cardápio
          </a>
          <a href="#casa" className="transition hover:text-cream-soft">
            A casa
          </a>
          <a href="#visita" className="transition hover:text-cream-soft">
            Visita
          </a>
          <WhatsAppButton label="WhatsApp" className="!px-4 !py-2.5 !text-xs" />
        </nav>
        <div className="md:hidden">
          <WhatsAppButton label="Pedir" className="!px-4 !py-2.5 !text-xs" />
        </div>
      </div>
    </header>
  );
}
