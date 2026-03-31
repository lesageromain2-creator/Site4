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

