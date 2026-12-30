"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { LINKS, PLAN_ADDONS } from "@/components/landing/content";
import { ButtonLink } from "./ui";

/** Marca lo que tu negocio necesita y se escribe solo en el mensaje de WhatsApp. */
export default function CustomPlanPicker() {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (name: string) => setPicked((list) => (list.includes(name) ? list.filter((n) => n !== name) : [...list, name]));
  // Se listan en el orden de la página, no en el que se marcaron.
  const chosen = PLAN_ADDONS.filter((name) => picked.includes(name));
  const message = chosen.length
    ? `Hola, quiero armar mi plan del ERP a la medida de mi negocio. Necesito:\n${chosen.map((name) => `- ${name}`).join("\n")}`
    : "Hola, quiero armar mi plan del ERP a la medida de mi negocio.";
  return (
    <div className="flex flex-col gap-5">
      <ul aria-label="Elige lo que quieres agregar" className="flex flex-wrap gap-2.5">
        {PLAN_ADDONS.map((name) => {
          const on = picked.includes(name);
          const Icon = on ? Check : Plus;
          return (
            <li key={name}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => toggle(name)}
                className={`flex min-h-[44px] items-center gap-2 rounded-full border-[1.5px] px-4 text-[15px] font-semibold transition-colors ${
                  on ? "border-site-accent bg-site-accent text-site-on-accent" : "border-site-on-ink-faint text-white hover:border-white"
                }`}
              >
                <Icon aria-hidden="true" size={17} strokeWidth={2.5} className="flex-none" />
                {name}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <ButtonLink href={`${LINKS.whatsapp}?text=${encodeURIComponent(message)}`} track="whatsapp_plan_a_medida" className="min-h-[48px] whitespace-nowrap max-sm:px-5 max-sm:text-base">
          Pedir mi precio por WhatsApp
        </ButtonLink>
        <p aria-live="polite" className="text-[15px] text-site-on-ink-muted">
          {chosen.length ? `Elegiste ${chosen.length}. Van escritos en el mensaje.` : "Te damos el precio exacto antes de pagar."}
        </p>
      </div>
    </div>
  );
}
