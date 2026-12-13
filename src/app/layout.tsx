import type { Metadata } from "next";
import { Newsreader, Noto_Naskh_Arabic } from "next/font/google";
import "@fontsource/cinzel-decorative/400.css";
import "@fontsource/cinzel-decorative/700.css";
import "@fontsource-variable/oswald";
import "./globals.css";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  SITE_LEGAL_NAME,
  SITE_NAME,
  SITE_SLOGAN,
  SITE_URL,
  SOCIAL_URLS,
  absoluteUrl,
} from "@/lib/site";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "600"],
  variable: "--font-naskh",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mémoire Gnawa : faire vivre la tradition gnawa",
    template: "%s · Mémoire Gnawa",
  },
  description:
    "Association Mémoire Gnawa : concerts, lilas et sessions de musique gnawa en France. Transmettre et faire vivre la tradition. Gnawa ne s'écoute pas… Gnawa se vit.",
  // Retirer quand les pages principales sont prêtes (voir docs/seo/SEO-STRATEGY.md §4).
  robots: { index: false, follow: false },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NGO",
      "@id": absoluteUrl("/#organisation"),
      name: SITE_NAME,
      alternateName: SITE_LEGAL_NAME,
      url: SITE_URL,
      logo: absoluteUrl("/logo.png"),
      slogan: SITE_SLOGAN,
      sameAs: Object.values(SOCIAL_URLS),
    },
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "fr-FR",
      publisher: { "@id": absoluteUrl("/#organisation") },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${newsreader.variable} ${naskh.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        {/* Les animations d'apparition ne masquent le contenu que si JavaScript tourne. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <JsonLd data={orgJsonLd} />
        <a
          href="#contenu"
          className="sr-only z-[70] bg-ochre px-4 py-2 font-display text-xs uppercase tracking-widest text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Aller au contenu
        </a>
        <SiteHeader />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
