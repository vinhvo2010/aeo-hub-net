// Entity Relationship Graph for Internal Linking
// Defines semantic relationships between content types

export interface EntityRelation {
  concepts: string[];
  frameworks: string[];
  glossary: string[];
  research: string[];
  entities: string[];
}

export type ContentType = 'concept' | 'framework' | 'glossary' | 'research' | 'entity';

// Entity graph mapping for semantic internal linking
export const entityGraph: Record<string, EntityRelation> = {
  // Concepts
  'generative-engine-optimization': {
    concepts: ['llm-citation-patterns', 'semantic-html', 'ai-visibility'],
    frameworks: ['geo-visibility-framework'],
    glossary: ['geo', 'llm', 'semantic-chunking'],
    research: ['llm-citation-study-2024'],
    entities: ['chatgpt', 'gemini', 'claude'],
  },
  'llm-citation-patterns': {
    concepts: ['generative-engine-optimization', 'semantic-html', 'structured-data'],
    frameworks: ['geo-visibility-framework'],
    glossary: ['citation-rate', 'answer-engine', 'llm'],
    research: ['llm-citation-study-2024'],
    entities: ['perplexity', 'chatgpt'],
  },
  'semantic-html': {
    concepts: ['structured-data', 'ai-visibility', 'machine-readable-content'],
    frameworks: ['geo-visibility-framework'],
    glossary: ['semantic-chunking', 'html5', 'microdata'],
    research: ['html-structure-impact'],
    entities: ['googlebot', 'schema-org'],
  },
  'ai-visibility': {
    concepts: ['generative-engine-optimization', 'llm-citation-patterns', 'content-accessibility'],
    frameworks: ['geo-visibility-framework'],
    glossary: ['visibility-score', 'geo', 'ai-discoverability'],
    research: ['ai-visibility-metrics'],
    entities: ['chatgpt', 'gemini'],
  },
  'structured-data': {
    concepts: ['semantic-html', 'json-ld', 'schema-markup'],
    frameworks: ['structured-data-framework'],
    glossary: ['json-ld', 'schema-org', 'microdata'],
    research: ['structured-data-seo-impact'],
    entities: ['schema-org', 'googlebot'],
  },
  'machine-readable-content': {
    concepts: ['semantic-html', 'structured-data', 'ai-visibility'],
    frameworks: ['content-architecture-framework'],
    glossary: ['machine-layer', 'semantic-chunking', 'parsability'],
    research: ['machine-readability-study'],
    entities: ['schema-org'],
  },
  'json-ld': {
    concepts: ['structured-data', 'schema-markup', 'linked-data'],
    frameworks: ['structured-data-framework'],
    glossary: ['json-ld', 'schema-org', 'rdf'],
    research: ['json-ld-adoption-2024'],
    entities: ['schema-org', 'googlebot'],
  },
  'schema-markup': {
    concepts: ['structured-data', 'json-ld', 'semantic-html'],
    frameworks: ['structured-data-framework'],
    glossary: ['schema-org', 'microdata', 'rdfa'],
    research: ['schema-markup-effectiveness'],
    entities: ['schema-org'],
  },
  'content-accessibility': {
    concepts: ['ai-visibility', 'semantic-html', 'machine-readable-content'],
    frameworks: ['content-architecture-framework'],
    glossary: ['accessibility', 'wcag', 'aria'],
    research: ['accessibility-seo-correlation'],
    entities: ['w3c'],
  },
  'linked-data': {
    concepts: ['json-ld', 'structured-data', 'knowledge-graph'],
    frameworks: ['knowledge-graph-framework'],
    glossary: ['rdf', 'sparql', 'semantic-web'],
    research: ['linked-data-web'],
    entities: ['schema-org', 'dbpedia'],
  },

  // Frameworks
  'geo-visibility-framework': {
    concepts: ['generative-engine-optimization', 'ai-visibility', 'llm-citation-patterns'],
    frameworks: ['content-architecture-framework', 'structured-data-framework'],
    glossary: ['geo', 'visibility-score', 'ai-discoverability'],
    research: ['llm-citation-study-2024', 'ai-visibility-metrics'],
    entities: ['chatgpt', 'gemini', 'claude'],
  },
  'structured-data-framework': {
    concepts: ['structured-data', 'json-ld', 'schema-markup'],
    frameworks: ['geo-visibility-framework'],
    glossary: ['json-ld', 'schema-org', 'microdata'],
    research: ['structured-data-seo-impact'],
    entities: ['schema-org', 'googlebot'],
  },
  'content-architecture-framework': {
    concepts: ['machine-readable-content', 'semantic-html', 'content-accessibility'],
    frameworks: ['geo-visibility-framework'],
    glossary: ['information-architecture', 'semantic-chunking'],
    research: ['content-structure-optimization'],
    entities: ['w3c'],
  },
  'knowledge-graph-framework': {
    concepts: ['linked-data', 'entity-relationships', 'semantic-web'],
    frameworks: ['structured-data-framework'],
    glossary: ['knowledge-graph', 'entity', 'ontology'],
    research: ['knowledge-graph-construction'],
    entities: ['google-knowledge-graph', 'wikidata'],
  },

  // Research
  'llm-citation-study-2024': {
    concepts: ['llm-citation-patterns', 'generative-engine-optimization', 'ai-visibility'],
    frameworks: ['geo-visibility-framework'],
    glossary: ['citation-rate', 'llm', 'answer-engine'],
    research: ['ai-visibility-metrics', 'machine-readability-study'],
    entities: ['chatgpt', 'gemini', 'claude', 'perplexity'],
  },
  'ai-visibility-metrics': {
    concepts: ['ai-visibility', 'generative-engine-optimization'],
    frameworks: ['geo-visibility-framework'],
    glossary: ['visibility-score', 'ai-discoverability', 'geo'],
    research: ['llm-citation-study-2024'],
    entities: ['chatgpt', 'gemini'],
  },
  'html-structure-impact': {
    concepts: ['semantic-html', 'structured-data'],
    frameworks: ['content-architecture-framework'],
    glossary: ['semantic-chunking', 'html5'],
    research: ['machine-readability-study'],
    entities: ['googlebot'],
  },
  'structured-data-seo-impact': {
    concepts: ['structured-data', 'json-ld', 'schema-markup'],
    frameworks: ['structured-data-framework'],
    glossary: ['schema-org', 'json-ld'],
    research: ['schema-markup-effectiveness'],
    entities: ['googlebot', 'schema-org'],
  },
  'machine-readability-study': {
    concepts: ['machine-readable-content', 'semantic-html', 'ai-visibility'],
    frameworks: ['content-architecture-framework'],
    glossary: ['machine-layer', 'parsability'],
    research: ['html-structure-impact', 'llm-citation-study-2024'],
    entities: ['chatgpt'],
  },

  // Entities
  'chatgpt': {
    concepts: ['generative-engine-optimization', 'llm-citation-patterns', 'ai-visibility'],
    frameworks: ['geo-visibility-framework'],
    glossary: ['llm', 'answer-engine', 'citation-rate'],
    research: ['llm-citation-study-2024', 'ai-visibility-metrics'],
    entities: ['openai', 'gemini', 'claude'],
  },
  'gemini': {
    concepts: ['generative-engine-optimization', 'llm-citation-patterns', 'ai-visibility'],
    frameworks: ['geo-visibility-framework'],
    glossary: ['llm', 'answer-engine'],
    research: ['llm-citation-study-2024', 'ai-visibility-metrics'],
    entities: ['google', 'chatgpt', 'claude'],
  },
  'claude': {
    concepts: ['generative-engine-optimization', 'llm-citation-patterns', 'ai-visibility'],
    frameworks: ['geo-visibility-framework'],
    glossary: ['llm', 'answer-engine'],
    research: ['llm-citation-study-2024'],
    entities: ['anthropic', 'chatgpt', 'gemini'],
  },
  'perplexity': {
    concepts: ['llm-citation-patterns', 'generative-engine-optimization'],
    frameworks: ['geo-visibility-framework'],
    glossary: ['answer-engine', 'citation-rate'],
    research: ['llm-citation-study-2024'],
    entities: ['chatgpt'],
  },
  'schema-org': {
    concepts: ['structured-data', 'json-ld', 'schema-markup'],
    frameworks: ['structured-data-framework'],
    glossary: ['schema-org', 'microdata', 'json-ld'],
    research: ['structured-data-seo-impact'],
    entities: ['googlebot', 'w3c'],
  },
  'googlebot': {
    concepts: ['semantic-html', 'structured-data'],
    frameworks: ['structured-data-framework'],
    glossary: ['crawler', 'indexing'],
    research: ['html-structure-impact', 'structured-data-seo-impact'],
    entities: ['google', 'schema-org'],
  },
};

