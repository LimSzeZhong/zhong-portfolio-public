import type { APIRoute } from 'astro';
import { getOrderedPublishedBuilds } from '@/lib/builds';

export const GET: APIRoute = async ({ site }) => {
  const origin = site?.toString().replace(/\/$/, '') ?? 'https://limsz.com';
  const workEntries = await getOrderedPublishedBuilds();

  const staticRoutes = [
    { path: '/', priority: '1.0', changefreq: 'monthly' },
    { path: '/about', priority: '0.85', changefreq: 'monthly' },
    { path: '/experience', priority: '0.8', changefreq: 'monthly' },
    { path: '/education', priority: '0.8', changefreq: 'monthly' },
    ...workEntries.map((entry) => ({
      path: `/builds/${entry.slug}`,
      priority: '0.8',
      changefreq: 'monthly',
    })),
  ];

  const urls = staticRoutes
    .map(
      (route) => `  <url>
    <loc>${origin}${route.path}</loc>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
