import Image from "next/image";

const dishes = [
  {
    title: "Frutos do mar",
    text: "Peixe fresco, polvo e camarões no ritmo do Preá.",
    image: "/images/fish.jpg",
    alt: "Peixe grelhado com ervas",
    className: "md:col-span-7 md:row-span-2 min-h-[22rem] md:min-h-[34rem]",
    shape: "rounded-[2rem] md:rounded-[2.75rem]",
  },
  {
    title: "Pizza de longa fermentação",
    text: "Farinha italiana, crosta viva e sabores da casa.",
    image: "/images/pizza.jpg",
    alt: "Pizza artesanal da Osteria",
    className: "md:col-span-5 min-h-[18rem]",
    shape: "rounded-[2rem] md:rounded-bl-[4rem] md:rounded-tr-[2.5rem]",
  },
  {
    title: "Massas e risottos",
    text: "Importadas, caseiras e risottos da casa.",
    image: "/images/pasta.jpg",
    alt: "Massa com frutos do mar",
    className: "md:col-span-5 min-h-[18rem]",
    shape: "rounded-[2rem] md:rounded-tl-[3.5rem] md:rounded-br-[2rem]",
  },
];

export function Signatures() {
  return (
    <section id="sabores" className="bg-cream-wash px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-grove">
              Sabores
            </p>
            <h2 className="mt-3 font-script text-5xl leading-none text-grove sm:text-6xl">
              A mesa da Osteria
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink md:text-right">
            Cozinha italiana com o mar perto — entradas, massas, pizzas e o
            armazém para levar.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-12 md:gap-6">
          {dishes.map((dish) => (
            <article
              key={dish.title}
              className={`group relative overflow-hidden ${dish.className} ${dish.shape}`}
            >
              <Image
                src={dish.image}
                alt={dish.alt}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 55vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-grove-deep via-grove-deep/55 to-grove-deep/10" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <h3 className="font-script text-3xl text-cream sm:text-4xl">
                  {dish.title}
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream">
                  {dish.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
