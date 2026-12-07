import Image from "next/image";
import { SITE } from "@/lib/site";

export function About() {
  return (
    <section id="casa" className="bg-grove-wash px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative flex aspect-[5/4] items-center justify-center overflow-hidden bg-grove-deep sm:aspect-[4/3]">
          <div
            aria-hidden
            className="grain pointer-events-none absolute inset-0 opacity-[0.1] mix-blend-overlay"
          />
          <Image
            src="/brand/logo.png"
            alt="Logo Osteria Preá"
            width={820}
            height={340}
            className="relative z-10 h-auto w-[82%] max-w-md"
          />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-mist">
            A casa
          </p>
          <h2 className="mt-3 font-script text-5xl leading-none text-cream sm:text-6xl">
            Osteria no Preá
          </h2>
          <p className="mt-5 text-base leading-relaxed text-cream/75">
            Restaurante e armazém na Praia do Preá: mesa acolhedora, cozinha de
            verdade e produtos para levar. No Google, a casa aparece com nota{" "}
            {SITE.rating} em {SITE.reviewCount} avaliações — e o atendimento
            segue no WhatsApp e no Instagram.
          </p>
          <p className="mt-4 text-base leading-relaxed text-cream/75">
            Peça, reserve ou tire dúvida pelo WhatsApp. O cardápio completo
            está em PDF nesta página.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-cream/15 pt-8">
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-mist">
                Nota Google
              </dt>
              <dd className="mt-2 font-display text-3xl text-cream">
                {SITE.rating}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.18em] text-mist">
                Avaliações
              </dt>
              <dd className="mt-2 font-display text-3xl text-cream">
                {SITE.reviewCount}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
