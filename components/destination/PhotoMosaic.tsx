import Image from "next/image";
import { Parallax } from "@/components/ui/parallax";
import { photo } from "@/constants/site";

type P = { id: string; alt: string };

const ASPECTS = ["aspect-[4/5]", "aspect-square", "aspect-[3/4]", "aspect-[4/3]", "aspect-[4/5]"];
const SPEEDS = [-30, 40, -15];

function Columns({ photos, count, className }: { photos: P[]; count: number; className: string }) {
  const cols = Array.from({ length: count }, (_, c) => photos.filter((_, i) => i % count === c));
  return (
    <div className={className}>
      {cols.map((col, c) => (
        <Parallax key={c} distance={SPEEDS[c % SPEEDS.length]} className={`flex flex-1 flex-col gap-4 sm:gap-5 ${c === 1 ? "pt-10" : ""}`}>
          {col.map((p) => {
            const i = photos.indexOf(p);
            return (
              <figure key={p.id} className={`group relative overflow-hidden rounded-[24px] ${ASPECTS[i % ASPECTS.length]}`}>
                <Image
                  src={photo(p.id, 900, 1100)}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </figure>
            );
          })}
        </Parallax>
      ))}
    </div>
  );
}

/** Masonry gallery: each column drifts at its own speed as the page scrolls. */
export function PhotoMosaic({ name, photos }: { name: string; photos: P[] }) {
  const shown = photos.slice(0, 6);
  const desktopCols = Math.min(3, shown.length);
  return (
    <section className="overflow-hidden py-20 sm:py-28">
      <div className="container-page">
        <p className="eyebrow">Gallery</p>
        <h2 className="section-title mt-3">{name} in pictures</h2>
        <Columns photos={shown} count={Math.min(2, shown.length)} className="mt-10 flex gap-4 lg:hidden" />
        <Columns photos={shown} count={desktopCols} className="mt-12 hidden gap-5 lg:flex" />
        <p className="mt-8 text-xs text-muted">Illustrative photos from Unsplash. Photos from our own trips are coming soon.</p>
      </div>
    </section>
  );
}
