import Image from "next/image";
import Link from "next/link";
import BlurFadeWrapper from "@/components/BlurFadeWrapper";

import imagesMap from "@/content/images-map.json";

const EVENTS = [
  {
    type: "Rencontre d’auteur",
    title: "Écrire la ville : récit & mémoire",
    date: "Jeudi 17 avril — 19h00",
    text: "Une soirée de discussion autour de la littérature urbaine, suivie d’une séance de dédicace.",
    image: imagesMap.lyon["lyon-1"]
  },
  {
    type: "Atelier",
    title: "Carnets de lecture : prendre des notes sans se perdre",
    date: "Samedi 26 avril — 10h30",
    text: "Un atelier doux pour créer un carnet de lecture simple, utile et durable.",
    image: imagesMap.confiance["confiance-2"]
  },
  {
    type: "Club lecture",
    title: "Rendez-vous mensuel — sélection du moment",
    date: "Mercredi 7 mai — 19h00",
    text: "Un échange convivial autour d’un livre choisi ensemble. Places limitées.",
    image: imagesMap.confiance["confiance-3"]
  }
];

export default function EvenementsPage() {
  return (
    <div className="pt-28">
      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 py-14">
        <p className="text-sm uppercase tracking-widest opacity-60">Événements</p>
        <h1 className="font-heading text-h1 text-primary mt-3">Rencontres & rendez-vous</h1>
        <p className="mt-5 max-w-3xl leading-relaxed opacity-80">
          Des événements à taille humaine : rencontres d’auteurs, ateliers et temps forts littéraires.
          La programmation sera reliée au backend pour affichage dynamique.
        </p>
      </BlurFadeWrapper>

      <div className="max-w-7xl mx-auto px-4 pb-20 grid lg:grid-cols-3 gap-6">
        {EVENTS.map((e) => (
          <BlurFadeWrapper key={e.title} className="rounded-3xl overflow-hidden bg-white/70 border border-primary/10 shadow-card">
            <div className="relative h-44">
              <Image src={e.image} alt={e.title} fill className="object-cover" />
            </div>
            <div className="p-7">
              <p className="text-xs uppercase tracking-widest opacity-60">{e.type}</p>
              <h2 className="font-heading text-2xl text-primary mt-2">{e.title}</h2>
              <p className="mt-2 text-sm font-semibold text-secondary">{e.date}</p>
              <p className="mt-3 text-sm opacity-80 leading-relaxed">{e.text}</p>
            </div>
          </BlurFadeWrapper>
        ))}
      </div>

      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 pb-24">
        <div className="rounded-3xl bg-primary text-white p-10 md:p-12 shadow-card border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-heading text-2xl">Vous voulez être informé·e ?</h3>
            <p className="text-white/80 mt-2 max-w-2xl">
              Écrivez-nous : on vous indiquera les prochaines dates et les conditions d’inscription.
            </p>
          </div>
          <Link
            href="/contact"
            className="rounded-full bg-accent text-ink px-7 py-3.5 font-semibold hover:bg-accent/90 transition-colors"
          >
            Nous écrire
          </Link>
        </div>
      </BlurFadeWrapper>
    </div>
  );
}

