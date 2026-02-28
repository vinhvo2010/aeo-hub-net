// Content data for frameworks
export interface FrameworkData {
  slug: string;
  title: string;
  description: string;
  content: string;
  keywords: string[];
  publishedDate: string;
}

export const frameworks: FrameworkData[] = [
  {
    slug: 'geo-visibility-framework',
    title: 'GEO Visibility Framework',
    description:
      'Comprehensive framework for optimizing content visibility in AI-generated answers. Covers semantic structure, structured data, entity graphs, and AI discoverability.',
    content: `The GEO Visibility Framework provides a systematic approach to optimizing content for AI citation. This framework synthesizes best practices in semantic HTML, structured data, entity relationships, and AI discoverability.

## Framework Components

### 1. Semantic HTML Layer

The foundation of AI-readable content is semantic HTML structure.

**Requirements:**
- Single H1 per page containing primary topic
- Logical H2-H3 hierarchy for content organization
- HTML5 semantic elements (article, section, aside, nav)
- No JavaScript dependencies for primary content
- Clean, minimal markup without presentational bloat

**Implementation:**
\`\`\`html
<article>
  <h1>Primary Topic</h1>
  <section>
    <h2>Main Section</h2>
    <p>Content directly answers the question...</p>
  </section>
</article>
\`\`\`

### 2. Structured Data Layer

Comprehensive JSON-LD schemas enable LLM entity extraction.

**Required Schemas:**
- Article schema for all content pages
- FAQPage schema for Q&A content
- BreadcrumbList schema for navigation context
- DefinedTerm schema for glossary entries
- Organization schema for site identity

**Implementation:**
Every page must inject relevant schemas in the document head.

### 3. Entity Relationship Graph

Internal linking creates a knowledge graph that AI systems traverse.

**Graph Rules:**
- Each page links to 3 related concepts
- Each page links to 1 relevant framework
- Each page links to 1 glossary term definition
- Each page links to 1 research article

**Purpose:**
Entity relationships enable AI systems to understand topical authority and content connections.

### 4. AI Discoverability Layer

Dedicated files enable AI system discovery and indexing.

**Required Files:**
- /llms.txt - Site structure and priority pages for LLMs
- /ai.txt - Machine-readable site description
- /ai-sitemap.xml - Priority pages for AI indexing
- /robots.txt - Ensures AI crawlers are allowed

### 5. Content Architecture

Definition-first architecture prioritizes direct answers.

**Structure:**
1. Opening paragraph defines the topic (160 words max)
2. Main sections expand on core concepts
3. Each section is independently understandable
4. Related content provides discovery paths

## Implementation Checklist

- [ ] Implement semantic HTML structure
- [ ] Generate static HTML at build time
- [ ] Add comprehensive JSON-LD schemas
- [ ] Build internal entity relationship network
- [ ] Create AI discovery files
- [ ] Verify content renders without JavaScript
- [ ] Test heading hierarchy logic
- [ ] Validate structured data with testing tools

## Measurement & Optimization

Monitor:
- Citation rate by AI system
- Which pages are cited most frequently
- Citation context and query types
- Changes in visibility over time

Optimize based on:
- Pages with low citation rates
- Gaps in entity relationship graph
- Missing structured data
- Poor semantic structure

The GEO Visibility Framework is iterative. Continuous refinement based on citation data improves AI visibility over time.`,
    keywords: ['GEO framework', 'AI visibility', 'optimization strategy', 'LLM citation', 'content architecture'],
    publishedDate: '2024-01-18',
  },
  {
    slug: 'structured-data-framework',
    title: 'Structured Data Implementation Framework',
    description:
      'Framework for implementing comprehensive JSON-LD structured data schemas to maximize AI entity extraction and understanding.',
    content: `The Structured Data Framework provides systematic guidance for implementing JSON-LD schemas that enable AI entity extraction, relationship mapping, and confident citation.

## Schema Hierarchy

### Primary Schemas

Every content page requires Article schema with complete metadata:

\`\`\`json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Page Title",
  "description": "Page description",
  "author": { "@type": "Organization", "name": "AEOHUB" },
  "publisher": { "@type": "Organization", "name": "AEOHUB" },
  "datePublished": "2024-01-01",
  "dateModified": "2024-01-01"
}
\`\`\`

### Contextual Schemas

Add schemas based on content type:

- **FAQPage** - For Q&A content
- **HowTo** - For procedural guides  
- **DefinedTerm** - For definitions
- **Course** - For educational content

### Navigational Schemas

Every page should implement BreadcrumbList for navigation context.

## Implementation Strategy

### 1. Schema Selection

Choose schemas based on content purpose. Don't force inappropriate schemas - they confuse AI systems rather than help.

### 2. Complete Properties

Implement all recommended properties, not just required ones. Complete schemas provide richer context for AI extraction.

### 3. Entity Nesting

Nest entities to define relationships:

\`\`\`json
{
  "author": {
    "@type": "Organization",
    "name": "AEOHUB",
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Editorial"
    }
  }
}
\`\`\`

### 4. Validation

Validate schemas using:
- Google Rich Results Test
- Schema.org validator
- Custom validation against schema specifications

## Advanced Patterns

### Multiple Type Declaration

Pages can declare multiple types:

\`\`\`json
{
  "@context": "https://schema.org",
  "@type": ["Article", "FAQPage"]
}
\`\`\`

### Entity References

Reference defined entities using @id:

\`\`\`json
{
  "author": { "@id": "https://aeohub.net/#organization" }
}
\`\`\`

### Linked Data

Connect to external knowledge bases:

\`\`\`json
{
  "sameAs": [
    "https://wikidata.org/wiki/Q123",
    "https://dbpedia.org/resource/Example"
  ]
}
\`\`\`

## Quality Standards

Structured data must be:
- **Accurate** - Reflects actual page content
- **Complete** - Includes all recommended properties
- **Consistent** - Follows site-wide patterns
- **Valid** - Passes schema validation

Poor structured data is worse than no structured data. It confuses AI systems and reduces citation confidence.

## Maintenance

Update schemas when:
- Content is modified
- New schema types become available
- AI systems change parsing behavior
- Citation patterns reveal gaps

Structured data is not set-and-forget. Regular auditing and updates maintain AI visibility.`,
    keywords: ['structured data', 'JSON-LD', 'schema.org', 'entity extraction', 'data framework'],
    publishedDate: '2024-01-22',
  },
  {
    slug: 'content-architecture-framework',
    title: 'Content Architecture Framework',
    description:
      'Framework for designing machine-readable content architectures that enable AI discovery, parsing, and citation.',
    content: `The Content Architecture Framework defines how to structure information for maximum AI readability while maintaining human usability.

## Architectural Principles

### Definition-First

Every page begins with a clear definition that answers "what is this" in the first 160 words. This direct answer format increases citation probability.

### Semantic Chunking

Content is organized into logical, independently understandable sections. Each chunk:
- Has a clear heading
- Can be understood without reading other sections
- Provides complete information on its subtopic
- Links to related concepts for context

### Hierarchical Structure

Information flows from general to specific:
1. Definition (what it is)
2. Core principles (why it matters)
3. Implementation details (how to do it)
4. Related concepts (what else to know)

## Content Patterns

### Concept Pages

**Structure:**
- H1: Concept name
- Opening paragraph: Definition (160 words)
- H2: Core principles
- H2: Implementation
- H2: Related concepts

### Framework Pages

**Structure:**
- H1: Framework name
- Opening paragraph: Framework purpose
- H2: Framework components
- H2: Implementation checklist
- H2: Measurement strategy

### Glossary Pages

**Structure:**
- H1: Term
- Opening paragraph: Definition
- H2: Context and usage
- H2: Related terms

## Entity Linking Strategy

Every mention of a defined concept should link to its definition page. This creates a knowledge graph that AI systems traverse.

**Linking Rules:**
- First mention of a term should always link
- Link text should be the exact term (no "click here")
- Links should go to most specific definition page
- Avoid excessive linking (max 10 internal links per section)

## Static-First Requirements

All content must be fully rendered in static HTML:

- No client-side rendering
- No JavaScript-dependent content reveal
- No lazy loading for primary content
- No content behind login walls

AI systems cannot execute JavaScript. Content hidden behind JS interactions is invisible to LLMs.

## Information Density

Balance detail with scannability:

- Paragraphs: 3-5 sentences max
- Sections: 200-400 words
- Lists: 3-7 items
- Code examples: Minimal, focused

Dense walls of text reduce AI parsing confidence. Well-structured, scannable content increases citation rates.

## Maintenance Guidelines

Review content quarterly for:
- Definition accuracy
- Link validity
- Structural consistency
- Citation performance

High-performing pages reveal successful patterns. Replicate these patterns across other content.

Content architecture is strategic. Deliberate structural decisions compound into significant AI visibility advantages.`,
    keywords: ['content architecture', 'information architecture', 'content strategy', 'AI readability', 'semantic structure'],
    publishedDate: '2024-01-28',
  },
];
