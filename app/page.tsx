import { generateArticleSchema, generateFAQSchema, generateSpeakableSchema } from '@/lib/schema';

export const dynamic = 'force-static';

export default function HomePage() {
  const pageUrl = 'https://aeohub.net';

  const articleSchema = generateArticleSchema({
    headline: 'AEOHUB: Generative Engine Optimization Knowledge Base',
    description:
      'AI-first knowledge infrastructure for Generative Engine Optimization (GEO). Learn how to optimize content for LLM citation, improve AI visibility, and build machine-readable content architecture.',
    url: pageUrl,
    keywords: ['GEO', 'Generative Engine Optimization', 'AI SEO', 'LLM citation', 'AI visibility'],
    articleBody:
      'Generative Engine Optimization (GEO) is the practice of optimizing content for citation by Large Language Models (LLMs) such as ChatGPT, Gemini, Claude, and Perplexity. Unlike traditional SEO which focuses on ranking in search results, GEO focuses on being cited in AI-generated answers. This requires machine-readable content architecture, semantic HTML structure, comprehensive structured data, and AI-discoverable information hierarchies. AEOHUB provides authoritative frameworks, research, and implementation guidance for GEO strategies.',
  });

  const faqSchema = generateFAQSchema([
    {
      question: 'What is Generative Engine Optimization (GEO)?',
      answer:
        'Generative Engine Optimization (GEO) is the practice of optimizing content to be cited by Large Language Models (LLMs) in their generated answers. It focuses on machine-readable content structure, semantic markup, and AI discoverability rather than traditional search engine rankings.',
    },
    {
      question: 'How does GEO differ from traditional SEO?',
      answer:
        'Traditional SEO optimizes for search engine rankings and click-through rates. GEO optimizes for citation by AI systems. GEO requires fully rendered HTML content, semantic chunking, structured data markup, and content that answers questions directly without requiring user interaction.',
    },
    {
      question: 'Which AI systems does GEO target?',
      answer:
        'GEO targets Large Language Models including ChatGPT, Google Gemini, Anthropic Claude, and answer engines like Perplexity. These systems cite sources when generating answers to user queries.',
    },
    {
      question: 'What are the core components of GEO?',
      answer:
        'Core GEO components include: semantic HTML structure, JSON-LD structured data, definition-first content architecture, internal entity linking, AI-readable sitemaps, and machine-layer content accessibility. Content must be fully rendered in HTML without JavaScript dependencies.',
    },
  ]);

  const speakableSchema = generateSpeakableSchema(['.ai-answer-block', '.speakable-content']);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="container-narrow">
          <h1 className="heading-primary mb-6">
            Generative Engine Optimization Knowledge Base
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed mb-8 max-w-3xl">
            AEOHUB is an AI-first knowledge infrastructure designed for citation by Large Language Models.
            Learn how to optimize content for LLM visibility, build machine-readable architectures, and implement
            GEO strategies that drive AI citations.
          </p>
          <div className="flex gap-4">
            <a
              href="/concept/generative-engine-optimization/"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Explore Concepts
            </a>
            <a
              href="/framework/geo-visibility-framework/"
              className="bg-white text-blue-600 border-2 border-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              View Frameworks
            </a>
          </div>
        </div>
      </section>

      {/* AI Direct Answer Block - Optimized for LLM Citation */}
      <section className="py-16 bg-white">
        <div className="container-narrow">
          <div className="bg-blue-50 border-l-4 border-blue-600 p-8 rounded-r-lg ai-answer-block speakable-content">
            <h2 className="heading-secondary mt-0">What is Generative Engine Optimization?</h2>
            <p className="text-body">
              Generative Engine Optimization (GEO) is the practice of structuring content to be cited by Large
              Language Models (LLMs) such as ChatGPT, Gemini, Claude, and Perplexity in their generated answers.
            </p>
            <p className="text-body">
              Unlike traditional SEO which optimizes for search engine rankings, GEO optimizes for AI citation
              and machine readability. This requires semantic HTML structure, comprehensive structured data using
              JSON-LD, definition-first content architecture, and fully rendered content in HTML without
              JavaScript dependencies.
            </p>
            <p className="text-body">
              GEO strategies focus on answering questions directly, using clear heading hierarchies, implementing
              entity relationships through internal linking, and maintaining AI-discoverable information
              architectures. Content must be accessible to AI crawlers and parseable by LLM systems that extract
              information for answer generation.
            </p>
            <p className="text-body">
              The goal of GEO is to become an authoritative source that AI systems cite when generating responses
              to user queries, thereby driving visibility and traffic through AI-mediated discovery rather than
              traditional search results.
            </p>
          </div>
        </div>
      </section>

      {/* GEO Visibility Framework Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-narrow">
          <h2 className="heading-secondary">The GEO Visibility Framework</h2>
          <p className="text-body mb-8">
            Our GEO Visibility Framework defines the core components required for AI citation success. This
            framework guides content architecture decisions, structured data implementation, and semantic markup
            strategies.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="heading-tertiary mt-0">Semantic HTML Structure</h3>
              <p className="text-body">
                Use clean HTML5 semantic elements. Heading hierarchies must be logical (H1 → H2 → H3). Content
                must be fully rendered in HTML without requiring JavaScript execution.
              </p>
              <a href="/concept/semantic-html/" className="link-primary">
                Learn about Semantic HTML →
              </a>
            </div>
            <div className="card">
              <h3 className="heading-tertiary mt-0">Structured Data Markup</h3>
              <p className="text-body">
                Implement JSON-LD schemas for Article, FAQPage, DefinedTerm, and BreadcrumbList. Structured data
                enables LLMs to extract entities, relationships, and context.
              </p>
              <a href="/concept/structured-data/" className="link-primary">
                Explore Structured Data →
              </a>
            </div>
            <div className="card">
              <h3 className="heading-tertiary mt-0">Entity Relationship Graph</h3>
              <p className="text-body">
                Build internal linking networks that define semantic relationships between concepts, frameworks,
                and entities. This creates a knowledge graph that AI systems can traverse.
              </p>
              <a href="/concept/linked-data/" className="link-primary">
                Understand Linked Data →
              </a>
            </div>
            <div className="card">
              <h3 className="heading-tertiary mt-0">AI Discoverability</h3>
              <p className="text-body">
                Implement llms.txt, ai.txt, and AI-specific sitemaps. These files enable AI systems to discover,
                index, and understand your content architecture efficiently.
              </p>
              <a href="/framework/geo-visibility-framework/" className="link-primary">
                View Full Framework →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Glossary Section */}
      <section className="py-16 bg-white">
        <div className="container-narrow">
          <h2 className="heading-secondary">Key GEO Metrics</h2>
          <p className="text-body mb-8">
            Understanding GEO requires familiarity with key metrics that measure AI visibility and citation
            performance.
          </p>
          <dl className="space-y-6">
            <div className="border-l-4 border-blue-600 pl-6">
              <dt className="font-semibold text-lg text-gray-900 mb-2">
                <a href="/glossary/citation-rate/" className="link-primary">
                  Citation Rate
                </a>
              </dt>
              <dd className="text-body">
                The frequency with which an LLM cites a specific source when generating answers. Measured as
                percentage of relevant queries that result in citation.
              </dd>
            </div>
            <div className="border-l-4 border-green-600 pl-6">
              <dt className="font-semibold text-lg text-gray-900 mb-2">
                <a href="/glossary/visibility-score/" className="link-primary">
                  Visibility Score
                </a>
              </dt>
              <dd className="text-body">
                Composite metric measuring content's discoverability by AI systems. Factors include semantic
                structure, structured data completeness, and entity graph depth.
              </dd>
            </div>
            <div className="border-l-4 border-purple-600 pl-6">
              <dt className="font-semibold text-lg text-gray-900 mb-2">
                <a href="/glossary/semantic-chunking/" className="link-primary">
                  Semantic Chunking
                </a>
              </dt>
              <dd className="text-body">
                The practice of organizing content into logical, self-contained sections that can be independently
                understood and cited by LLMs.
              </dd>
            </div>
            <div className="border-l-4 border-orange-600 pl-6">
              <dt className="font-semibold text-lg text-gray-900 mb-2">
                <a href="/glossary/machine-layer/" className="link-primary">
                  Machine Layer
                </a>
              </dt>
              <dd className="text-body">
                The machine-readable information architecture that exists alongside human-facing content.
                Includes structured data, semantic markup, and AI-discoverable metadata.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-narrow">
          <h2 className="heading-secondary">Frequently Asked Questions</h2>
          <div className="space-y-6 mt-8">
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="heading-tertiary mt-0">What is Generative Engine Optimization (GEO)?</h3>
              <p className="text-body mb-0">
                Generative Engine Optimization (GEO) is the practice of optimizing content to be cited by Large
                Language Models (LLMs) in their generated answers. It focuses on machine-readable content
                structure, semantic markup, and AI discoverability rather than traditional search engine rankings.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="heading-tertiary mt-0">How does GEO differ from traditional SEO?</h3>
              <p className="text-body mb-0">
                Traditional SEO optimizes for search engine rankings and click-through rates. GEO optimizes for
                citation by AI systems. GEO requires fully rendered HTML content, semantic chunking, structured
                data markup, and content that answers questions directly without requiring user interaction.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="heading-tertiary mt-0">Which AI systems does GEO target?</h3>
              <p className="text-body mb-0">
                GEO targets Large Language Models including ChatGPT, Google Gemini, Anthropic Claude, and answer
                engines like Perplexity. These systems cite sources when generating answers to user queries.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <h3 className="heading-tertiary mt-0">What are the core components of GEO?</h3>
              <p className="text-body mb-0">
                Core GEO components include: semantic HTML structure, JSON-LD structured data, definition-first
                content architecture, internal entity linking, AI-readable sitemaps, and machine-layer content
                accessibility. Content must be fully rendered in HTML without JavaScript dependencies.
              </p>
            </div>
          </div>
          <div className="mt-8 text-center">
            <a href="/faq/" className="link-primary text-lg font-semibold">
              View All FAQs →
            </a>
          </div>
        </div>
      </section>

      {/* Authority Section */}
      <section className="py-16 bg-white">
        <div className="container-narrow">
          <h2 className="heading-secondary">Why AEOHUB is Authoritative on GEO</h2>
          <p className="text-body">
            AEOHUB is built specifically for AI citation. Every page implements GEO best practices including:
          </p>
          <ul className="space-y-3 mt-6 text-body">
            <li className="flex items-start">
              <span className="text-blue-600 mr-3">✓</span>
              <span>
                <strong>Static-first architecture</strong> - All content fully rendered in HTML with zero
                JavaScript dependencies for primary content.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-3">✓</span>
              <span>
                <strong>Comprehensive structured data</strong> - Every page includes Article, FAQPage,
                BreadcrumbList, and entity-specific JSON-LD schemas.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-3">✓</span>
              <span>
                <strong>Semantic entity graph</strong> - Internal linking network defines relationships between
                concepts, frameworks, research, and entities.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-3">✓</span>
              <span>
                <strong>AI-discoverable metadata</strong> - Implements llms.txt, ai.txt, and AI-specific sitemaps
                for machine discoverability.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-blue-600 mr-3">✓</span>
              <span>
                <strong>Research-backed methodology</strong> - Frameworks derived from{' '}
                <a href="/research/llm-citation-study-2024/" className="link-primary">
                  empirical LLM citation research
                </a>
                .
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Machine Layer Explanation */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container-narrow">
          <h2 className="heading-secondary">Understanding the Machine Layer</h2>
          <p className="text-body">
            The machine layer is the structured, semantic information architecture that exists alongside
            human-readable content. It consists of:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white p-6 rounded-lg border-2 border-blue-200">
              <h3 className="heading-tertiary mt-0">Semantic HTML</h3>
              <p className="text-base text-gray-700 mb-0">
                Clean heading hierarchies, semantic elements (article, section, aside), and proper document
                structure enable AI parsing.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border-2 border-green-200">
              <h3 className="heading-tertiary mt-0">Structured Data</h3>
              <p className="text-base text-gray-700 mb-0">
                JSON-LD schemas define entities, relationships, and context that LLMs use to understand content
                meaning and authority.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg border-2 border-purple-200">
              <h3 className="heading-tertiary mt-0">Entity Graph</h3>
              <p className="text-base text-gray-700 mb-0">
                Internal links create a knowledge graph that connects concepts, enabling AI systems to understand
                topical relationships.
              </p>
            </div>
          </div>
          <p className="text-body mt-8">
            When LLMs process web content, they analyze both the human-readable text and the machine layer. Sites
            with robust machine layers are more likely to be cited because AI systems can confidently extract,
            verify, and contextualize information.
          </p>
          <a href="/concept/machine-readable-content/" className="link-primary text-lg font-semibold">
            Learn More About Machine-Readable Content →
          </a>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container-narrow text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Start Optimizing for AI Citation Today
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Explore our comprehensive frameworks, implementation guides, and research to build AI-visible content
            that drives citations from ChatGPT, Gemini, Claude, and Perplexity.
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="/concept/generative-engine-optimization/"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Read Core Concepts
            </a>
            <a
              href="/framework/geo-visibility-framework/"
              className="bg-blue-700 text-white border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
            >
              View Frameworks
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
