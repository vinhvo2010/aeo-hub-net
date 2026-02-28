// Content data for concepts
export interface ConceptData {
  slug: string;
  title: string;
  description: string;
  content: string;
  keywords: string[];
  publishedDate: string;
}

export const concepts: ConceptData[] = [
  {
    slug: 'generative-engine-optimization',
    title: 'Generative Engine Optimization',
    description:
      'Generative Engine Optimization (GEO) is the practice of optimizing content for citation by Large Language Models (LLMs) such as ChatGPT, Gemini, and Claude.',
    content: `Generative Engine Optimization (GEO) represents a fundamental shift in how content is optimized for discovery and citation. Unlike traditional SEO, which focuses on search engine rankings, GEO focuses on being cited by AI systems in their generated responses.

## Core Principles of GEO

GEO requires content that is machine-readable, semantically structured, and accessible without JavaScript execution. LLMs analyze HTML structure, extract entities and relationships, and evaluate content authority when deciding which sources to cite.

### Machine-Readable Architecture

Content must be fully rendered in HTML. AI systems cannot execute JavaScript to reveal hidden content. All primary information must exist in the HTML document that crawlers receive.

### Semantic Structure

Clean heading hierarchies (H1 → H2 → H3) enable LLMs to understand content organization. Each section should be self-contained and independently understandable.

### Entity Relationships

Internal links define relationships between concepts, frameworks, and entities. This creates a knowledge graph that AI systems traverse to understand topical authority.

## Implementation Requirements

Successful GEO implementation requires:

1. **Structured Data** - Comprehensive JSON-LD schemas including Article, FAQPage, BreadcrumbList, and DefinedTerm
2. **Semantic HTML** - Proper use of HTML5 semantic elements and logical document structure
3. **Direct Answers** - Content that answers questions directly in the first paragraph
4. **Entity Linking** - Internal links to related concepts, definitions, and authoritative sources

## Measuring GEO Success

GEO success is measured by citation rate - the frequency with which LLMs cite your content when generating answers to relevant queries. Monitor which pages are cited, in what context, and by which AI systems.`,
    keywords: ['GEO', 'Generative Engine Optimization', 'AI SEO', 'LLM citation', 'machine-readable content'],
    publishedDate: '2024-01-15',
  },
  {
    slug: 'llm-citation-patterns',
    title: 'LLM Citation Patterns',
    description:
      'Understanding how Large Language Models select, evaluate, and cite sources in their generated answers.',
    content: `Large Language Models (LLMs) such as ChatGPT, Gemini, and Claude exhibit consistent patterns in how they select sources for citation. Understanding these patterns is essential for Generative Engine Optimization (GEO).

## Citation Selection Criteria

LLMs evaluate multiple factors when deciding which sources to cite:

### Content Authority

Sources with comprehensive structured data, clear authorship, and established topical authority are cited more frequently. Authority signals include domain age, entity relationships, and citation by other authoritative sources.

### Semantic Clarity

Content with clear heading hierarchies, definition-first architecture, and logical information flow is easier for LLMs to parse and cite confidently.

### Answer Relevance

LLMs prioritize sources that directly answer the query. Content structured to provide clear, concise answers in the opening paragraphs receives higher citation rates.

## Citation Formats

Different LLMs use different citation formats:

- **ChatGPT** - Numbered references with source links at response end
- **Gemini** - Inline superscript citations with expandable source details
- **Claude** - Named references with attribution in text
- **Perplexity** - Numbered inline citations with source preview

## Optimizing for Citation

To increase citation probability:

1. Answer questions directly in the first 160 words
2. Use semantic HTML with clear heading structure
3. Implement comprehensive JSON-LD structured data
4. Build internal entity relationship graphs
5. Maintain consistent, authoritative information

Understanding citation patterns enables strategic content optimization for maximum AI visibility.`,
    keywords: ['LLM citation', 'AI sources', 'citation patterns', 'answer engines', 'source selection'],
    publishedDate: '2024-01-20',
  },
  {
    slug: 'semantic-html',
    title: 'Semantic HTML for AI Readability',
    description:
      'How to structure HTML content using semantic elements and logical hierarchies to maximize AI parsing and citation.',
    content: `Semantic HTML is the foundation of machine-readable content. It enables AI systems to understand document structure, extract entities, and confidently cite information.

## Semantic Elements

HTML5 provides semantic elements that define content meaning:

### Document Structure

Use \`<article>\` for main content, \`<section>\` for thematic grouping, \`<aside>\` for related content, and \`<nav>\` for navigation. These elements create a semantic document outline that AI systems parse.

### Heading Hierarchy

Maintain logical heading progression: H1 for page title, H2 for major sections, H3 for subsections. Never skip levels. This hierarchy enables LLMs to understand content organization and extract relevant sections.

### Lists and Data

Use \`<ul>\` and \`<ol>\` for lists, \`<dl>\` for definition lists, \`<table>\` for tabular data. Structured data elements help AI systems extract and present information accurately.

## Machine-First Principles

When building for AI readability:

1. **No JavaScript Dependencies** - All primary content must render in HTML without JavaScript execution
2. **Clean Markup** - Avoid excessive div nesting and presentational classes
3. **Semantic Classes** - Use meaningful class names that describe content purpose
4. **Accessible Structure** - Implement ARIA landmarks and proper document outline

## Implementation Guidelines

Every page should have:

- Single H1 element containing primary topic
- Logical H2-H3 hierarchy for content sections
- Semantic elements defining document structure
- Clean, minimal markup without presentational bloat

Semantic HTML enables AI systems to parse, understand, and cite content with confidence.`,
    keywords: ['semantic HTML', 'HTML5', 'document structure', 'machine-readable', 'AI parsing'],
    publishedDate: '2024-01-25',
  },
  {
    slug: 'structured-data',
    title: 'Structured Data for LLM Understanding',
    description:
      'Implementing JSON-LD structured data schemas to help AI systems extract entities, relationships, and context.',
    content: `Structured data provides machine-readable information about content entities, relationships, and context. For GEO, JSON-LD is the preferred format due to its clarity and LLM compatibility.

## Essential Schema Types

### Article Schema

Every content page should implement Article schema with headline, description, author, datePublished, and articleBody. This helps LLMs understand content type and extract key information.

### FAQPage Schema

Pages with question-answer content should implement FAQPage schema. This explicitly marks questions and accepted answers, making them ideal for LLM citation.

### BreadcrumbList Schema

Breadcrumbs define content hierarchy and relationships. LLMs use breadcrumb data to understand site structure and topical relationships.

### DefinedTerm Schema

Glossary and definition pages should implement DefinedTerm schema. This identifies the term, provides the definition, and links to related terms.

## JSON-LD Implementation

Implement schemas as JSON-LD scripts in the page head:

\`\`\`html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Page Title",
  "description": "Page description",
  "author": { "@type": "Organization", "name": "AEOHUB" }
}
</script>
\`\`\`

## Advanced Patterns

### Nested Entities

Define relationships by nesting entities. Author can be Organization, which has contactPoint, which has email. This creates rich entity graphs.

### Multiple Schemas

Pages can implement multiple schemas. A page can be both Article and FAQPage, with BreadcrumbList for navigation context.

Structured data transforms content from text to semantically defined entities that LLMs can extract, verify, and cite with confidence.`,
    keywords: ['structured data', 'JSON-LD', 'schema.org', 'microdata', 'entity extraction'],
    publishedDate: '2024-02-01',
  },
  {
    slug: 'machine-readable-content',
    title: 'Machine-Readable Content Architecture',
    description:
      'Building content architectures that enable AI systems to discover, parse, and cite information efficiently.',
    content: `Machine-readable content architecture separates the human-facing presentation layer from the machine layer that AI systems parse. Both layers must contain complete information.

## The Machine Layer

The machine layer consists of:

### Structured Data

JSON-LD schemas that define entities, properties, and relationships. This layer explicitly declares what content represents.

### Semantic Markup

HTML5 semantic elements that define document structure. The DOM tree itself carries meaning that LLMs interpret.

### Metadata

Title tags, meta descriptions, canonical URLs, and Open Graph data. This metadata helps AI systems understand page context.

### Internal Links

Link relationships that define entity connections. Each link represents a semantic relationship in the knowledge graph.

## Architectural Principles

### Static-First

Generate complete HTML at build time. AI crawlers cannot execute JavaScript, so all content must exist in static HTML.

### Definition-First

Begin each topic with a clear definition. The first paragraph should answer "what is this" directly.

### Semantic Chunking

Organize content into logical, independently understandable sections. Each section should be self-contained and citable.

### Entity Linking

Every mention of a concept, framework, or entity should link to its definition. This builds the knowledge graph.

## Implementation Strategy

1. Structure content with semantic HTML
2. Implement comprehensive JSON-LD schemas
3. Build internal entity relationship networks
4. Generate AI-discoverable sitemaps
5. Maintain consistent information architecture

Machine-readable architecture enables AI systems to confidently extract, verify, and cite information at scale.`,
    keywords: ['machine-readable', 'content architecture', 'AI parsing', 'information architecture', 'knowledge graph'],
    publishedDate: '2024-02-05',
  },
  {
    slug: 'ai-visibility',
    title: 'AI Visibility and Discoverability',
    description:
      'Strategies for making content discoverable by AI systems and increasing citation probability.',
    content: `AI visibility measures how easily AI systems can discover, parse, and cite your content. Unlike traditional SEO visibility, AI visibility focuses on machine discoverability and citation probability.

## Discovery Mechanisms

AI systems discover content through:

### AI-Specific Sitemaps

Implement /ai-sitemap.xml that lists priority pages for AI indexing. This sitemap focuses on concepts, frameworks, and authoritative resources rather than all pages.

### llms.txt File

The /llms.txt file provides AI systems with site structure, priority pages, and content categories. It serves as a machine-readable site guide.

### Robots.txt Directives

Ensure robots.txt allows AI crawlers. Many sites inadvertently block AI systems with overly restrictive robots.txt rules.

### Internal Link Networks

Strong internal linking creates discoverable paths between related content. AI systems follow these links to build understanding of site structure.

## Visibility Factors

Content visibility depends on:

### Structural Clarity

Clear heading hierarchies, semantic HTML, and logical document structure make content easy to parse.

### Semantic Completeness

Comprehensive structured data provides context that increases AI confidence in citing the source.

### Answer Quality

Direct, authoritative answers increase citation probability. Content that definitively answers questions gets cited.

### Entity Authority

Established authority within an entity network (demonstrated through internal links and external citations) increases visibility.

## Optimization Strategy

To maximize AI visibility:

1. Implement AI-specific discovery files
2. Build comprehensive structured data
3. Create strong internal entity networks
4. Structure content for direct answers
5. Maintain consistent semantic patterns

AI visibility is earned through deliberate architectural decisions that prioritize machine readability alongside human usability.`,
    keywords: ['AI visibility', 'discoverability', 'AI SEO', 'citation probability', 'machine discovery'],
    publishedDate: '2024-02-10',
  },
];
