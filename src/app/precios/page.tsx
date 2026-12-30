import Link from "next/link";
import SwipeRow from "@/components/landing/SwipeRow";
import { CATALOG_PLANS, CYBERPOS_PLANS, FAQS as HOME_FAQS, LINKS, MARKET_REFERENCE, OPENING_OFFER, PLAN_COMPARISON, RESTAURANT_PLANS, erpPrice, type LandingPlan } from "@/components/landing/content";
import SiteShell from "@/components/site/SiteShell";
import CustomPlanBanner from "@/components/site/CustomPlanBanner";
import IsoScene from "@/components/site/iso/IsoScene";
import { HeroSky } from "@/components/site/motion";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/components/site/seo";
import { ButtonLink, FaqSection, PlanCard, SectionHeading, container, muted, sectionY, swipeItem } from "@/components/site/ui";
import { Check, Minus } from "lucide-react";
import { PLANS } from "@/lib/plans";

export const metadata = pageMetadata({
  path: "/precios",
  title: "Precios del ERP, Catálogo Digital y OnTurn en soles | Createam",
  description:
    `Planes en soles y sin permanencia: ERP con facturación SUNAT desde ${erpPrice("Emprendedor")} al mes o gratis hasta por 1 año, tienda online por WhatsApp y reservas gratis.`,
});

const BREADCRUMBS = [{ name: "Inicio", href: "/" }, { name: "Precios" }];

// Las preguntas de precios de la portada, más las propias de esta página.
const PRICE_FAQS = HOME_FAQS.filter((f) =>
  ["¿Cuánto cuesta un sistema de ventas con facturación electrónica en Perú?", "¿Hasta cuándo dura el precio de apertura?", "¿Pueden ir a mi local a instalarlo y capacitarnos?", "¿Hay algún costo que no esté en la página?", "¿Cobran comisión por mis ventas?", "¿Qué pasa cuando termina el periodo gratis?", "¿Cómo se paga?", "¿Puedo tener un plan del ERP a mi medida?"].includes(f.question),
);

const card = "rounded-[18px] border border-site-line bg-white p-6";
const priceBig = "font-landing-display text-4xl font-extrabold leading-none";

function ProductHeading({ title, href, note, color }: { title: string; href: string; note: string; color: string }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
      <h2 className="font-landing-display text-[clamp(24px,2.6vw,30px)] font-extrabold">
        <Link href={href} className={`hover:underline ${color}`}>
          {title}
        </Link>
      </h2>
      <span className={`text-[15px] ${muted}`}>{note}</span>
    </div>
  );
}

