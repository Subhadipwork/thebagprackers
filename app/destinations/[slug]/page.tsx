import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Compass, Info, MapPin, Users } from "lucide-react";
import Contact from "@/components/Contact";
import { HeroBackdrop, HeroForeground } from "@/components/HeroParallax";
import { HighlightsScroller } from "@/components/destination/HighlightsScroller";
import { NextDestination } from "@/components/destination/NextDestination";
import { PhotoMosaic } from "@/components/destination/PhotoMosaic";
import { ScrollRevealText } from "@/components/destination/ScrollRevealText";
import { BlurFade } from "@/components/ui/blur-fade";
import { RevealText } from "@/components/ui/reveal-text";
import { TiltCard } from "@/components/ui/tilt-card";
import { DESTINATIONS, SITE, SITE_URL, TOUR_TYPES, photo } from "@/constants/site";
import { DESTINATION_DETAILS, destinationPath, getDestination } from "@/constants/destinations";

export const dynamicParams = false;

export function generateStaticParams() {
  return DESTINATION_DETAILS.map((d) => ({ slug: d.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = getDestination((await params).slug);
  if (!d) return {};
  const title = `${d.name} Trips from Kolkata | ${SITE.name}`;
  const url = destinationPath(d.slug);
  return {
    title: { absolute: title },
    description: d.summary,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: d.summary,
      url,
      type: "website",
      images: [{ url: photo(d.photo, 1200, 630), width: 1200, height: 630, alt: d.alt }],
    },
    twitter: { card: "summary_large_image", title, description: d.summary, images: [photo(d.photo, 1200, 630)] },
  };
}

export default async function DestinationPage({ params }: Props) {
  const d = getDestination((await params).slug);
  if (!d) notFound();

  const index = DESTINATIONS.findIndex((x) => x.slug === d.slug);
  const next = DESTINATIONS[(index + 1) % DESTINATIONS.length];
  const others = DESTINATIONS.filter((x) => x.slug !== d.slug && x.slug !== next.slug);
  const url = `${SITE_URL}${destinationPath(d.slug)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristDestination",
        "@id": `${url}#destination`,
        name: d.name,
        description: d.intro,
        url,
        image: photo(d.photo, 1200, 630),
        containedInPlace: { "@type": "Country", name: "India" },
        includesAttraction: d.highlights.map((h) => ({ "@type": "TouristAttraction", name: h.name, description: h.body })),
        provider: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Destinations", item: `${SITE_URL}/#destinations` },
          { "@type": "ListItem", position: 3, name: d.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative isolate -mt-[72px] overflow-hidden">
        <HeroBackdrop>
          <Image
            src={photo(d.photo, 2000)}
            alt={d.alt}
            fill
            preload
            fetchPriority="high"
            quality={35}
            sizes="100vw"
            className="dest-zoom object-cover"
          />
        </HeroBackdrop>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep via-forest-deep/40 to-forest-deep/30" />

        <div className="container-page flex min-h-[100svh] flex-col justify-end pb-16 pt-32 sm:pb-20">
          <HeroForeground className="hero-stagger max-w-4xl text-cream">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-cream/75">
              <Link href="/" className="hover:text-gold">Home</Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden />
              <Link href="/#destinations" className="hover:text-gold">Destinations</Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden />
              <span aria-current="page" className="text-gold">{d.name}</span>
            </nav>
            <p className="mt-6 font-script text-3xl text-gold sm:text-4xl">{d.tagline}</p>
            <h1 className="mt-1 font-display text-6xl font-extrabold leading-[0.95] tracking-tight sm:text-8xl lg:text-9xl">
              {d.name}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg">{d.teaser}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#contact" className="btn-primary px-7 py-3.5">
                Plan a trip to {d.name}
              </a>
              <a href="#places" className="btn-ghost-light px-7 py-3.5">
                Explore places
              </a>
              <span className="ml-1 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-xs font-semibold text-cream ring-1 ring-white/20 backdrop-blur">
                <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden />
                {d.region} · {d.hub.label}: {d.hub.value}
              </span>
            </div>
          </HeroForeground>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow">About {d.name}</p>
            <ScrollRevealText
              text={d.intro}
              className="mt-5 font-display text-2xl font-semibold leading-snug text-forest sm:text-3xl lg:text-[2.1rem] lg:leading-[1.3]"
            />
          </div>
          <div className="space-y-6 lg:pt-10">
            <BlurFade inView>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Known for</h2>
              <div role="list" className="mt-4 flex flex-wrap gap-2">
                {d.knownFor.map((k, i) => (
                  <BlurFade key={k} inView delay={0.05 * i} className="inline-block">
                    <span role="listitem" className="block rounded-full bg-white px-4 py-2 text-sm font-medium text-forest ring-1 ring-forest/10 transition duration-300 hover:-translate-y-0.5 hover:bg-forest hover:text-cream">
                      {k}
                    </span>
                  </BlurFade>
                ))}
              </div>
            </BlurFade>
            {d.goodToKnow && (
              <BlurFade inView delay={0.2}>
                <div className="flex gap-3 rounded-2xl bg-gold/15 p-5 ring-1 ring-gold/40">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-sunset-deep" aria-hidden />
                  <div>
                    <p className="text-sm font-semibold text-forest">Good to know</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{d.goodToKnow}</p>
                  </div>
                </div>
              </BlurFade>
            )}
            <BlurFade inView delay={0.3}>
              <p className="text-sm leading-relaxed text-muted">
                Every trip is planned with you, around your dates, group and pace. Tour packages and
                departure dates for {d.name} will be published here once they are finalized.
              </p>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* Places */}
      <div id="places" className="scroll-mt-0">
        <HighlightsScroller name={d.name} highlights={d.highlights} />
      </div>

      <PhotoMosaic name={d.name} photos={d.gallery} />

      {/* Ways to travel */}
      <section className="bg-cream pb-20 sm:pb-28">
        <div className="container-page">
          <h2 className="section-title">
            <RevealText text={`Two ways to see ${d.name}`} />
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {TOUR_TYPES.map((t, i) => {
              const Icon = i === 0 ? Users : Compass;
              return (
                <BlurFade key={t.title} inView delay={i * 0.1} className="h-full">
                  <TiltCard className="group relative isolate flex h-full flex-col overflow-hidden rounded-[28px] bg-forest p-8 text-cream sm:p-10">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sunset text-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <h3 className="mt-6 font-display text-2xl font-bold">{t.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-cream/80">{t.body}</p>
                    <a href="#contact" className="btn-primary mt-8 self-start">
                      {t.cta}
                    </a>
                  </TiltCard>
                </BlurFade>
              );
            })}
          </div>
        </div>
      </section>

      <NextDestination next={next} others={others} />

      <Contact destination={d.name} />
    </>
  );
}
