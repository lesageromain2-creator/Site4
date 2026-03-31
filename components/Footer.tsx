
import Link from "next/link";
import LsdevFooterCredit from "./LsdevFooterCredit";

const LINKS = [
  { label: "Accueil", href: "/" },
  { label: "Catalogue", href: "/catalogue" },
  { label: "Événements", href: "/evenements" },
  { label: "Club lecture", href: "/club-lecture" },
  { label: "À propos", href: "/a-propos" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" }
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-4">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-10 mb-10">
        <div>
          <h3 className="font-heading text-2xl font-bold mb-3 text-accent">
            {process.env.NEXT_PUBLIC_SITE_NAME || "Librairie des Canuts"}
          </h3>
          <p className="text-white/75 text-sm leading-relaxed">
            Une librairie indépendante au cœur des pentes : sélections, conseils et rencontres littéraires.
            Passez feuilleter, discuter, et repartir avec votre prochain coup de cœur.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-accent/90">Navigation</h4>
          <ul className="space-y-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/75 hover:text-accent text-sm transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-accent/90">Contact</h4>
          <div className="space-y-2 text-sm text-white/75">
            <p>8 Rue de la Martinière, 69001 Lyon</p>
            <p>Tél : 04 78 27 10 22</p>
            <p>bonjour@librairie-des-canuts.fr</p>
            <div className="flex gap-4 mt-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
      <LsdevFooterCredit />
    </footer>
  );
}

