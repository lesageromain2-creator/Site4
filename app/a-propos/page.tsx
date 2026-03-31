import Image from "next/image";
import Link from "next/link";
import BlurFadeWrapper from "@/components/BlurFadeWrapper";

import imagesMap from "@/content/images-map.json";

export default function AboutPage() {
  return (
    <div className="pt-28">
      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 py-14">
        <p className="text-sm uppercase tracking-widest opacity-60">À propos</p>
        <h1 className="font-heading text-h1 text-primary mt-3">Librairie des Canuts</h1>
        <p className="mt-5 max-w-3xl leading-relaxed opacity-80">
          Une librairie indépendante, pensée comme un lieu de pause. On y vient pour feuilleter, demander
          conseil, découvrir une sélection, et repartir avec un livre qui fait du bien.
        </p>
      </BlurFadeWrapper>

      <BlurFadeWrapper className="max-w-7xl mx-auto px-4 pb-20 grid lg:grid-cols-2 gap-10 items-center">
        <div className="relative h-[440px] rounded-3xl overflow-hidden shadow-card border border-primary/10">
          <Image src={imagesMap.about} alt="Ambiance de la librairie" fill className="object-cover" />
        </div>
        <div>
          <h2 className="font-heading text-h2 text-primary">Notre manière de choisir</h2>
          <p className="mt-4 leading-relaxed opacity-80">
            Nous construisons nos rayons comme une conversation : nouveautés, classiques, essais, BD,
            jeunesse. L’idée n’est pas d’avoir tout, mais d’avoir juste — et de pouvoir vous guider.
          </p>
          <p className="mt-4 leading-relaxed opacity-80">
            Nous aimons les livres qui déplacent le regard, les textes qui prennent le temps, et les
            auteurs qui racontent le monde sans le simplifier.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href="/services"
              className="rounded-full bg-secondary text-white px-6 py-3 font-semibold hover:bg-secondary/90 transition-colors text-center"
            >
              Voir nos services
            </Link>
            <Link
              href="/evenements"
              className="rounded-full border border-primary/25 px-6 py-3 font-semibold hover:bg-primary/5 transition-colors text-center"
            >
              Découvrir les événements
            </Link>
          </div>
        </div>
      </BlurFadeWrapper>
    </div>
  );
}

