"use client";

import Image from "next/image";
import { useState } from "react";
import { site, whatsappLine } from "@/config/site";
import { locations, timeframes, type BuilderConfig, type Option } from "@/data/poolBuilder";
import { pick, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type Props = { lang: Locale; t: Dictionary["builder"]; config: BuilderConfig; intro?: string };

const pill = (active: boolean) =>
  `border px-4 py-4 text-left transition duration-300 ${
    active ? "border-navy bg-navy text-paper" : "border-line text-navy hover:border-navy"
  }`;

function Choice({
  list,
  value,
  onChange,
  lang,
  price,
}: {
  list: Option[];
  value: string;
  onChange: (id: string) => void;
  lang: Locale;
  /** Price label for an option, when the builder shows prices. */
  price?: (o: Option) => string | null;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {list.map((o) => (
        <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onChange(o.id)} className={pill(value === o.id)}>
          <span className="block text-sm font-semibold">{pick(o.label, lang)}</span>
          {o.note && <span className={`block text-xs ${value === o.id ? "text-white/70" : "text-navy/55"}`}>{pick(o.note, lang)}</span>}
          {price?.(o) && <span className={`mt-1 block text-xs font-semibold ${value === o.id ? "text-[#e0c9a3]" : "text-brass"}`}>{price(o)}</span>}
        </button>
      ))}
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line pt-8">
      <h2 className="flex items-baseline gap-4 font-serif text-3xl text-navy">
        <span className="font-serif text-xl italic text-brass">{String(n).padStart(2, "0")}</span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

/** Request builder: the customer picks options per step and sends a request. Priced builders also show list prices and an estimated total. */
export function PoolBuilder({ lang, t, config, intro }: Props) {
  const { steps } = config;
  const [picked, setPicked] = useState<Record<string, string>>(() =>
    Object.fromEntries(steps.filter((s) => s.kind !== "multi").map((s) => [s.id, s.initial ?? s.options[0].id])),
  );
  const [chosen, setChosen] = useState<Record<string, string[]>>({});
  const [location, setLocation] = useState(locations[0].id);
  const [timeframe, setTimeframe] = useState(timeframes[1].id);
  const [notes, setNotes] = useState("");
  const [contact, setContact] = useState({ name: "", email: "", phone: "" });
  const [error, setError] = useState(false);

  const label = (list: Option[], id: string) => pick(list.find((o) => o.id === id)!.label, lang);
  const pickedOption = (stepId: string) => {
    const step = steps.find((s) => s.id === stepId);
    return step?.options.find((o) => o.id === picked[stepId]);
  };
  const product = pick(config.product, lang);

  // Prices (priced builders only): list prices in euros excl. VAT.
  const priced = !!config.priced;
  const eur = (n: number) => new Intl.NumberFormat(lang, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
  const optionPrice = (o: Option) => (o.priceFrom ? `${t.from} ${eur(o.price ?? 0)}` : eur(o.price ?? 0));
  /** "+€800" on add-ons, "€13,500" on models, nothing on free options. */
  const priceTag = (o: Option, base = false) =>
    !priced || !o.price ? null : base ? optionPrice(o) : o.priceFrom ? `+ ${optionPrice(o)}` : `+${eur(o.price)}`;
  const stepTotal = (s: (typeof steps)[number]) =>
    s.kind === "multi"
      ? s.options.filter((o) => (chosen[s.id] ?? []).includes(o.id)).reduce((sum, o) => sum + (o.price ?? 0), 0)
      : (s.options.find((o) => o.id === picked[s.id])?.price ?? 0);
  const stepFrom = (s: (typeof steps)[number]) =>
    s.kind === "multi" ? s.options.some((o) => o.priceFrom && (chosen[s.id] ?? []).includes(o.id)) : !!pickedOption(s.id)?.priceFrom;
  const total = steps.reduce((sum, s) => sum + stepTotal(s), 0);
  // A model without a price (custom size) is quoted on request: no total.
  const onRequest = priced && steps.some((s) => s.kind === "model" && !pickedOption(s.id)?.price);
  const totalFrom = steps.some(stepFrom);
  const heading = `${product} ${label(steps.find((s) => s.id === config.titleStep)!.options, picked[config.titleStep])}`;

  const summary: [string, string, string?][] = [
    ...steps.map((s): [string, string, string?] => [
      pick(s.title, lang),
      s.kind === "multi"
        ? (chosen[s.id] ?? []).map((id) => label(s.options, id)).join(", ") || t.noneSelected
        : label(s.options, picked[s.id]),
      priced && stepTotal(s) ? (stepFrom(s) ? `${t.from} ${eur(stepTotal(s))}` : eur(stepTotal(s))) : undefined,
    ]),
    [t.location, label(locations, location)],
    [t.timeframe, label(timeframes, timeframe)],
  ];
  const totalText = onRequest ? t.onRequest : `${totalFrom ? `${t.from} ` : ""}${eur(total)} ${t.exclVat}`;

  const message = () => {
    const lines = [t.greeting, "", heading, ...summary.map(([k, v, price]) => `${k}: ${v}${price ? ` (${price})` : ""}`)];
    if (priced) lines.push(`${t.estimate}: ${totalText}`);
    if (notes.trim()) lines.push(`${t.notes} ${notes.trim()}`);
    lines.push("", `${t.name}: ${contact.name}`);
    if (contact.email) lines.push(`${t.email}: ${contact.email}`);
    if (contact.phone) lines.push(`${t.phone}: ${contact.phone}`);
    return lines.join("\n");
  };

  const valid = () => {
    const ok = contact.name.trim() !== "" && (contact.email.trim() !== "" || contact.phone.trim() !== "");
    setError(!ok);
    return ok;
  };
  const sendEmail = () => {
    if (!valid()) return;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${t.subject}: ${heading}`)}&body=${encodeURIComponent(message())}`;
  };
  const sendWhatsapp = () => {
    if (!valid()) return;
    // Mallorca requests go to the Mallorca office, everything else to Estepona.
    const line = whatsappLine(location === "mallorca" ? "mallorca" : "estepona");
    window.open(`https://wa.me/${line.number}?text=${encodeURIComponent(message())}`, "_blank", "noopener");
  };

  const field = "w-full border-b border-navy/25 bg-transparent px-0 py-3 text-[15px] text-navy outline-none transition focus:border-navy";

  // Simple top view, drawn when the chosen size has dimensions. Scaled to the largest size of this pool type.
  const sizeStep = steps.find((s) => s.id === "size");
  const sz = pickedOption("size");
  const maxLength = Math.max(...(sizeStep?.options.map((o) => o.length ?? 0) ?? [0]));
  const scale = maxLength ? Math.min(300 / maxLength, 150 / Math.max(...sizeStep!.options.map((o) => o.width ?? 0))) : 0;
  const w = (sz?.length ?? 0) * scale;
  const h = (sz?.width ?? 0) * scale;
  const stair = picked.stairs;
  const finishHex = pickedOption("finish")?.hex ?? "#9fd6ec";

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-10">
        <p className="max-w-2xl text-lg leading-relaxed text-navy/75">{intro ?? t.intro}</p>

        {steps.map((step, i) => (
          <Step key={step.id} n={i + 1} title={pick(step.title, lang)}>
            {step.hint && <p className="-mt-2 mb-4 text-sm text-navy/55">{pick(step.hint, lang)}</p>}
            {step.kind === "model" && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {step.options.map((o) => {
                  const on = picked[step.id] === o.id;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setPicked((p) => ({ ...p, [step.id]: o.id }))}
                      className={`group flex flex-col border text-left transition duration-300 ${on ? "border-navy ring-1 ring-navy" : "border-line hover:border-navy"}`}
                    >
                      {o.image ? (
                        <span className="relative block aspect-[4/3] bg-white">
                          <Image src={o.image} alt="" fill sizes="(min-width: 1280px) 22vw, (min-width: 640px) 40vw, 90vw" className="object-contain p-3" />
                        </span>
                      ) : (
                        // Custom size: an outline with measuring marks instead of a drawing.
                        <span className="flex aspect-[4/3] items-center justify-center bg-white" aria-hidden="true">
                          <svg viewBox="0 0 160 120" className="h-2/3 w-2/3 text-navy/35">
                            <rect x="30" y="25" width="100" height="70" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 5" />
                            <path d="M30 108h100M30 104v8M130 104v8M142 25v70M138 25h8M138 95h8" stroke="currentColor" strokeWidth="1.5" />
                          </svg>
                        </span>
                      )}
                      <span className={`block flex-1 px-4 py-4 ${on ? "bg-navy text-paper" : ""}`}>
                        <span className="block font-serif text-2xl">{pick(o.label, lang)}</span>
                        {o.note && <span className={`mt-1 block text-xs ${on ? "text-white/70" : "text-navy/60"}`}>{pick(o.note, lang)}</span>}
                        {priced && !o.price && <span className={`mt-3 block text-sm font-semibold ${on ? "text-[#e0c9a3]" : "text-brass"}`}>{t.onRequest}</span>}
                        {priceTag(o, true) && (
                          <span className={`mt-3 block text-sm font-semibold ${on ? "text-[#e0c9a3]" : "text-brass"}`}>
                            {priceTag(o, true)} <span className="font-normal opacity-70">{t.exclVat}</span>
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
            {step.kind === "choice" && (
              <Choice
                list={step.options}
                value={picked[step.id]}
                onChange={(id) => setPicked((p) => ({ ...p, [step.id]: id }))}
                lang={lang}
                price={(o) => priceTag(o)}
              />
            )}
            {step.kind === "swatch" && (
              <div className="flex flex-wrap gap-3">
                {step.options.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={picked[step.id] === f.id}
                    onClick={() => setPicked((p) => ({ ...p, [step.id]: f.id }))}
                    className={`flex items-center gap-3 border py-2 pl-2 pr-4 text-sm transition duration-300 ${
                      picked[step.id] === f.id ? "border-navy" : "border-line hover:border-navy"
                    }`}
                  >
                    <span className="h-7 w-7 border border-black/10" style={{ background: f.hex }} />
                    {pick(f.label, lang)}
                  </button>
                ))}
              </div>
            )}
            {step.kind === "multi" && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {step.options.map((o) => {
                  const list = chosen[step.id] ?? [];
                  const on = list.includes(o.id);
                  return (
                    <label key={o.id} className={`flex cursor-pointer items-center gap-3 border px-4 py-4 text-sm transition duration-300 ${on ? "border-navy" : "border-line hover:border-navy"}`}>
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => setChosen((c) => ({ ...c, [step.id]: on ? list.filter((x) => x !== o.id) : [...list, o.id] }))}
                        className="h-4 w-4 accent-[#0b1f2a]"
                      />
                      <span className="flex-1">
                        {pick(o.label, lang)}
                        {o.note && <span className="block text-xs text-navy/55">{pick(o.note, lang)}</span>}
                      </span>
                      {priceTag(o) && <span className="text-xs font-semibold text-brass">{priceTag(o)}</span>}
                    </label>
                  );
                })}
              </div>
            )}
          </Step>
        ))}
        <Step n={steps.length + 1} title={t.steps.project}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-[11px] uppercase tracking-[0.16em] text-navy/55">
              {t.location}
              <select value={location} onChange={(e) => setLocation(e.target.value)} className={`${field} mt-1`}>
                {locations.map((o) => <option key={o.id} value={o.id}>{pick(o.label, lang)}</option>)}
              </select>
            </label>
            <label className="text-[11px] uppercase tracking-[0.16em] text-navy/55">
              {t.timeframe}
              <select value={timeframe} onChange={(e) => setTimeframe(e.target.value)} className={`${field} mt-1`}>
                {timeframes.map((o) => <option key={o.id} value={o.id}>{pick(o.label, lang)}</option>)}
              </select>
            </label>
            <label className="text-[11px] uppercase tracking-[0.16em] text-navy/55 sm:col-span-2">
              {t.notes}
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder={t.notesPlaceholder} className={`${field} mt-1`} />
            </label>
          </div>
        </Step>
        <Step n={steps.length + 2} title={t.steps.contact}>
          <div className="grid gap-4 sm:grid-cols-3">
            {(["name", "email", "phone"] as const).map((k) => (
              <label key={k} className="text-[11px] uppercase tracking-[0.16em] text-navy/55">
                {t[k]}
                <input
                  type={k === "email" ? "email" : k === "phone" ? "tel" : "text"}
                  autoComplete={k === "phone" ? "tel" : k}
                  value={contact[k]}
                  onChange={(e) => setContact((c) => ({ ...c, [k]: e.target.value }))}
                  className={`${field} mt-1`}
                />
              </label>
            ))}
          </div>
        </Step>
      </div>

      {/* Summary: sticky on desktop */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="bg-ink p-7 text-white">
          <p className="eyebrow !text-[#c2a477]">{t.summary}</p>
          <p className="mt-2 font-serif text-4xl">{heading}</p>

          {pickedOption(config.titleStep)?.plan && (
            <figure className="mt-5 bg-white p-2">
              <Image
                src={pickedOption(config.titleStep)!.plan!}
                alt={`${t.planAlt} ${heading}`}
                width={600}
                height={450}
                sizes="22rem"
                className="mx-auto h-auto max-h-32 w-auto"
              />
            </figure>
          )}

          {w > 0 && (
          <figure className="mt-5">
            <svg viewBox="0 0 320 170" className="w-full" role="img" aria-label={t.drawing}>
              <rect x="0" y="0" width="320" height="170" fill="rgba(255,255,255,0.04)" />
              <g transform={`translate(${(320 - w) / 2} ${(170 - h) / 2})`}>
                <rect width={w} height={h} rx="3" fill={finishHex} stroke="#c2a477" strokeOpacity="0.8" />
                <rect width={w} height={h} rx="3" fill="url(#water)" />
                {stair === "corner" && <path d={`M0 0 h${h * 0.45} L0 ${h * 0.45} Z`} fill="#fff" opacity="0.75" />}
                {stair === "full-width" && <rect width={h * 0.28} height={h} fill="#fff" opacity="0.75" />}
                {stair === "roman" && <path d={`M0 ${h * 0.25} a${h * 0.25} ${h * 0.25} 0 0 1 0 ${h * 0.5} Z`} transform={`translate(0 0)`} fill="#fff" opacity="0.75" />}
              </g>
              <defs>
                <linearGradient id="water" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
                  <stop offset="1" stopColor="#0e7c86" stopOpacity="0.25" />
                </linearGradient>
              </defs>
            </svg>
            <figcaption className="mt-1 text-center text-[11px] text-white/40">{t.drawing}</figcaption>
          </figure>
          )}

          <dl className="mt-5 divide-y divide-white/10 text-sm">
            {summary.map(([k, v, price]) => (
              <div key={k} className={`grid gap-3 py-2 ${priced ? "grid-cols-[6.5rem_1fr_auto]" : "grid-cols-[6.5rem_1fr]"}`}>
                <dt className="text-white/50">{k}</dt>
                <dd className="text-white">{v}</dd>
                {priced && <dd className="text-right tabular-nums text-white/80">{price ?? ""}</dd>}
              </div>
            ))}
          </dl>

          {priced && (
            <div className="mt-4 border-t border-white/25 pt-4">
              <p className="flex items-baseline justify-between gap-3">
                <span className="text-sm text-white/60">{t.estimate}</span>
                <span className="font-serif text-3xl tabular-nums" aria-live="polite">
                  {onRequest ? t.onRequest : `${totalFrom ? `${t.from} ` : ""}${eur(total)}`}
                </span>
              </p>
              {!onRequest && <p className="mt-1 text-right text-xs text-white/50">{t.exclVat}</p>}
              <p className="mt-3 text-xs leading-relaxed text-white/45">{t.priceNote}</p>
            </div>
          )}

          {error && <p role="alert" className="mt-4 text-sm text-[#f0b4a0]">{t.required}</p>}
          <div className="mt-5 grid gap-3">
            <button type="button" onClick={sendEmail} className="btn btn-light w-full">{t.send} <span className="arrow">→</span></button>
            <button type="button" onClick={sendWhatsapp} className="btn btn-ghost w-full">{t.sendWhatsapp}</button>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-white/45">{t.sendNote}</p>
        </div>
      </aside>
    </div>
  );
}
