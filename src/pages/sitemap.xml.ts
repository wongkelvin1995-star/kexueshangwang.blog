import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import brands from '@/data/brands.json';

const SITE = 'https://kexueshangwang.blog';

export const GET: APIRoute = async () => {
  const articles = await getCollection('articles', ({ data }) => !data.draft);

  const urls: Array<{ loc: string; lastmod: string; priority: string }> = [
    { loc: `${SITE}/`, lastmod: '2026-11-27', priority: '1.0' },
    { loc: `${SITE}/wiki/`, lastmod: '2026-11-27', priority: '0.9' },
    { loc: `${SITE}/beginner/`, lastmod: '2026-11-27', priority: '0.9' },
    { loc: `${SITE}/tools/`, lastmod: '2026-11-27', priority: '0.9' },
    { loc: `${SITE}/tutorials/`, lastmod: '2026-11-27', priority: '0.9' },
    { loc: `${SITE}/clients/`, lastmod: '2026-11-27', priority: '0.9' },
    { loc: `${SITE}/devices/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/devices/windows/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/devices/macos/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/devices/android/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/devices/ios/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/network/`, lastmod: '2026-11-27', priority: '0.9' },
    { loc: `${SITE}/protocols/`, lastmod: '2026-11-27', priority: '0.9' },
    { loc: `${SITE}/recommend/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/brands/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/plans/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/security/`, lastmod: '2026-11-27', priority: '0.9' },
    { loc: `${SITE}/troubleshooting/`, lastmod: '2026-11-27', priority: '0.9' },
    { loc: `${SITE}/topics/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/topics/stability/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/topics/performance/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/topics/nodes/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/topics/dedicated-lines/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/topics/reviews/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/topics/purchase-risk/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/scenarios/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/scenarios/ai/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/scenarios/streaming/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/scenarios/work/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/scenarios/study/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/scenarios/gaming/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/articles/`, lastmod: '2026-11-27', priority: '0.8' },
    { loc: `${SITE}/categories/`, lastmod: '2026-11-27', priority: '0.6' },
    { loc: `${SITE}/archives/`, lastmod: '2026-11-27', priority: '0.6' },
    { loc: `${SITE}/about/`, lastmod: '2026-11-27', priority: '0.5' },
    { loc: `${SITE}/contact/`, lastmod: '2026-11-27', priority: '0.5' },
    { loc: `${SITE}/disclosure/`, lastmod: '2026-11-27', priority: '0.5' },
    { loc: `${SITE}/privacy/`, lastmod: '2026-11-27', priority: '0.5' },
    { loc: `${SITE}/sitemap/`, lastmod: '2026-11-27', priority: '0.6' },
  ];

  for (const a of articles) {
    const slug = a.data.slug || a.id;
    urls.push({
      loc: `${SITE}/articles/${slug}/`,
      lastmod: a.data.updatedAt || a.data.publishedAt,
      priority: '0.8',
    });
  }

  for (const b of brands) {
    urls.push({
      loc: `${SITE}/brands/${b.slug}/`,
      lastmod: b.retrievalDate,
      priority: '0.7',
    });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
