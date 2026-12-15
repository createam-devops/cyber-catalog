import type { Metadata } from "next";
import { CONTACT } from "@/components/landing/content";
import type { Faq } from "./ui";

// Metadatos y datos estructurados comunes de las páginas del sitio.

export const SITE_URL = "https://createam.cloud";
const OG_IMAGE = `${SITE_URL}/images/landing/og.png`;

/**
 * Createam es una sola empresa con dos sitios: createam.io (sistemas a medida) y
 * createam.cloud (productos). Los dos describen el mismo nodo, con el mismo @id,
 * logo y perfiles, para que Google y los asistentes de IA los unan en una sola
 * empresa. Antes createam.cloud declaraba otra (`createam.cloud/#organization`).
 * Si cambia un dato o un perfil, cambiarlo también en createam.io
 * (Createam_Static_v2: tools/build_commercial.py y tools/build_en.py).
 */
export const ORGANIZATION_ID = "https://createam.io/#organization";

export const ORGANIZATION = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "Createam",
  url: "https://createam.io/",
  logo: "https://createam.io/logo.png",
  foundingDate: "2017",
  description:
    "Empresa peruana de software, en Lima desde 2017: hace sistemas, páginas web y aplicaciones a medida (createam.io) y ofrece en la nube su ERP, Catálogo Digital y OnTurn (createam.cloud).",
  address: { "@type": "PostalAddress", addressLocality: "Lima", addressCountry: "PE" },
  sameAs: [
    "https://www.instagram.com/createam.io/",
    "https://www.facebook.com/createam.io/",
    "https://www.linkedin.com/company/createam-io/",
    "https://createam.cloud/",
    "https://clutch.co/profile/createam",
    // Perfil de empresa en Google (Maps), por su id de entidad.
    "https://www.google.com/search?kgmid=/g/11_02f1nyd",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: CONTACT.email,
    telephone: CONTACT.phone,
    availableLanguage: ["es", "en"],
  },
};

/** Título, descripción, dirección canónica e imagen para compartir de una página. */
export function pageMetadata({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: "Createam",
      locale: "es_PE",
      title,
      description,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Createam: ERP, Catálogo Digital y OnTurn" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}

export function breadcrumbJsonLd(items: { name: string; href?: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(item.href ? { item: `${SITE_URL}${item.href === "/" ? "" : item.href}` } : {}),
    })),
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/** Bloque JSON-LD. Escapa «<» para que el texto no pueda cerrar la etiqueta. */
export function JsonLd({ graph }: { graph: object[] }) {
  const data = { "@context": "https://schema.org", "@graph": graph };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
