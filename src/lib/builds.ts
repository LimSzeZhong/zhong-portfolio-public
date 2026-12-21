import { getCollection, type CollectionEntry } from 'astro:content';

/**
 * Single source of truth for published builds ordering across:
 * - Front-page Featured Builds slider (`src/pages/index.astro`)
 * - Case study Previous/Next navigation (`src/pages/builds/[slug].astro`)
 * - XML sitemap (`src/pages/sitemap.xml.ts`)
 */
export async function getOrderedPublishedBuilds(): Promise<CollectionEntry<'work'>[]> {
  const rawEntries = (
    await getCollection('work', ({ data }) => data.status === 'published')
  ).sort((a, b) => a.data.order - b.data.order);

  const dietCoachIndex = rawEntries.findIndex((e) => e.slug === 'whatsapp-diet-coach');
  if (dietCoachIndex > 0) {
    return [
      rawEntries[dietCoachIndex],
      ...rawEntries.slice(0, dietCoachIndex),
      ...rawEntries.slice(dietCoachIndex + 1),
    ];
  }
  return rawEntries;
}
