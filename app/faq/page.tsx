import { Metadata } from 'next';
import { generateFAQSchema } from '@/lib/schema';
import { generatePageMetadata } from '@/lib/metadata';

export const dynamic = 'force-static';

export const metadata: Metadata = generatePageMetadata({
  title: 'Frequently Asked Questions | AEOHUB',
  description:
    'Common questions about Generative Engine Optimization (GEO), AI visibility, LLM citation patterns, and machine-readable content architecture.',
  canonicalUrl: 'https://aeohub.net/faq/',
  keywords: ['GEO FAQ', 'AI SEO questions', 'LLM citation', 'structured data questions'],
});

const faqs = [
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
  {
    question: 'Why is semantic HTML important for GEO?',
    answer:
      'Semantic HTML enables AI systems to parse document structure and understand content organization. Clean heading hierarchies (H1 → H2 → H3), proper use of semantic elements (article, section, aside), and logical document structure increase AI confidence in extracting and citing information.',
  },
  {
    question: 'What structured data schemas should I implement?',
    answer:
      'Every content page should implement Article schema. Add FAQPage schema for Q&A content, BreadcrumbList for navigation, DefinedTerm for glossary entries, and Organization schema for site identity. Use JSON-LD format for all schemas.',
  },
  {
    question: 'How do I measure GEO success?',
    answer:
      'GEO success is measured by citation rate - how often LLMs cite your content when answering relevant queries. Monitor which pages are cited, by which AI systems, in what context, and for which query types. Track changes over time to evaluate optimization effectiveness.',
  },
  {
    question: 'Can JavaScript-rendered content be cited by AI systems?',
    answer:
      'No. AI systems typically cannot execute JavaScript. All primary content must be fully rendered in static HTML. Client-side rendered content is invisible to AI crawlers and will not be cited.',
  },
  {
    question: 'What is the machine layer?',
    answer:
      'The machine layer is the structured, semantic information architecture that exists alongside human-readable content. It consists of semantic HTML structure, JSON-LD schemas, metadata, and internal link networks. AI systems parse the machine layer to extract entities and relationships.',
  },
  {
    question: 'How important are internal links for GEO?',
    answer:
      'Internal links are critical for GEO. They define entity relationships that create a knowledge graph AI systems can traverse. Each page should link to 3 related concepts, 1 framework, 1 glossary term, and 1 research article to build strong topical authority.',
  },
  {
    question: 'What is semantic chunking?',
    answer:
      'Semantic chunking is organizing content into logical, self-contained sections that can be independently understood and cited. Each chunk should have a clear heading, contain 200-400 words, and provide complete information on one subtopic.',
  },
  {
    question: 'Should I create /llms.txt and /ai.txt files?',
    answer:
      'Yes. These files help AI systems discover and understand your site structure. /llms.txt lists priority pages and content categories. /ai.txt provides a machine-readable site description. Both files improve AI discoverability.',
  },
  {
    question: 'What is an AI sitemap?',
    answer:
      'An AI sitemap (/ai-sitemap.xml) is similar to a standard sitemap but focuses on pages optimized for AI citation: concepts, frameworks, glossary terms, and research. It excludes tag pages, pagination, and other low-value pages that traditional sitemaps include.',
  },
  {
    question: 'How do I optimize content for direct answers?',
    answer:
      'Use definition-first architecture: answer the core question in the first 160 words. Structure content with clear headings. Each section should be independently understandable. Avoid requiring users to read multiple sections to get the answer.',
  },
  {
    question: 'Does page speed matter for GEO?',
    answer:
      'While page speed matters less for GEO than traditional SEO, faster pages enable AI crawlers to index more content efficiently. Static HTML generation is preferred over server-side rendering for both speed and crawlability.',
  },
  {
    question: 'Can I optimize for specific LLMs?',
    answer:
      'While different LLMs have different citation patterns, the core GEO principles (semantic HTML, structured data, direct answers) work across all systems. Focus on universal machine readability rather than system-specific optimizations.',
  },
  {
    question: 'How often should I update content for GEO?',
    answer:
      'Update content when information changes or when citation patterns reveal gaps. Add structured data as new schema types become available. Regular auditing (quarterly) helps maintain AI visibility as LLM behavior evolves.',
  },
  {
    question: 'What role does content length play in GEO?',
    answer:
      'Content should be comprehensive but scannable. Longer content can increase authority, but only if well-structured with semantic chunking. AI systems cite specific sections, not entire pages, so section quality matters more than total length.',
  },
  {
    question: 'Should I block AI crawlers with robots.txt?',
    answer:
      'No. Blocking AI crawlers prevents citation. Ensure robots.txt allows major AI systems (GPTBot, Google-Extended, ClaudeBot, PerplexityBot). Only block if you want to prevent AI citation entirely.',
  },
  {
    question: 'How do I track which AI systems cite my content?',
    answer:
      'Monitor referrer data for traffic from ChatGPT (chat.openai.com), Perplexity (perplexity.ai), and other AI systems. Search for your domain in these systems to see citation examples. Some AI systems are beginning to provide analytics for publishers.',
  },
];

export default function FAQPage() {
  const faqSchema = generateFAQSchema(faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="py-16">
        <div className="container-narrow">
          <header className="mb-12">
            <h1 className="heading-primary mb-4">Frequently Asked Questions</h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Common questions about Generative Engine Optimization (GEO), AI visibility, and machine-readable
              content architecture.
            </p>
          </header>

          <div className="space-y-8">
            {faqs.map((faq, index) => (
              <article key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h2 className="heading-tertiary mt-0 mb-4 text-blue-900">{faq.question}</h2>
                <p className="text-body mb-0">{faq.answer}</p>
              </article>
            ))}
          </div>

          <section className="mt-16 pt-16 border-t border-gray-200">
            <h2 className="heading-secondary mb-6">Still Have Questions?</h2>
            <p className="text-body mb-6">
              Explore our comprehensive concepts, frameworks, and research to learn more about GEO implementation.
            </p>
            <div className="flex gap-4">
              <a
                href="/concept/generative-engine-optimization/"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Read Core Concepts
              </a>
              <a
                href="/framework/geo-visibility-framework/"
                className="bg-white text-blue-600 border-2 border-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
              >
                View Frameworks
              </a>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
