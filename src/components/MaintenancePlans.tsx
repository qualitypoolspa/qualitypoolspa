import Link from "next/link";
import { ContactButtons } from "@/components/ContactButtons";
import { maintenanceText as t, poolPlans, spaPlans, type Plan } from "@/data/maintenance";
import { href, pick, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const eur = (lang: Locale, n: number) =>
  new Intl.NumberFormat(lang, { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

function PlanCard({ plan, lang }: { plan: Plan; lang: Locale }) {
  const name = pick(plan.name, lang);
  return (
    <article
      data-reveal="up"
      className={`flex flex-col border p-8 md:p-10 ${plan.featured ? "border-navy bg-white/60" : "border-line"}`}
    >
      <h4 className="font-serif text-2xl text-navy md:text-3xl">{name}</h4>
      {plan.priceNote && <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-navy/60">{pick(plan.priceNote, lang)}</p>}
      <p className={`font-serif text-5xl text-navy md:text-6xl ${plan.priceNote ? "mt-2" : "mt-6"}`}>{eur(lang, plan.price)}</p>
      {plan.perVisit && (
        <p className="mt-3 text-sm font-semibold text-brass">{pick(t.perVisit, lang).replace("{price}", eur(lang, plan.perVisit))}</p>
      )}
      <ul className="mt-8 space-y-3 border-t border-line pt-6">
        {plan.items.map((item) => (
          <li key={item.text.en} className={`flex gap-3 leading-relaxed ${item.included ? "text-navy/80" : "text-navy/55"}`}>
            <span aria-hidden="true" className={item.included ? "text-brass" : "text-navy/40"}>
              {item.included ? "✓" : "–"}
            </span>
            {pick(item.text, lang)}
          </li>
        ))}
      </ul>
    </article>
  );
}

function PlanGroup({ id, name, title, intro, plans, lang, dict }: { id: string; name: string; title: string; intro: string; plans: Plan[]; lang: Locale; dict: Dictionary }) {
  return (
    <div id={id} className={`scroll-mt-28 ${title ? "mt-14" : "mt-6"}`}>
      {title && <h3 data-reveal="up" className="font-serif text-3xl text-navy md:text-4xl">{title}</h3>}
      <p data-reveal="up" className={`max-w-xl leading-relaxed text-navy/70 ${title ? "mt-3" : ""}`}>{intro}</p>
      <div className={`mt-8 grid gap-6 ${plans.length > 1 ? "md:grid-cols-3" : "md:max-w-xl"}`}>
        {plans.map((p) => (
          <PlanCard key={p.id} plan={p} lang={lang} />
        ))}
      </div>
      <ContactButtons dict={dict.contact} product={name} className="mt-8" />
    </div>
  );
}

/**
 * The pool and spa maintenance plans (src/data/maintenance.ts).
 * show="both" on the maintenance page (heading={false}: the page hero has it) and the services page; "spa" or "pool" on the product pages, with a link to all plans.
 */
export function MaintenancePlans({ lang, dict, show = "both", heading = true }: { lang: Locale; dict: Dictionary; show?: "both" | "spa" | "pool"; heading?: boolean }) {
  return (
    <section id="maintenance" className="mx-auto max-w-[90rem] scroll-mt-28 px-5 py-16 md:px-8 md:py-20">
      <div className={heading ? "border-t border-line pt-12" : ""}>
        {heading && (
          <>
            <p data-reveal="up" className="eyebrow">{pick(t.eyebrow, lang)}</p>
            <h2 data-reveal="up" className="mt-4 font-serif text-4xl leading-[1.05] text-navy md:text-6xl">
              {show === "spa" ? pick(t.spaTitle, lang) : show === "pool" ? pick(t.poolTitle, lang) : pick(t.title, lang)}
            </h2>
            {show === "both" && <p data-reveal="up" className="mt-5 max-w-2xl leading-relaxed text-navy/70">{pick(t.intro, lang)}</p>}
          </>
        )}
        {show !== "pool" && (
          <PlanGroup
            id="spa"
            name={pick(t.spaTitle, lang)}
            title={show === "both" ? pick(t.spaTitle, lang) : ""}
            intro={pick(t.spaIntro, lang)}
            plans={spaPlans}
            lang={lang}
            dict={dict}
          />
        )}
        {show !== "spa" && (
          <PlanGroup
            id="pool"
            name={pick(t.poolTitle, lang)}
            title={show === "both" ? pick(t.poolTitle, lang) : ""}
            intro={pick(t.poolIntro, lang)}
            plans={poolPlans}
            lang={lang}
            dict={dict}
          />
        )}
        {show !== "both" && (
          <Link
            href={href(lang, "/maintenance")}
            className="link-line mt-10 inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-navy"
          >
            {pick(t.seeAll, lang)} →
          </Link>
        )}
      </div>
    </section>
  );
}
