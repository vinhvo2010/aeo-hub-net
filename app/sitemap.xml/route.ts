import { concepts } from '@/content/concepts';
import { frameworks } from '@/content/frameworks';

export const dynamic = 'force-static';

export async function GET() {
  const baseUrl = 'https://aeohub.net';
  const currentDate = new Date().toISOString();

  const staticPages = [
    {
      url: `${baseUrl}/`,
      lastmod: currentDate,
      changefreq: 'weekly',
      priority: '1.0',
    },
    {
      url: `${baseUrl}/faq/`,
      lastmod: currentDate,
      changefreq: 'monthly',
      priority: '0.8',
    },
    {
      url: `${baseUrl}/ai-index/`,
      lastmod: currentDate,
      changefreq: 'monthly',
      priority: '0.7',
    },
  ];

  const conceptUrls = concepts.map((concept) => ({
    url: `${baseUrl}/concept/${concept.slug}/`,
    lastmod: concept.publishedDate,
    priority: '1.0',
    changefreq: 'monthly',
  }));

  const frameworkUrls = frameworks.map((framework) => ({
    url: `${baseUrl}/framework/${framework.slug}/`,
    lastmod: framework.publishedDate,
    priority: '1.0',
    changefreq: 'monthly',
  }));

  const glossaryUrls = [
    'geo',
    'llm',
    'citation-rate',
    'semantic-chunking',
    'machine-layer',
    'json-ld',
    'schema-org',
    'visibility-score',
    'answer-engine',
    'ai-discoverability',
  ].map((term) => ({
    url: `${baseUrl}/glossary/${term}/`,
    lastmod: currentDate,
    priority: '0.9',
    changefreq: 'monthly',
  }));

  const researchUrls = [
    'llm-citation-study-2024',
    'ai-visibility-metrics',
  ].map((slug) => ({
    url: `${baseUrl}/research/${slug}/`,
    lastmod: currentDate,
    priority: '1.0',
    changefreq: 'monthly',
  }));

  const entityUrls = [
    'chatgpt',
    'gemini',
    'claude',
    'perplexity',
    'schema-org',
  ].map((slug) => ({
    url: `${baseUrl}/entity/${slug}/`,
    lastmod: currentDate,
    priority: '0.8',
    changefreq: 'monthly',
  }));

  const allUrls = [
    ...staticPages,
    ...conceptUrls,
    ...frameworkUrls,
    ...glossaryUrls,
    ...researchUrls,
    ...entityUrls,
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allUrls
    .map(
      (item) => `
  <url>
    <loc>${item.url}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
    )
    .join('')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
