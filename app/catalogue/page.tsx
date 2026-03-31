import BlurFadeWrapper from "@/components/BlurFadeWrapper";
import Link from "next/link";

const CATEGORIES = [
  {
    title: "Littérature",
    text: "Romans contemporains, nouvelles, classiques et découvertes : des livres pour lire longtemps.",
  },
  {
    title: "Sciences humaines",
    text: "Essais, histoire, philosophie, société : comprendre le monde, sans simplifier.",
  },
  {
    title: "BD & imaginaire",
    text: "Bande dessinée, fantasy, SF : des univers à explorer, pour adultes et ados.",
  },
  {
    title: "Jeunesse",
    text: "Albums, premières lectures, ados : des histoires qui donnent envie de grandir en lisant.",
  },
];

export default function CataloguePage() {
  return (
    <div className="pt-24">
      <section className="py-16 bg-paper">
        <div className="max-w-6xl mx-auto px-4">
          <BlurFadeWrapper>
            <h1 className="font-heading text-h1 text-primary mb-6">Catalogue</h1>
            <p className="text-lg leading-relaxed text-ink/85 max-w-3xl">
              Notre catalogue reflète l’esprit de la librairie : une sélection vivante, des rayons
              clairs, et beaucoup de coups de cœur. En boutique, on vous guide. Et si vous cherchez un
              titre précis, on peut le commander.
            </p>
          </BlurFadeWrapper>
        </div>
      </section>

      <section className="py-16 bg-primary/5">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-6">
          {CATEGORIES.map((c, i) => (
            <BlurFadeWrapper key={c.title} delay={0.05 * i} className="rounded-2xl bg-white/70 border border-primary/10 shadow-card p-7">
              <h2 className="font-heading text-h3 text-ink mb-3">{c.title}</h2>
              <p className="text-sm leading-relaxed text-ink/80">{c.text}</p>
            </BlurFadeWrapper>
          ))}
        </div>
      </section>

      <section className="py-16 bg-paper">
        <div className="max-w-6xl mx-auto px-4">
          <BlurFadeWrapper className="rounded-3xl bg-primary text-white p-10 md:p-14 shadow-card border border-primary/20">
            <h2 className="font-heading text-h2 mb-3">Commander un livre</h2>
            <p className="text-white/85 text-lg leading-relaxed max-w-3xl">
              Donnez-nous le titre (ou un indice), et on s’occupe du reste : disponibilité, délais,
              alternative si besoin, et message dès réception.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex justify-center rounded-full bg-accent text-primary px-8 py-3.5 font-bold hover:bg-accent/90 transition-colors"
              >
                Faire une demande
              </Link>
              <Link
                href="/services"
                className="inline-flex justify-center rounded-full border border-white/25 bg-white/10 text-white px-8 py-3.5 font-bold hover:bg-white/15 transition-colors"
              >
                Voir tous les services
              </Link>
            </div>
          </BlurFadeWrapper>
        </div>
      </section>
    </div>
  );
}

import Link from "next/link";
import BlurFadeWrapper from "@/components/BlurFadeWrapper";

export default function CataloguePage() {
  return (
    <div className="pt-28">
      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 py-14">
        <p className="text-sm uppercase tracking-widest opacity-60">Catalogue</p>
        <h1 className="font-heading text-h1 text-primary mt-3">Explorer nos sélections</h1>
        <p className="mt-5 max-w-3xl leading-relaxed opacity-80">
          Cette page présente l’esprit du catalogue (sélections, nouveautés, coups de cœur). Le catalogue
          complet sera relié au backend dès que les produits/livres du site seront disponibles.
        </p>
      </BlurFadeWrapper>

      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 pb-24 grid lg:grid-cols-3 gap-6">
        {[
          {
            title: "Nouveautés",
            text: "Les sorties récentes, choisies pour leur force d’écriture et leur singularité."
          },
          {
            title: "Coups de cœur",
            text: "Une sélection courte, argumentée : les livres qu’on a envie de défendre."
          },
          {
            title: "Pépites à découvrir",
            text: "Des titres plus discrets, mais essentiels : littérature, essais, BD, jeunesse."
          }
        ].map((c) => (
          <div
            key={c.title}
            className="rounded-3xl bg-white/70 border border-primary/10 shadow-card p-7"
          >
            <h2 className="font-heading text-2xl text-primary">{c.title}</h2>
            <p className="mt-3 text-sm opacity-80 leading-relaxed">{c.text}</p>
          </div>
        ))}
      </BlurFadeWrapper>

      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 pb-24">
        <div className="rounded-3xl bg-secondary text-white p-10 md:p-12 shadow-card border border-white/10">
          <h3 className="font-heading text-2xl">Vous cherchez un titre précis ?</h3>
          <p className="text-white/85 mt-3 max-w-2xl">
            Envoyez-nous le titre/auteur (ou même un souvenir flou), et on vous répond avec une proposition
            ou une commande.
          </p>
          <div className="mt-7">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-accent text-ink px-7 py-3.5 font-semibold hover:bg-accent/90 transition-colors"
            >
              Demander une commande
            </Link>
          </div>
        </div>
      </BlurFadeWrapper>
    </div>
  );
}

