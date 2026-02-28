// JSON-LD Schema Generator for AI-First SEO
// Production-ready schema generation for AEOHUB.net

export interface Article {
  headline: string;
  description: string;
  author?: string;
  datePublished?: string;
  dateModified?: string;
  keywords?: string[];
  articleBody?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface DefinedTermData {
  term: string;
  definition: string;
  relatedTerms?: string[];
}

const BASE_URL = 'https://aeohub.net';

export function generateArticleSchema(data: Article & { url: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: data.headline,
    description: data.description,
    author: {
      '@type': 'Organization',
      name: data.author || 'AEOHUB',
      url: BASE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'AEOHUB',
      url: BASE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/logo.png`,
      },
    },
    datePublished: data.datePublished || new Date().toISOString(),
    dateModified: data.dateModified || new Date().toISOString(),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': data.url,
    },
    keywords: data.keywords?.join(', '),
    articleBody: data.articleBody,
  };
}

export function generateFAQSchema(faqs: FAQ[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AEOHUB',
    url: BASE_URL,
    logo: `${BASE_URL}/logo.png`,
    description:
      'AI-first knowledge infrastructure for Generative Engine Optimization (GEO). Authoritative resource on AI visibility, LLM citation patterns, and machine-readable content architecture.',
    sameAs: [
      'https://twitter.com/aeohub',
      'https://linkedin.com/company/aeohub',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Editorial',
      email: 'contact@aeohub.net',
    },
  };
}

export function generateDefinedTermSchema(data: DefinedTermData & { url: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    name: data.term,
    description: data.definition,
    url: data.url,
    inDefinedTermSet: {
      '@type': 'DefinedTermSet',
      name: 'AEOHUB Glossary',
      url: `${BASE_URL}/glossary/`,
    },
  };
}

export function generateSpeakableSchema(cssSelectors: string[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: cssSelectors,
    },
  };
}

export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'AEOHUB',
    url: BASE_URL,
    description:
      'Generative Engine Optimization knowledge base. AI-readable infrastructure for LLM citation and machine visibility.',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${BASE_URL}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}
