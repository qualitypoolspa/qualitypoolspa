import Image from "next/image";

type Props = { src: string; alt?: string; sizes: string; className?: string; zoom?: boolean };

/**
 * A campaign poster, shown whole (posters carry text and prices, so they are never cropped).
 * A blurred copy of the same image fills the frame around it, whatever the poster's shape.
 */
export function Poster({ src, alt = "", sizes, className = "", zoom = false }: Props) {
  return (
    <div className={`relative overflow-hidden bg-ink ${className}`}>
      <Image src={src} alt="" aria-hidden="true" fill sizes="10vw" className="scale-125 object-cover opacity-70 blur-2xl" />
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={`object-contain ${zoom ? "transition-transform duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]" : ""}`}
      />
    </div>
  );
}
