import type { Metadata } from "next";
import HomePage from "@/components/site/HomePage";
import { CATALOG_GROWTH, FAQS } from "@/components/landing/content";
import { ORGANIZATION, ORGANIZATION_ID } from "@/components/site/seo";

// La sección «Explora productos» lee la tienda de Createam en cada visita (de la
// copia en memoria del catálogo). No puede ser estática con renovación: el cliente
// del ERP usa fetch sin caché y Next lo rechaza al renovar una página estática.
export const dynamic = "force-dynamic";

const SITE_URL = "https://createam.cloud";
const title = "Sistema de ventas y ERP con facturación SUNAT y CRM con IA | Createam";
const description =
  "Vende y emite boletas SUNAT desde el primer día, y suma inventario, contabilidad, CRM con IA para WhatsApp, tienda online y reservas. Gratis hasta por 1 año.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Createam",
    locale: "es_PE",
    title,
    description,
    images: [
      {
        url: `${SITE_URL}/images/landing/og.png`,
        width: 1200,
        height: 630,
        alt: "Createam: Catálogo Digital, ERP y OnTurn",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${SITE_URL}/images/landing/og.png`],
  },
};

// Datos estructurados para buscadores: quién es Createam, sus productos (el Catálogo
// es parte de la suite ERP) y las preguntas frecuentes
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    ORGANIZATION,
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Createam",
      inLanguage: "es-PE",
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/catalogo-digital#app`,
      name: "Catálogo Digital",
      applicationCategory: "BusinessApplication",
      applicationSuite: "ERP de Createam",
      operatingSystem: "Web",
      url: `${SITE_URL}/catalogo-digital`,
      description:
        "Tienda online que recibe pedidos por WhatsApp, sin comisión por venta. Vive dentro del ERP y crece en la misma cuenta a punto de venta, facturación electrónica SUNAT, guías de remisión, compras, contabilidad y CRM.",
      featureList: ["Pedidos por WhatsApp", "Diseños por rubro", "Dirección propia o dominio propio", ...CATALOG_GROWTH.map((m) => `Crece con el ERP: ${m.title}`)],
      offers: { "@type": "Offer", price: "0", priceCurrency: "PEN", description: "Prueba gratis" },
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/erp#app`,
      name: "ERP de Createam",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: `${SITE_URL}/erp`,
      description:
        "Sistema de ventas modular para negocios peruanos: punto de venta y caja, facturación electrónica y guías de remisión a SUNAT, inventario, compras, contabilidad, CRM omnicanal con WhatsApp, Instagram y Messenger y tienda online (Catálogo Digital).",
      featureList: ["Punto de venta y caja", "Facturación electrónica SUNAT", "Guías de remisión", "Inventario y almacenes", "Compras y proveedores", "Contabilidad", "CRM omnicanal", "Tienda online"],
      offers: { "@type": "Offer", price: "0", priceCurrency: "PEN", description: "Plan gratis" },
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/onturn#app`,
      name: "OnTurn",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: `${SITE_URL}/onturn`,
      description: "Reservas y agenda online para barberías, spas, centros de estética y consultorios dentales, con recordatorios, lista de espera y seña por Yape o Plin.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "PEN", description: "Gratis hasta por 1 año" },
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <HomePage />
    </>
  );
}
