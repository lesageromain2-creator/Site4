import BlurFadeWrapper from "@/components/BlurFadeWrapper";
import Link from "next/link";

const FORMAT = [
  { title: "Un livre choisi ensemble", text: "Une sélection proposée par l’équipe, puis un vote en fin de séance." },
  { title: "Rendez-vous mensuel", text: "Un moment convivial, à taille humaine, pour écouter et prendre la parole." },
  { title: "Bienveillance", text: "On échange sans élitisme : ce qui compte, c’est ce que le livre déclenche en vous." },
];

export default function ClubLecturePage() {
  return (
    <div className="pt-24">
      <section className="py-16 bg-paper">
        <div className="max-w-6xl mx-auto px-4">
          <BlurFadeWrapper>
            <h1 className="font-heading text-h1 text-primary mb-6">Club de lecture</h1>
            <p className="text-lg leading-relaxed text-ink/85 max-w-3xl">
              Un rendez-vous pour lire mieux, ensemble. Chaque mois, on se retrouve pour discuter
              d’un livre : impressions, thèmes, style, émotions — sans “bonne réponse”.
            </p>
          </BlurFadeWrapper>
        </div>
      </section>

      <section className="py-16 bg-primary/5">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6">
          {FORMAT.map((f, i) => (
            <BlurFadeWrapper key={f.title} delay={0.05 * i} className="rounded-2xl bg-white/70 border border-primary/10 shadow-card p-7">
              <h2 className="font-heading text-h3 text-ink mb-3">{f.title}</h2>
              <p className="text-sm leading-relaxed text-ink/80">{f.text}</p>
            </BlurFadeWrapper>
          ))}
        </div>
      </section>

      <section className="py-16 bg-paper">
        <div className="max-w-6xl mx-auto px-4">
          <BlurFadeWrapper className="rounded-3xl bg-primary text-white p-10 md:p-14 shadow-card border border-primary/20">
            <h2 className="font-heading text-h2 mb-3">Rejoindre la prochaine séance</h2>
            <p className="text-white/85 text-lg leading-relaxed max-w-3xl">
              L’inscription est simple : laissez-nous votre email, et on vous envoie la date, le livre
              du mois, et le format. Vous pouvez venir une fois ou régulièrement.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex justify-center rounded-full bg-accent text-primary px-8 py-3.5 font-bold hover:bg-accent/90 transition-colors"
              >
                S’inscrire
              </Link>
              <Link
                href="/evenements"
                className="inline-flex justify-center rounded-full border border-white/25 bg-white/10 text-white px-8 py-3.5 font-bold hover:bg-white/15 transition-colors"
              >
                Voir les événements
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

export default function ClubLecturePage() {
  return (
    <div className="pt-28">
      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 py-14">
        <p className="text-sm uppercase tracking-widest opacity-60">Club lecture</p>
        <h1 className="font-heading text-h1 text-primary mt-3">Lire ensemble, simplement</h1>
        <p className="mt-5 max-w-3xl leading-relaxed opacity-80">
          Le club lecture de la Librairie des Canuts est un rendez-vous régulier : une lecture commune,
          puis un échange sans pression, ouvert à tous les rythmes et toutes les sensibilités.
        </p>
      </BlurFadeWrapper>

      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 pb-20 grid lg:grid-cols-3 gap-6">
        {[
          {
            title: "Une sélection claire",
            text: "Un livre choisi pour discuter : accessible, riche, et suffisamment ouvert pour accueillir des points de vue."
          },
          {
            title: "Un cadre bienveillant",
            text: "On vient pour partager, pas pour “avoir raison”. L’important : écouter, argumenter, et repartir avec des idées."
          },
          {
            title: "Un conseil de libraire",
            text: "Chaque rencontre est l’occasion d’une mini-sélection : lectures proches, auteurs à découvrir, variations autour du thème."
          }
        ].map((c) => (
          <div key={c.title} className="rounded-3xl bg-white/70 border border-primary/10 shadow-card p-7">
            <h2 className="font-heading text-2xl text-primary">{c.title}</h2>
            <p className="mt-3 text-sm opacity-80 leading-relaxed">{c.text}</p>
          </div>
        ))}
      </BlurFadeWrapper>

      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 pb-24">
        <div className="rounded-3xl bg-secondary text-white p-10 md:p-12 shadow-card border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-heading text-2xl">Rejoindre le club</h3>
            <p className="text-white/85 mt-2 max-w-2xl">
              Dites-nous votre prénom et votre email : on vous explique le prochain livre, la date et le format.
            </p>
          </div>
          <Link
            href="/contact"
            className="rounded-full bg-accent text-ink px-7 py-3.5 font-semibold hover:bg-accent/90 transition-colors"
          >
            Je veux m’inscrire
          </Link>
        </div>
      </BlurFadeWrapper>
    </div>
  );
}

