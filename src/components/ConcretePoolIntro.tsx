import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * How our concrete pools are built (insulated EPS blocks around a concrete core): the system is
 * little known in Spain, so the builder page
 * starts by explaining it, with a photo and a cross-section of the wall.
 */
export function ConcretePoolIntro({ t }: { t: Dictionary["concretePoolIntro"] }) {
  return (
    <div className="mb-20 md:mb-28">
      <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <div>
          <p data-reveal="up" className="eyebrow">{t.eyebrow}</p>
          <h2 data-reveal="up" className="mt-4 font-serif text-4xl leading-[1.05] text-navy md:text-6xl">
            {t.title}
          </h2>
          <p data-reveal="up" className="mt-7 max-w-xl leading-relaxed text-navy/80">{t.p1}</p>
          <p data-reveal="up" className="mt-5 max-w-xl leading-relaxed text-navy/80">{t.p2}</p>
          <ul data-reveal="up" className="mt-8 max-w-xl divide-y divide-line border-y border-line">
            {t.points.map((p) => (
              <li key={p} className="flex gap-4 py-3 text-navy/85">
                <span aria-hidden="true" className="text-brass">—</span>
                {p}
              </li>
            ))}
          </ul>
          <a href="#design" data-reveal="up" className="btn btn-primary mt-10">
            {t.cta} <span className="arrow">↓</span>
          </a>
        </div>

        <div className="flex flex-col gap-8">
          <div data-reveal="up" className="relative aspect-[4/3] overflow-hidden bg-sand">
            <Image src="/site/garden-pool.webp" alt={t.photo} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
          </div>
          <figure data-reveal="up" className="border border-line bg-paper p-5">
            <figcaption className="eyebrow">{t.diagramTitle}</figcaption>
            <WallSection layers={t.layers} />
          </figure>
        </div>
      </div>
    </div>
  );
}

/** Cross-section of the pool wall: ground | EPS | reinforced concrete | EPS | liner | water. */
function WallSection({ layers }: { layers: Dictionary["concretePoolIntro"]["layers"] }) {
  // Layer bands, left to right (x, width).
  const ground = [0, 70];
  const epsOut = [70, 44];
  const core = [114, 70];
  const epsIn = [184, 44];
  const liner = [228, 5];
  const water = [233, 87];
  const top = 20;
  const h = 150;
  const label = (x: number, text: string, row: number) => {
    const y = top + h + 22 + row * 20;
    return (
      <g key={text}>
        <line x1={x} y1={top + h} x2={x} y2={y - 12} stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" />
        <text x={x} y={y} textAnchor={x > 250 ? "end" : x < 40 ? "start" : "middle"} fontSize="11" fill="currentColor">
          {text}
        </text>
      </g>
    );
  };
  return (
    <svg viewBox="0 0 320 240" className="mt-4 w-full text-navy" role="img" aria-label={Object.values(layers).join(", ")}>
      <defs>
        <pattern id="tp-ground" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="#b8a283" />
          <line x1="0" y1="0" x2="0" y2="8" stroke="#8c6d42" strokeWidth="2" />
        </pattern>
        <pattern id="tp-eps" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#fbfaf6" />
          <circle cx="3" cy="3" r="1" fill="#d8cfbf" />
        </pattern>
      </defs>
      <rect x={ground[0]} y={top} width={ground[1]} height={h} fill="url(#tp-ground)" />
      <rect x={epsOut[0]} y={top} width={epsOut[1]} height={h} fill="url(#tp-eps)" stroke="#d8cfbf" />
      <rect x={core[0]} y={top} width={core[1]} height={h} fill="#a8adac" />
      {/* Reinforcement bars in the concrete core */}
      <line x1={core[0] + core[1] / 2} y1={top + 6} x2={core[0] + core[1] / 2} y2={top + h - 6} stroke="#4c555b" strokeWidth="3" />
      {[0.25, 0.5, 0.75].map((f) => (
        <circle key={f} cx={core[0] + core[1] / 2} cy={top + h * f} r="4" fill="#4c555b" />
      ))}
      <rect x={epsIn[0]} y={top} width={epsIn[1]} height={h} fill="url(#tp-eps)" stroke="#d8cfbf" />
      <rect x={liner[0]} y={top} width={liner[1]} height={h} fill="#2f5f63" />
      <rect x={water[0]} y={top + 14} width={water[1]} height={h - 14} fill="#9fd6ec" fillOpacity="0.7" />
      <path d={`M${water[0]} ${top + 14} q11 -5 22 0 t22 0 t22 0 t21 0`} fill="none" stroke="#3e8fd6" strokeWidth="1.2" />
      {label(ground[0] + 4, layers.ground, 0)}
      {label(epsOut[0] + epsOut[1] / 2, layers.eps, 1)}
      {label(core[0] + core[1] / 2, layers.concrete, 2)}
      {label(liner[0] + 2, layers.liner, 0)}
      {label(water[0] + water[1] - 4, layers.water, 1)}
    </svg>
  );
}
