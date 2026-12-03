import type { Dictionary } from "@/i18n/dictionaries";

/** What EP pools are and how a project runs. Shown above the EP pool builder. */
export function EpPoolsIntro({ t }: { t: Dictionary["epPools"] }) {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-[90rem] px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p data-reveal="up" className="eyebrow">{t.eyebrow}</p>
            <h2 data-reveal="up" className="mt-4 max-w-3xl font-serif text-4xl leading-[1.05] text-navy md:text-5xl">{t.title}</h2>
          </div>
          <div data-reveal="up" className="flex items-center gap-5 border border-brass/50 p-6 md:col-span-4 md:col-start-9">
            <span className="font-serif text-6xl leading-none text-brass">35</span>
            <span>
              <span className="block font-semibold text-navy">{t.warranty.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-navy/65">{t.warranty.text}</span>
            </span>
          </div>
        </div>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {t.points.map((p) => (
            <div key={p.title} data-reveal="up" className="border-t border-line pt-6">
              <h3 className="font-serif text-2xl text-navy">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-navy/70">{p.text}</p>
            </div>
          ))}
        </div>

        <h3 data-reveal="up" className="mt-20 font-serif text-3xl text-navy md:text-4xl">{t.processTitle}</h3>
        <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {t.process.map((s, i) => (
            <li key={s.title} data-reveal="up">
              <span className="font-serif text-xl italic text-brass">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-2 font-semibold text-navy">{s.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-navy/65">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
