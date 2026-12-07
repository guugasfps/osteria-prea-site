import Image from "next/image";
import { SITE } from "@/lib/site";

export function About() {
  return (
    <section id="casa" className="relative overflow-hidden bg-grove-wash px-5 py-20 sm:px-8 sm:py-28">
      <div
        aria-hidden
        className="grain pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-lg">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] rounded-tr-[5rem]">
            <Image
              src="/images/pantry.jpg"
              alt="Armazém e prateleira da Osteria"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 90vw, 40vw"
            />
          </div>
          <div className="absolute -bottom-8 -right-2 w-[58%] overflow-hidden rounded-[2rem] rounded-bl-[3.5rem] border-[6px] border-grove shadow-2xl sm:-right-6">
            <div className="relative aspect-[5/4]">
              <Image
                src="/images/pasta.jpg"
                alt="Prato de massa da casa"
                fill
                className="object-cover"
                sizes="280px"
              />
            </div>
          </div>
          <div className="absolute -left-4 top-10 hidden w-36 animate-float rounded-full bg-cream p-4 text-center shadow-lg sm:block">
            <p className="font-display text-2xl text-grove">{SITE.rating}</p>
            <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-grove">
              Google · {SITE.reviewCount}
            </p>
          </div>
        </div>

        <div className="lg:pl-4">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cream">
            A casa
          </p>
          <h2 className="mt-3 font-script text-5xl leading-none text-cream sm:text-6xl">
            Restaurante &amp; armazém
          </h2>
          <p className="mt-6 text-base leading-relaxed text-cream">
            Na Praia do Preá, a Osteria junta mesa italiana, pizza de longa
            fermentação e um armazém para levar. Adega com mais de 200 rótulos,
            massas caseiras e o mar perto da porta.
          </p>
          <p className="mt-4 text-base leading-relaxed text-cream">
            Peça ou reserve pelo WhatsApp. O cardápio completo está nesta página
            — sem PDF no meio do caminho.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-cream/25 pt-8 sm:max-w-md">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-cream">
                Nota Google
              </dt>
              <dd className="mt-2 font-display text-3xl text-cream">
                {SITE.rating}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-cream">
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
