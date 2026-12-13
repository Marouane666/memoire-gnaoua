"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

/**
 * Formulaire de demande (réservation, contact, adhésion).
 * Sans serveur pour l'instant : il prépare un e-mail dans la messagerie du visiteur.
 * À remplacer par une action serveur ou un service de formulaire quand il sera choisi.
 */
const DEFAULT_TYPES = [
  "Mariage, henné, fête familiale",
  "Festival, salle, scène",
  "Entreprise, institution",
  "Lila sur demande",
  "Atelier, école, médiation",
  "Autre demande",
];

const field =
  "peer w-full border-0 border-b border-cream/25 bg-transparent px-0 pb-3 pt-6 text-lg text-cream placeholder-transparent outline-none transition focus:border-ochre focus:ring-0";
const label =
  "pointer-events-none absolute left-0 top-1 font-display text-[0.68rem] uppercase tracking-[0.22em] text-cream/50 transition peer-focus:text-ochre";

export function InquiryForm({
  types = DEFAULT_TYPES,
  defaultType,
  subjectPrefix = "Demande",
  withEventFields = true,
  submitLabel = "Envoyer la demande",
}: {
  types?: string[];
  defaultType?: string;
  subjectPrefix?: string;
  withEventFields?: boolean;
  submitLabel?: string;
}) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const optional: [string, string][] = [
      ["Téléphone", get("tel")],
      ["Date souhaitée", get("date")],
      ["Ville", get("ville")],
      ["Nombre de personnes", get("invites")],
    ];
    const lines = [
      `Nom : ${get("nom")}`,
      `E-mail : ${get("email")}`,
      `Type : ${get("type")}`,
      ...optional.filter(([, v]) => v).map(([k, v]) => `${k} : ${v}`),
      "",
      get("message"),
    ];
    const subject = `${subjectPrefix} · ${get("type")} · ${get("nom")}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
      <fieldset className="sm:col-span-2">
        <legend className="font-display text-[0.68rem] uppercase tracking-[0.22em] text-cream/50">
          Votre demande concerne
        </legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {types.map((t, i) => (
            <label key={t} className="cursor-pointer">
              <input
                type="radio"
                name="type"
                value={t}
                defaultChecked={defaultType ? t === defaultType : i === 0}
                className="peer sr-only"
              />
              <span className="inline-block border border-cream/20 px-4 py-2 text-[0.95rem] text-cream/75 transition peer-checked:border-ochre peer-checked:bg-ochre peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ochre hover:border-cream/50">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="relative">
        <input id="f-nom" name="nom" required placeholder="Nom" autoComplete="name" className={field} />
        <label htmlFor="f-nom" className={label}>Nom et prénom *</label>
      </div>
      <div className="relative">
        <input id="f-email" name="email" type="email" required placeholder="E-mail" autoComplete="email" className={field} />
        <label htmlFor="f-email" className={label}>E-mail *</label>
      </div>
      <div className="relative">
        <input id="f-tel" name="tel" type="tel" placeholder="Téléphone" autoComplete="tel" className={field} />
        <label htmlFor="f-tel" className={label}>Téléphone</label>
      </div>

      {withEventFields && (
        <>
          <div className="relative">
            <input id="f-date" name="date" type="date" placeholder="Date" className={`${field} [color-scheme:dark]`} />
            <label htmlFor="f-date" className={label}>Date souhaitée</label>
          </div>
          <div className="relative">
            <input id="f-ville" name="ville" placeholder="Ville" className={field} />
            <label htmlFor="f-ville" className={label}>Ville / lieu</label>
          </div>
          <div className="relative">
            <input id="f-invites" name="invites" type="number" min={1} placeholder="Personnes" className={field} />
            <label htmlFor="f-invites" className={label}>Nombre de personnes</label>
          </div>
        </>
      )}

      <div className="relative sm:col-span-2">
        <textarea id="f-msg" name="message" rows={4} required placeholder="Message" className={`${field} resize-y`} />
        <label htmlFor="f-msg" className={label}>Votre message *</label>
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-sm italic text-cream/50">
          Votre messagerie s&apos;ouvre avec la demande déjà rédigée. Nous répondons sous quelques jours.
        </p>
        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-4 bg-ochre px-8 py-4 font-display text-xs uppercase tracking-[0.25em] text-ink transition hover:bg-cream"
        >
          {submitLabel}
          <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
        </button>
      </div>

      <p role="status" className="text-sm text-ochre sm:col-span-2">
        {sent && (
          <>
            Votre messagerie ne s&apos;est pas ouverte ? Écrivez-nous directement à{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4">
              {CONTACT_EMAIL}
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}
