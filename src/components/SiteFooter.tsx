import Image from "next/image";
import { SITE } from "@/lib/site";
import { WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="border-t border-cream/10 bg-grove-deep px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Image
            src="/brand/logo.png"
            alt="Osteria Preá"
            width={220}
            height={90}
            className="h-14 w-auto opacity-95"
          />
          <p className="mt-3 text-sm text-cream">
            {SITE.tagline} · {SITE.place}
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-cream sm:items-end">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cream-soft"
          >
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cream-soft"
          >
            Instagram {SITE.instagramHandle}
          </a>
          <a href="#cardapio" className="hover:text-cream-soft">
            Cardápio no site
          </a>
        </div>
      </div>
    </footer>
  );
}
