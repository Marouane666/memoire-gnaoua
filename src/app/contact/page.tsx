import Link from "next/link";
import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry-form";
import { PageHero, SectionLabel } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { SocialLinks } from "@/components/socials";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contacter l'association Mémoire Gnawa : réservation de la troupe, presse, partenariats, bénévolat, questions sur la tradition gnawa.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/contact", label: "Contact" }]}
        kicker="Écrivez-nous"
        title={
          <>
            Entrer
            <br />
            <span className="text-ochre">dans le cercle</span>
          </>
        }
        lead="Une question, un projet, une envie de nous rejoindre ? Nous lisons tout, et nous répondons."
      />

      <section className="mx-auto grid max-w-[90rem] gap-20 px-5 py-24 sm:px-10 sm:py-32 lg:grid-cols-[1fr_1.6fr]">
        <Reveal className="space-y-12">
          <div>
            <SectionLabel>E-mail</SectionLabel>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-5 block break-all text-[clamp(1.5rem,2.5vw,2.25rem)] italic leading-tight underline decoration-ochre/40 underline-offset-8 transition hover:text-ochre"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
          <div>
            <SectionLabel>Réseaux</SectionLabel>
            <SocialLinks className="mt-5" />
          </div>
          <div>
            <SectionLabel>Raccourcis</SectionLabel>
            <ul className="mt-5 space-y-3 text-xl">
              <li>
                <Link href="/reserver-un-groupe-gnawa" className="hover:text-ochre">
                  Réserver la troupe pour un événement →
                </Link>
              </li>
              <li>
                <Link href="/soutenir" className="hover:text-ochre">
                  Adhérer ou faire un don →
                </Link>
              </li>
              <li>
                <Link href="/comprendre-le-gnawa" className="hover:text-ochre">
                  Comprendre la tradition gnawa →
                </Link>
              </li>
            </ul>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <InquiryForm
            withEventFields={false}
            subjectPrefix="Contact"
            types={["Question", "Presse", "Partenariat, programmation", "Bénévolat", "Être prévenu·e des dates", "Autre"]}
            submitLabel="Envoyer"
          />
        </Reveal>
      </section>
    </>
  );
}
