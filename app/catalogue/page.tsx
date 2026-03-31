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

