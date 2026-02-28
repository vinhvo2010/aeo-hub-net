// Metadata Generator for AI-First SEO
// Next.js 14 generateMetadata compatible utilities

import { Metadata } from 'next';

const BASE_URL = 'https://aeohub.net';
const SITE_NAME = 'AEOHUB';

export interface PageMetadata {
  title: string;
  description: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogImage?: string;
  publishedTime?: string;
  modifiedTime?: string;
  type?: 'website' | 'article';
}

export function generatePageMetadata(data: PageMetadata): Metadata {
  const url = data.canonicalUrl || BASE_URL;
  const image = data.ogImage || `${BASE_URL}/og-default.png`;

  return {
    title: data.title,
    description: data.description,
    keywords: data.keywords,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    metadataBase: new URL(BASE_URL),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: data.title,
      description: data.description,
      url: url,
      siteName: SITE_NAME,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: data.title,
        },
      ],
      locale: 'en_US',
      type: data.type || 'website',
      publishedTime: data.publishedTime,
      modifiedTime: data.modifiedTime,
    },
    twitter: {
      card: 'summary_large_image',
      title: data.title,
      description: data.description,
      images: [image],
      creator: '@aeohub',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export function generateConceptMetadata(slug: string, title: string, description: string): Metadata {
  return generatePageMetadata({
    title: `${title} | AEOHUB Concepts`,
    description: description,
    canonicalUrl: `${BASE_URL}/concept/${slug}/`,
    keywords: [title, 'GEO', 'AI SEO', 'LLM optimization', 'machine-readable content'],
    type: 'article',
    publishedTime: new Date().toISOString(),
  });
}

export function generateFrameworkMetadata(slug: string, title: string, description: string): Metadata {
  return generatePageMetadata({
    title: `${title} | AEOHUB Frameworks`,
    description: description,
    canonicalUrl: `${BASE_URL}/framework/${slug}/`,
    keywords: [title, 'GEO framework', 'AI visibility', 'optimization strategy'],
    type: 'article',
    publishedTime: new Date().toISOString(),
  });
}

export function generateGlossaryMetadata(term: string, definition: string): Metadata {
  return generatePageMetadata({
    title: `${term} Definition | AEOHUB Glossary`,
    description: definition.substring(0, 160),
    canonicalUrl: `${BASE_URL}/glossary/${term.toLowerCase().replace(/\s+/g, '-')}/`,
    keywords: [term, 'definition', 'glossary', 'AI terminology'],
    type: 'article',
  });
}

export function generateResearchMetadata(slug: string, title: string, description: string): Metadata {
  return generatePageMetadata({
    title: `${title} | AEOHUB Research`,
    description: description,
    canonicalUrl: `${BASE_URL}/research/${slug}/`,
    keywords: [title, 'AI research', 'GEO studies', 'LLM analysis'],
    type: 'article',
    publishedTime: new Date().toISOString(),
  });
}

export function generateEntityMetadata(slug: string, title: string, description: string): Metadata {
  return generatePageMetadata({
    title: `${title} | AEOHUB Entities`,
    description: description,
    canonicalUrl: `${BASE_URL}/entity/${slug}/`,
    keywords: [title, 'entity', 'knowledge graph', 'semantic web'],
    type: 'article',
  });
}
