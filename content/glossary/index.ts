// Glossary terms data
export interface GlossaryTerm {
  slug: string;
  term: string;
  definition: string;
  extendedDefinition: string;
  relatedTerms: string[];
  usageContext: string;
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    slug: 'geo',
    term: 'Generative Engine Optimization (GEO)',
    definition:
      'The practice of optimizing content for citation by Large Language Models (LLMs) in their generated answers, focusing on machine-readable structure and AI discoverability.',
    extendedDefinition: `Generative Engine Optimization (GEO) is a content optimization strategy that targets AI-generated answer systems rather than traditional search engines. Unlike SEO which optimizes for rankings and click-through rates, GEO optimizes for citation probability and AI visibility.

GEO requires content to be machine-readable through semantic HTML structure, comprehensive structured data, and logical information architecture. AI systems must be able to parse, understand, and extract information confidently to cite a source.

Key GEO principles include static HTML rendering (no JavaScript dependencies), definition-first content structure, entity relationship mapping through internal links, and AI-discoverable metadata files.`,
    relatedTerms: ['llm', 'citation-rate', 'ai-visibility', 'semantic-chunking'],
    usageContext:
      'GEO is used when optimizing content specifically for AI citation systems like ChatGPT, Gemini, and Claude, rather than traditional search engines.',
  },
  {
    slug: 'llm',
    term: 'Large Language Model (LLM)',
    definition:
      'AI systems trained on vast text corpora that generate human-like responses and can cite sources when answering queries.',
    extendedDefinition: `Large Language Models (LLMs) are AI systems trained on extensive text datasets that enable them to understand context, generate coherent responses, and extract information from web content.

For GEO purposes, LLMs are significant because they:
1. Parse HTML content to extract information
2. Evaluate source authority and reliability
3. Select which sources to cite when generating answers
4. Present citations to users alongside generated content

Major LLMs include ChatGPT (OpenAI), Gemini (Google), Claude (Anthropic), and answer engines like Perplexity that combine LLM generation with web search.`,
    relatedTerms: ['geo', 'answer-engine', 'citation-rate'],
    usageContext:
      'LLM refers to AI systems that generate text and can cite web sources, the primary target for GEO optimization.',
  },
  {
    slug: 'citation-rate',
    term: 'Citation Rate',
    definition:
      'The frequency with which an LLM cites a specific source when generating answers to relevant queries, measured as percentage of opportunities.',
    extendedDefinition: `Citation rate measures how often an AI system cites your content when answering queries for which your content is relevant. It is the GEO equivalent of search engine rankings.

Citation rate is calculated as: (Number of citations / Number of relevant queries) × 100

Factors affecting citation rate include:
- Content authority and completeness
- Semantic HTML structure quality
- Structured data implementation
- Entity relationship network depth
- Answer directness and clarity

High citation rates indicate strong AI visibility and effective GEO implementation.`,
    relatedTerms: ['geo', 'llm', 'visibility-score', 'answer-engine'],
    usageContext:
      'Citation rate is the primary metric for measuring GEO success and AI visibility performance.',
  },
  {
    slug: 'semantic-chunking',
    term: 'Semantic Chunking',
    definition:
      'The practice of organizing content into logical, self-contained sections that can be independently understood and cited by AI systems.',
    extendedDefinition: `Semantic chunking structures content so each section provides complete information on a specific subtopic without requiring context from other sections.

Effective semantic chunks:
- Have clear headings (H2 or H3)
- Contain 200-400 words
- Answer a specific question or explain one concept
- Include relevant internal links to related concepts
- Can be extracted and cited independently

This pattern enables LLMs to cite specific sections rather than vague page references. Each chunk should be independently valuable and understandable.`,
    relatedTerms: ['semantic-html', 'content-architecture', 'machine-readable'],
    usageContext:
      'Semantic chunking is applied when structuring content to maximize AI extraction and citation precision.',
  },
  {
    slug: 'machine-layer',
    term: 'Machine Layer',
    definition:
      'The structured, semantic information architecture that exists alongside human-readable content, consisting of HTML structure, structured data, and metadata.',
    extendedDefinition: `The machine layer is the collection of machine-readable signals that AI systems use to understand content:

1. **Semantic HTML**: Clean heading hierarchies, semantic elements, logical document structure
2. **Structured Data**: JSON-LD schemas defining entities, properties, and relationships
3. **Metadata**: Title tags, descriptions, canonical URLs, Open Graph data
4. **Entity Links**: Internal link networks defining concept relationships

While humans read the visual presentation layer, AI systems primarily parse the machine layer. Strong machine layers increase AI confidence in extracting and citing information.

The machine layer must contain complete information - AI systems cannot execute JavaScript to reveal hidden content.`,
    relatedTerms: ['structured-data', 'semantic-html', 'json-ld', 'machine-readable'],
    usageContext:
      'The machine layer concept is used when designing content architecture that balances human and AI readability.',
  },
  {
    slug: 'json-ld',
    term: 'JSON-LD',
    definition:
      'JavaScript Object Notation for Linked Data, a structured data format that defines entities and relationships in machine-readable JSON.',
    extendedDefinition: `JSON-LD is the preferred structured data format for GEO because:

1. **Clarity**: Schemas are easy to read and validate
2. **Separation**: Exists in script tags, separate from HTML content
3. **Completeness**: Can express complex entity relationships
4. **LLM Compatibility**: Easy for AI systems to parse

JSON-LD schemas use @context and @type to define entity types, then list properties:

{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Title",
  "author": { "@type": "Organization", "name": "AEOHUB" }
}

Schema.org provides vocabulary for entities including Article, Organization, Person, Event, Product, and hundreds more types.`,
    relatedTerms: ['structured-data', 'schema-org', 'machine-layer', 'microdata'],
    usageContext:
      'JSON-LD is the implementation format for adding structured data schemas to pages for AI parsing.',
  },
  {
    slug: 'schema-org',
    term: 'Schema.org',
    definition:
      'Collaborative vocabulary that defines structured data types and properties for marking up web content in machine-readable formats.',
    extendedDefinition: `Schema.org is a vocabulary created by Google, Microsoft, Yahoo, and Yandex that provides schemas for marking up entities on the web.

For GEO, essential schemas include:
- **Article**: Content pages with author, publication date, headline
- **FAQPage**: Question-answer content
- **BreadcrumbList**: Navigation hierarchy
- **DefinedTerm**: Glossary entries and definitions
- **Organization**: Company/publisher information

Schema.org defines not just entity types but also their properties and relationships. Using schema.org vocabulary ensures AI systems understand your structured data.`,
    relatedTerms: ['json-ld', 'structured-data', 'microdata'],
    usageContext:
      'Schema.org provides the vocabulary for implementing structured data using JSON-LD or other formats.',
  },
  {
    slug: 'visibility-score',
    term: 'Visibility Score',
    definition:
      'Composite metric measuring content discoverability by AI systems, factoring semantic structure, structured data completeness, and entity graph depth.',
    extendedDefinition: `Visibility score quantifies how easily AI systems can discover, parse, and cite content. It is calculated from multiple factors:

**Structural Factors (40%)**
- Semantic HTML quality
- Heading hierarchy logic
- Content organization

**Data Factors (35%)**
- Structured data completeness
- Schema implementation quality
- Entity definition accuracy

**Network Factors (25%)**
- Internal link density
- Entity relationship depth
- External citations

Higher visibility scores correlate with increased citation rates. Scores range from 0-100, with 80+ indicating strong AI visibility.`,
    relatedTerms: ['geo', 'citation-rate', 'ai-visibility'],
    usageContext:
      'Visibility score is used to assess and compare content AI optimization effectiveness.',
  },
  {
    slug: 'answer-engine',
    term: 'Answer Engine',
    definition:
      'AI systems that generate direct answers to queries by synthesizing information from multiple sources, typically citing those sources.',
    extendedDefinition: `Answer engines combine LLM generation with web search to provide sourced answers. Unlike traditional search engines that return lists of links, answer engines generate synthesized responses with citations.

Major answer engines:
- **Perplexity**: Dedicated answer engine with inline citations
- **ChatGPT**: LLM with web search capability
- **Gemini**: Google's LLM with integrated search
- **Bing Chat**: Microsoft's AI answer system

Answer engines represent the primary optimization target for GEO because they directly cite sources rather than just ranking them.`,
    relatedTerms: ['llm', 'geo', 'citation-rate'],
    usageContext:
      'Answer engine refers to the AI systems that GEO strategies target for increasing citations.',
  },
  {
    slug: 'ai-discoverability',
    term: 'AI Discoverability',
    definition:
      'The degree to which content can be found, accessed, and indexed by AI systems through sitemaps, metadata, and link networks.',
    extendedDefinition: `AI discoverability measures how easily AI systems can discover your content. It differs from traditional crawlability by prioritizing:

**AI-Specific Files**
- /llms.txt: Site structure for LLMs
- /ai.txt: Machine-readable site description
- /ai-sitemap.xml: Priority pages for AI indexing

**Link Networks**
- Strong internal linking between related concepts
- Entity relationship paths
- Clear site hierarchy

**Metadata**
- Comprehensive structured data
- Clear semantic HTML
- AI-readable navigation

High discoverability ensures AI systems find and index your content, prerequisite for citation.`,
    relatedTerms: ['geo', 'ai-visibility', 'machine-layer'],
    usageContext:
      'AI discoverability refers to how easily AI systems can find and index content for potential citation.',
  },
];