/** Compara los planes del ERP. En celular la tabla se desliza de lado dentro de su marco. */
function PlanTable() {
  return (
    <details className="group rounded-[20px] border border-site-line bg-white">
      <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 px-6 text-lg font-bold [&::-webkit-details-marker]:hidden">
        Compara los planes en detalle
        <span aria-hidden="true" className="text-2xl font-normal transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="overflow-x-auto border-t border-site-line">
        <table className="w-full min-w-[680px] text-left text-[15px]">
          <thead>
            <tr>
              <th className="px-6 py-3.5 font-semibold text-site-text-muted">Qué incluye</th>
              {CYBERPOS_PLANS.map((plan) => (
                <th key={plan.name} className={`px-4 py-3.5 font-bold ${plan.highlighted ? "bg-site-soft" : ""}`}>
                  {plan.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PLAN_COMPARISON.map((row) => (
              <tr key={row.label} className="border-t border-site-line">
                <th className="px-6 py-3 font-medium">{row.label}</th>
                {row.values.map((value, i) => (
                  <td key={CYBERPOS_PLANS[i].name} className={`px-4 py-3 ${CYBERPOS_PLANS[i].highlighted ? "bg-site-soft font-semibold" : "text-site-text-muted"}`}>
                    {value === true ? (
                      <Check size={19} strokeWidth={2.5} aria-label="Incluido" className="text-site-ink" />
                    ) : value === false ? (
                      <Minus size={18} aria-label="No incluido" className="text-site-text-faint" />
                    ) : (
                      value
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

/** Las condiciones de la oferta, completas y a la vista, y la referencia de mercado. */
function OpeningOffer() {
  return (
    <section id="apertura" className="grid gap-x-12 gap-y-8 rounded-[24px] bg-site-ink p-7 text-white sm:p-10 lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col gap-3">
        <h2 className="font-landing-display text-[clamp(24px,2.8vw,34px)] font-extrabold leading-[1.12] text-site-on-ink">Así funciona el precio de apertura</h2>
        <ul className="flex flex-col gap-2.5 text-site-on-ink-muted">
          {[
            `Es para los primeros ${OPENING_OFFER.slots} negocios que contraten o hasta el ${OPENING_OFFER.until}, lo que ocurra primero.`,
            `Si entras ahora, mantienes tu precio ${OPENING_OFFER.keepMonths} meses.`,
            "Después pagas el precio regular, que ya ves en cada plan. Te avisamos antes.",
            "Todos los precios incluyen IGV y no cobramos instalación.",
            "¿Quieres que vayamos a tu local a instalar y capacitar? Es opcional y se cotiza según tu localidad o la tarifa del aliado que te atienda.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <Check aria-hidden="true" size={19} strokeWidth={2.75} className="mt-1 flex-none text-site-accent" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex min-w-0 flex-col gap-3">
        <h3 className="font-landing-body text-lg font-bold">¿Y cuánto cuesta en el mercado?</h3>
        <table className="w-full text-left text-[15px]">
          <thead className="text-sm text-site-on-ink-muted">
            <tr>
              <th className="pb-2 pr-3 font-semibold">Precio al mes</th>
              <th className="pb-2 pr-3 font-semibold">Otros sistemas</th>
              <th className="pb-2 font-semibold">ERP de Createam</th>
            </tr>
          </thead>
          <tbody>
            {MARKET_REFERENCE.rows.map((row) => (
              <tr key={row.plan} className="border-t border-site-ink-line align-baseline">
                <th className="py-3 pr-3 font-medium">{row.level}</th>
                <td className="whitespace-nowrap py-3 pr-3 text-site-on-ink-muted">{row.market}</td>
                <td className="whitespace-nowrap py-3 text-lg font-bold text-site-accent">{CYBERPOS_PLANS.find((p) => p.name === row.plan)?.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-sm text-site-on-ink-muted">
          Precios con IGV que publicaban en su web {MARKET_REFERENCE.vendors} sistemas de venta con facturación electrónica en Perú, al {MARKET_REFERENCE.date}. Cada plan incluye cantidades distintas.
        </p>
      </div>
    </section>
  );
}

export default function PreciosPage() {
  const starter = PLANS.starter;
  const pro = PLANS.pro;
  const catalogPlans: (LandingPlan & { yearly: string })[] = [
    {
      name: starter.name,
      ...CATALOG_PLANS.starter,
      audience: "Para vender por redes con tu propia página",
      limits: `Hasta ${starter.limits.products} productos y ${starter.limits.categories} categorías`,
      features: ["Pedidos por WhatsApp", "Dirección tunegocio.createam.cloud", `${starter.limits.heroSlides} banner de portada`],
    },
    {
      name: pro.name,
      ...CATALOG_PLANS.pro,
      audience: "Para una tienda completa con tu marca",
      limits: "Productos y categorías ilimitados",
      highlighted: true,
      features: ["Todo lo de Starter", "Tu propio dominio", "Control de stock", "Redes sociales, SEO y estadísticas", `Hasta ${pro.limits.heroSlides} banners de portada`],
    },
  ];

  return (
    <SiteShell>
      <JsonLd graph={[breadcrumbJsonLd(BREADCRUMBS), faqJsonLd(PRICE_FAQS)]} />

      <section className="relative isolate overflow-hidden bg-site-ink text-white">
        <HeroSky />
        <div className={`${container} relative flex flex-wrap items-center gap-x-14 gap-y-6 py-10 sm:py-14`}>
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-4">
          <h1 className="font-landing-display text-[clamp(36px,5vw,60px)] font-bold leading-[1.04] tracking-[-0.01em] text-site-on-ink">Precios del ERP, Catálogo Digital y OnTurn</h1>
          <p className="max-w-[40em] text-[clamp(17px,1.6vw,20px)] text-site-on-ink-muted">
            En soles, con IGV incluido y sin permanencia. Empiezas gratis y cambias de plan cuando quieras.
          </p>
          </div>
          <IsoScene name="precios" className="mx-auto w-full max-w-[250px] flex-none sm:max-w-[340px]" />
        </div>
      </section>

      <div className={`${container} ${sectionY} flex flex-col gap-16`}>
        <section id="erp" className="flex flex-col gap-4">
          <ProductHeading title="ERP" href="/erp" note="Plan gratis hasta por 1 año · Sin tarjeta y sin permanencia" color="text-site-ink" />
          <p className="text-sm text-site-text-faint md:hidden">Desliza para ver más</p>
          <SwipeRow label="Planes del ERP" className="md:flex-wrap md:gap-4">
            {CYBERPOS_PLANS.map((plan) => (
              <PlanCard
                key={plan.name}
                plan={plan}
                accent="cyberpos"
                action={{ label: plan.price === "S/ 0" ? "Crear cuenta gratis" : `Empezar con ${plan.name}`, href: LINKS.cyberposRegister, track: `precios_${plan.name.toLowerCase()}` }}
                className={`${swipeItem} md:flex-[1_1_230px]`}
              />
            ))}
          </SwipeRow>
          <CustomPlanBanner id="a-tu-medida" className="mt-3" />
          <PlanTable />
        </section>

        {OPENING_OFFER.active && <OpeningOffer />}

        <section id="restaurantes" className="flex flex-col gap-4">
          <ProductHeading title="ERP para restaurantes" href="/restaurantes" note="Salón, comandas, cocina y caja" color="text-site-ink" />
          <SwipeRow label="Planes del ERP para restaurantes" className="md:flex-wrap md:gap-4">
            {RESTAURANT_PLANS.map((plan) => (
              <PlanCard key={plan.name} plan={plan} accent="cyberpos" className={`${swipeItem} md:flex-[1_1_300px]`} />
            ))}
          </SwipeRow>
          <p className={`text-[15px] ${muted}`}>
            ¿Quieres verlo funcionando?{" "}
            <a href={LINKS.whatsapp} data-track="whatsapp_restaurante" className="font-bold text-site-ink underline">
              Pide una demostración
            </a>
            .
          </p>
        </section>

        <section id="catalogo" className="flex flex-col gap-4">
          <ProductHeading
            title="Catálogo Digital"
            href="/catalogo-digital"
            note="Pruébalo gratis · Sin comisión por venta"
            color="text-site-ink"
          />
          <SwipeRow label="Planes de Catálogo Digital" className="md:grid md:grid-cols-2 md:gap-4">
            {catalogPlans.map((plan) => (
              <div key={plan.name} className={`${swipeItem} flex flex-col`}>
                <PlanCard
                  plan={{ ...plan, features: [...plan.features, `Pagando el año: ${plan.yearly} (te ahorras 2 meses)`] }}
                  accent="catalogo"
                  action={{ label: "Pruébalo gratis", href: LINKS.catalogRegister, track: `precios_catalogo_${plan.name.toLowerCase()}` }}
                  className="flex-1"
                />
              </div>
            ))}
          </SwipeRow>
        </section>

        <section id="onturn" className="flex flex-col gap-4">
          <ProductHeading title="OnTurn" href="/onturn" note="Reservas online para negocios con cita" color="text-site-ink" />
          <div className={`${card} flex flex-wrap items-center gap-x-10 gap-y-4`}>
            <p className={priceBig}>Gratis hasta por 1 año</p>
            <p className={`min-w-0 flex-[1_1_420px] text-[15px] ${muted}`}>
              Registrar tu negocio y recibir reservas no cuesta nada durante ese tiempo. Después, OnTurn cobrará una comisión por reserva; te avisaremos antes de activarla.
            </p>
            <ButtonLink href={LINKS.onturnRegister} accent="onturn" track="precios_onturn_registro">
              Registrar mi negocio
            </ButtonLink>
          </div>
        </section>
      </div>

      <section className="border-y border-site-line bg-white">
        <div className={`${container} py-12 sm:py-16`}>
          <SectionHeading
            title="¿Quieres ganar con el ERP?"
            lead={
              <>
                Si recomiendas el sistema, lo instalas o llevas la contabilidad de tus clientes, puedes cobrar una parte de lo que pagan cada mes.{" "}
                <Link href="/aliados" className="font-bold text-site-ink underline">
                  Conoce el Programa de Aliados
                </Link>
                .
              </>
            }
          />
        </div>
      </section>

      <FaqSection faqs={PRICE_FAQS} />
    </SiteShell>
  );
}
