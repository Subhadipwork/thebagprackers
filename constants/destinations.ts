import { DESTINATIONS } from "@/constants/site";

/**
 * Destination detail pages. Content rules (see docs/the-backpackers-website-context.md):
 * describe each region and its well-known places, but never invent prices, dates, durations,
 * itineraries or guarantees. Trip plans are made with the traveller.
 *
 * Highlight photos are Unsplash photos whose photo page names that place. Places without a
 * verified photo are shown as illustrated cards rather than with a look-alike picture.
 */
export type Highlight = {
  name: string;
  body: string;
  photo?: string;
  alt?: string;
};

export type DestinationDetail = {
  slug: (typeof DESTINATIONS)[number]["slug"];
  region: string;
  hub: { label: string; value: string };
  tagline: string;
  /** One-sentence summary for meta descriptions. */
  summary: string;
  intro: string;
  knownFor: string[];
  goodToKnow?: string;
  highlights: Highlight[];
  gallery: { id: string; alt: string }[];
};

export const DESTINATION_DETAILS: DestinationDetail[] = [
  {
    slug: "meghalaya",
    region: "North-East India",
    hub: { label: "Capital", value: "Shillong" },
    tagline: "The abode of clouds",
    summary:
      "Trips to Meghalaya from Kolkata: living root bridges, waterfalls, caves and crystal-clear rivers in the green hills of North-East India.",
    intro:
      "Meghalaya, whose name means the abode of clouds, is a hill state of rolling green plateaus, deep gorges, waterfalls and caves. Mist drifts over the hills, rivers run clear enough to see the stones below, and the Khasi, Jaintia and Garo communities give the region a culture all its own.",
    knownFor: ["Waterfalls", "Living root bridges", "Caves", "Clear rivers", "Village walks", "Misty plateaus"],
    highlights: [
      {
        name: "Living root bridges",
        body: "Bridges grown from the roots of rubber fig trees by Khasi communities, crossing streams deep in the forest.",
        photo: "1742494267580-e026d3737f65",
        alt: "A living root bridge spanning a forest stream",
      },
      {
        name: "Cherrapunji (Sohra)",
        body: "A plateau of mist, deep valleys and tall waterfalls, often counted among the wettest places on Earth.",
        photo: "1707219004247-0657a598a23d",
        alt: "Kynrem Falls surrounded by green forest near Cherrapunji",
      },
      {
        name: "Shillong",
        body: "The hill capital, with pine-lined roads, viewpoints and waterfalls within easy reach of town.",
        photo: "1609276804051-8c5e906cc430",
        alt: "Waterfalls pouring down a green cliff under white clouds",
      },
      {
        name: "Dawki & the Umngot river",
        body: "A river so clear in calm weather that the boats seem to float on air.",
        photo: "1648998017341-b7ec15989902",
        alt: "A wooden boat on the shore of the river at Dawki",
      },
      {
        name: "Mawlynnong",
        body: "A small village of flower-lined paths and bamboo homes near the Bangladesh border.",
      },
    ],
    gallery: [
      { id: "1779042786612-8bc02f796e3e", alt: "Living root bridges over a jungle river" },
      { id: "1609276804051-8c5e906cc430", alt: "Waterfalls pouring down a green cliff" },
      { id: "1648998017341-b7ec15989902", alt: "A boat on the river at Dawki" },
      { id: "1707219004247-0657a598a23d", alt: "Kynrem Falls near Cherrapunji" },
      { id: "1742494267580-e026d3737f65", alt: "A living root bridge over a stream" },
    ],
  },
  {
    slug: "arunachal-pradesh",
    region: "North-East India",
    hub: { label: "Capital", value: "Itanagar" },
    tagline: "Where the Eastern Himalaya begin",
    summary:
      "Trips to Arunachal Pradesh from Kolkata: Tawang Monastery, high mountain passes, quiet valleys and the cultures of the Eastern Himalaya.",
    intro:
      "India's north-easternmost state is where the Eastern Himalaya rise above deep river valleys. High passes, Buddhist monasteries, pine forests and the traditions of many tribal communities make Arunachal Pradesh one of the most distinctive mountain regions in the country, and one of the least crowded.",
    knownFor: ["Monasteries", "High passes", "Quiet valleys", "Tribal culture", "Pine forests", "Mountain lakes"],
    goodToKnow:
      "Indian travellers need an Inner Line Permit (ILP) to enter Arunachal Pradesh, and visitors from abroad need a Protected Area Permit. We'll go through what's needed when we plan your trip.",
    highlights: [
      {
        name: "Tawang",
        body: "Home to Tawang Monastery, one of the largest Buddhist monasteries in India, set high above the valley.",
        photo: "1776834831114-77b5616f09cb",
        alt: "Tawang Monastery on a hillside with mountains behind",
      },
      {
        name: "Sela Pass",
        body: "A high-altitude pass on the road to Tawang, with a mountain lake near the top.",
      },
      {
        name: "Ziro Valley",
        body: "A wide green valley of rice fields and pine-covered hills, home to the Apatani people.",
      },
      {
        name: "Dirang",
        body: "A quiet riverside valley on the route towards Tawang, surrounded by forested slopes.",
      },
    ],
    gallery: [
      { id: "1776834831114-77b5616f09cb", alt: "Tawang Monastery on a hillside" },
      { id: "1626761627604-f27d98885f4b", alt: "Snow-capped mountain framed by prayer flags" },
    ],
  },
  {
    slug: "kashmir",
    region: "Northern India",
    hub: { label: "Main city", value: "Srinagar" },
    tagline: "Lakes, meadows and snow peaks",
    summary:
      "Trips to Kashmir from Kolkata: Dal Lake and its houseboats, the meadows of Gulmarg, Pahalgam and Sonamarg, and Himalayan valleys that change with the seasons.",
    intro:
      "Kashmir is a Himalayan valley of lakes, meadows and pine forests ringed by snow-capped peaks. Houseboats line the lakes of Srinagar, high meadows open up beneath the mountains, and the whole valley changes colour from one season to the next.",
    knownFor: ["Lakes", "Houseboats", "Meadows", "Mughal gardens", "Pine forests", "Snow peaks"],
    highlights: [
      {
        name: "Srinagar & Dal Lake",
        body: "Shikara rides, houseboats and Mughal gardens along the edge of the lake.",
        photo: "1715457573748-8e8a70b2c1be",
        alt: "Shikara boats floating on Dal Lake",
      },
      {
        name: "Gulmarg",
        body: "A high meadow ringed by mountains, known for its cable car up the slopes.",
        photo: "1696918090117-94d2c742415c",
        alt: "A Gulmarg sign in front of mountains",
      },
      {
        name: "Pahalgam",
        body: "A riverside valley along the Lidder, with pine forests and meadows all around.",
      },
      {
        name: "Sonamarg",
        body: "The meadow of gold, a gateway to glaciers and high mountain trails.",
      },
    ],
    gallery: [
      { id: "1715457573748-8e8a70b2c1be", alt: "Boats on Dal Lake" },
      { id: "1598091383021-15ddea10925d", alt: "A horse grazing in a meadow below snow peaks" },
      { id: "1696918090117-94d2c742415c", alt: "Gulmarg sign in front of the mountains" },
    ],
  },
];

export function getDestination(slug: string) {
  const base = DESTINATIONS.find((d) => d.slug === slug);
  const detail = DESTINATION_DETAILS.find((d) => d.slug === slug);
  if (!base || !detail) return null;
  return { ...base, ...detail };
}

export const destinationPath = (slug: string) => `/destinations/${slug}/`;
