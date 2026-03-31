

import Image from "next/image";
import Link from "next/link";
import BlurFadeWrapper from "@/components/BlurFadeWrapper";
import BrandLogosCarousel from "@/components/BrandLogosCarousel";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import MapSection from "@/components/MapSection";

import brands from "../../content/brands.json";
import reviews from "../../content/reviews.json";
import addressData from "../../content/address.json";
import imagesMap from "../../content/images-map.json";

export default function HomePage() {
  return (
    <div className="pt-24">
      <section className="relative min-h-[calc(100vh-96px)] flex items-center">
        <Image
          src={imagesMap.hero}
          alt="Rayonnages de livres, ambiance chaleureuse"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/75 via-primary/55 to-primary/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 py-24 w-full">
          <BlurFadeWrapper>
            <p className="text-white/80 uppercase tracking-[0.22em] text-xs sm:text-sm">
              Librairie indépendante — Lyon 1
            </p>
            <h1 className="font-heading text-hero text-white mt-4 max-w-3xl text-balance">
              Librairie des Canuts
            </h1>
            <p className="text-white/85 mt-6 text-lg sm:text-xl max-w-2xl leading-relaxed">
              Des sélections exigeantes, des conseils de libraires, et des rencontres qui font vivre le
              quartier. Venez feuilleter au cœur des pentes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <Link
                href="/catalogue"
                className="inline-flex items-center justify-center rounded-full bg-accent text-ink px-7 py-3.5 font-semibold shadow-soft hover:bg-accent/90 transition-colors"
              >
                Parcourir le catalogue
              </Link>
              <Link
                href="/evenements"
                className="inline-flex items-center justify-center rounded-full border border-white/30 text-white px-7 py-3.5 font-semibold hover:bg-white/10 transition-colors"
              >
                Voir les événements
              </Link>
            </div>
          </BlurFadeWrapper>
        </div>
      </section>

      <BlurFadeWrapper className="max-w-7xl mx-auto px-4">
        <BrandLogosCarousel brands={brands} />
      </BlurFadeWrapper>

      <BlurFadeWrapper className="py-20">
        <section className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-widest opacity-60">Services</p>
            <h2 className="font-heading text-h2 text-primary mt-2">Tout pour vos lectures</h2>
            <p className="mt-3 text-base opacity-70 max-w-2xl mx-auto">
              Une librairie de quartier, avec des services simples et efficaces.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Sélection",
                text: "Nouveautés, classiques, essais : des rayons vivants et des coups de cœur affichés.",
                img: imagesMap.services["service-1"]
              },
              {
                title: "Conseils",
                text: "Un conseil de lecture sur mesure, pour offrir ou pour vous (vraiment).",
                img: imagesMap.services["service-2"]
              },
              {
                title: "Commande",
                text: "Vous cherchez un titre précis ? On le commande et on vous prévient dès l’arrivée.",
                img: imagesMap.services["service-3"]
              },
              {
                title: "Événements",
                text: "Rencontres d’auteurs, signatures, ateliers et temps forts littéraires toute l’année.",
                img: imagesMap.gallery["gallery-1"]
              }
            ].map((s) => (
              <div
                key={s.title}
                className="rounded-2xl overflow-hidden bg-white/70 border border-primary/10 shadow-card"
              >
                <div className="relative h-40">
                  <Image src={s.img} alt={s.title} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl text-primary">{s.title}</h3>
                  <p className="mt-3 text-sm opacity-75 leading-relaxed">{s.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full bg-primary text-white px-7 py-3.5 font-semibold hover:bg-primary/90 transition-colors"
            >
              Découvrir tous nos services
            </Link>
          </div>
        </section>
      </BlurFadeWrapper>

      <BlurFadeWrapper className="py-20 bg-white/40">
        <section className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
          <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-card border border-primary/10">
            <Image src={imagesMap.about} alt="Coin lecture et tables de nouveautés" fill className="object-cover" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-widest opacity-60">Notre histoire</p>
            <h2 className="font-heading text-h2 text-primary mt-2">Une librairie pour prendre le temps</h2>
            <p className="mt-5 leading-relaxed opacity-80">
              À la Librairie des Canuts, on aime les livres qui ouvrent des chemins. Romans, essais, BD,
              jeunesse : une sélection construite avec soin, et des échanges qui comptent.
            </p>
            <p className="mt-4 leading-relaxed opacity-80">
              Notre plaisir : vous écouter, vous orienter, et vous aider à trouver le livre juste — celui
              qui vous accompagne longtemps après la dernière page.
            </p>
            <div className="flex gap-3 mt-8">
              <Link
                href="/a-propos"
                className="rounded-full bg-secondary text-white px-6 py-3 font-semibold hover:bg-secondary/90 transition-colors"
              >
                En savoir plus
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-primary/25 px-6 py-3 font-semibold hover:bg-primary/5 transition-colors"
              >
                Nous écrire
              </Link>
            </div>
          </div>
        </section>
      </BlurFadeWrapper>

      <BlurFadeWrapper className="py-20">
        <section className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-widest opacity-60">Confiance</p>
            <h2 className="font-heading text-h2 text-primary mt-2">Un accueil simple, une relation durable</h2>
            <p className="mt-3 text-base opacity-70 max-w-2xl mx-auto">
              Ici, on prend le temps : écouter, conseiller, commander, et créer des rendez-vous.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[imagesMap.confiance["confiance-1"], imagesMap.confiance["confiance-2"], imagesMap.confiance["confiance-3"]].map(
              (src, i) => (
                <div key={src} className="relative h-72 rounded-3xl overflow-hidden shadow-card border border-primary/10">
                  <Image
                    src={src}
                    alt={i === 0 ? "Conseil personnalisé en librairie" : i === 1 ? "Commande et retrait en boutique" : "Rencontre et échange autour des livres"}
                    fill
                    className="object-cover"
                  />
                </div>
              )
            )}
          </div>
        </section>
      </BlurFadeWrapper>

      <BlurFadeWrapper>
        <TestimonialsCarousel reviews={reviews} />
      </BlurFadeWrapper>

      <BlurFadeWrapper className="py-20 bg-white/40">
        <section className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm uppercase tracking-widest opacity-60">Lyon</p>
            <h2 className="font-heading text-h2 text-primary mt-2">Au cœur des pentes</h2>
            <p className="mt-5 leading-relaxed opacity-80">
              Entre escaliers, ateliers et cafés, les pentes de la Croix-Rousse ont ce rythme unique.
              La librairie s’y inscrit naturellement : un lieu de passage, de discussion, et de culture.
            </p>
            <p className="mt-4 leading-relaxed opacity-80">
              Que vous viviez ici ou que vous soyez de passage, poussez la porte : vous repartirez avec une
              recommandation, et souvent avec plus d’un livre.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[imagesMap.lyon["lyon-1"], imagesMap.lyon["lyon-2"], imagesMap.lyon["lyon-3"]].map((src) => (
              <div key={src} className="relative h-44 rounded-2xl overflow-hidden shadow-soft border border-primary/10">
                <Image src={src} alt="Lyon" fill className="object-cover" />
              </div>
            ))}
          </div>
        </section>
      </BlurFadeWrapper>

      <BlurFadeWrapper>
        <MapSection data={addressData} />
      </BlurFadeWrapper>

      <BlurFadeWrapper className="py-20">
        <section className="max-w-7xl mx-auto px-4">
          <div className="rounded-3xl bg-primary text-white overflow-hidden shadow-card border border-white/10">
            <div className="p-10 md:p-14 grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
              <div>
                <p className="text-sm uppercase tracking-widest text-white/70">Club lecture</p>
                <h2 className="font-heading text-h2 mt-3 text-balance">Rejoindre le club lecture</h2>
                <p className="mt-4 text-white/85 leading-relaxed">
                  Un rendez-vous régulier pour partager une lecture, découvrir une sélection thématique,
                  et échanger simplement — sans jargon, avec curiosité.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <Link
                  href="/club-lecture"
                  className="rounded-full bg-accent text-ink px-7 py-3.5 font-semibold text-center hover:bg-accent/90 transition-colors"
                >
                  Découvrir le club
                </Link>
                <Link
                  href="/contact"
                  className="rounded-full border border-white/25 px-7 py-3.5 font-semibold text-center hover:bg-white/10 transition-colors"
                >
                  Poser une question
                </Link>
              </div>
            </div>
          </div>
        </section>
      </BlurFadeWrapper>
    </div>
  );
}

