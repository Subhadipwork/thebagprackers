import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { photo } from "@/constants/site";
import { destinationPath } from "@/constants/destinations";

type D = { slug: string; name: string; photo: string; alt: string; teaser: string };

/** Large card to the next destination; the photo eases in and the arrow slides on hover. */
export function NextDestination({ next, others }: { next: D; others: D[] }) {
  return (
    <section className="bg-cream pb-20 sm:pb-28">
      <div className="container-page">
        <Link
          href={destinationPath(next.slug)}
          className="group relative isolate flex min-h-[360px] flex-col justify-end overflow-hidden rounded-[32px] p-8 text-cream sm:min-h-[440px] sm:p-12"
        >
          <Image
            src={photo(next.photo, 1600, 900)}
            alt={next.alt}
            fill
            sizes="(min-width: 1200px) 1200px, 100vw"
            className="-z-20 scale-105 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-100"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep via-forest-deep/50 to-forest-deep/10 transition-opacity duration-500 group-hover:opacity-90" />
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Next destination</p>
          <p className="mt-3 flex items-center gap-4 font-display text-4xl font-extrabold sm:text-6xl">
            {next.name}
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sunset transition-transform duration-500 group-hover:translate-x-2 group-hover:-rotate-12 sm:h-14 sm:w-14">
              <ArrowRight className="h-6 w-6" aria-hidden />
            </span>
          </p>
          <p className="mt-3 max-w-xl text-sm text-cream/80 sm:text-base">{next.teaser}</p>
        </Link>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
          <span className="text-muted">Also:</span>
          {others.map((o) => (
            <Link
              key={o.slug}
              href={destinationPath(o.slug)}
              className="rounded-full bg-white px-4 py-2 font-medium text-forest ring-1 ring-forest/10 transition duration-300 hover:-translate-y-0.5 hover:ring-sunset"
            >
              {o.name}
            </Link>
          ))}
          <Link href="/#destinations" className="link-slide ml-auto font-semibold text-forest hover:text-sunset-deep">
            All destinations
          </Link>
        </div>
      </div>
    </section>
  );
}