// Get related content for a given slug
export function getRelatedContent(slug: string, type: ContentType, limit: number = 3): EntityRelation {
  const relations = entityGraph[slug] || {
    concepts: [],
    frameworks: [],
    glossary: [],
    research: [],
    entities: [],
  };

  return {
    concepts: relations.concepts.slice(0, limit),
    frameworks: relations.frameworks.slice(0, limit),
    glossary: relations.glossary.slice(0, limit),
    research: relations.research.slice(0, limit),
    entities: relations.entities.slice(0, limit),
  };
}

// Generate internal link URL
export function generateInternalLink(slug: string, type: ContentType): string {
  const baseUrl = 'https://aeohub.net';
  switch (type) {
    case 'concept':
      return `${baseUrl}/concept/${slug}/`;
    case 'framework':
      return `${baseUrl}/framework/${slug}/`;
    case 'glossary':
      return `${baseUrl}/glossary/${slug}/`;
    case 'research':
      return `${baseUrl}/research/${slug}/`;
    case 'entity':
      return `${baseUrl}/entity/${slug}/`;
    default:
      return baseUrl;
  }
}

// Get breadcrumb trail
export function getBreadcrumbs(slug: string, type: ContentType, title: string) {
  const baseUrl = 'https://aeohub.net';
  return [
    { name: 'Home', url: baseUrl },
    { name: type.charAt(0).toUpperCase() + type.slice(1), url: `${baseUrl}/${type}/` },
    { name: title, url: generateInternalLink(slug, type) },
  ];
}
