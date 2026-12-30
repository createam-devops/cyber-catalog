import { CUSTOM_PLAN_FROM } from "@/components/landing/content";
import CustomPlanPicker from "./CustomPlanPicker";
import IsoScene from "./iso/IsoScene";
import { HeroSky } from "./motion";

/** Franja «Arma tu plan»: lo que no viene en los planes publicados se ofrece como adicional. */
export default function CustomPlanBanner({ id, className = "" }: { id?: string; className?: string }) {
  return (
    <section id={id} className={`group relative isolate scroll-mt-24 overflow-hidden rounded-[24px] bg-site-ink p-7 text-white sm:p-10 ${className}`}>
      <HeroSky />
      <div className="relative grid items-center gap-x-10 gap-y-6 lg:grid-cols-[1fr_300px]">
        <div className="flex min-w-0 flex-col gap-3">
          <h2 className="font-landing-display text-[clamp(26px,3.2vw,40px)] font-extrabold leading-[1.1] text-site-on-ink">Arma tu plan a la medida de tu negocio</h2>
          <p className="mb-2 max-w-[42em] text-[17px] text-site-on-ink-muted">
            <strong className="text-site-accent">Desde {CUSTOM_PLAN_FROM} al mes, con IGV.</strong> Agrega solo lo que te falta. Marca lo que necesitas:
          </p>
          <CustomPlanPicker />
        </div>
        <IsoScene name="medida" decorative className="mx-auto hidden w-full max-w-[300px] sm:block" />
      </div>
    </section>
  );
}
