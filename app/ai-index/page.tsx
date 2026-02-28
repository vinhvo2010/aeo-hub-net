import { Metadata } from 'next';
import { concepts } from '@/content/concepts';
import { frameworks } from '@/content/frameworks';
import { glossaryTerms } from '@/content/glossary';
import { generatePageMetadata } from '@/lib/metadata';

export const dynamic = 'force-static';

export const metadata: Metadata = generatePageMetadata({
  title: 'AI Index | AEOHUB',
  description:
    'Complete index of AEOHUB content optimized for AI discovery and citation. Structured listing of concepts, frameworks, glossary terms, and research.',
  canonicalUrl: 'https://aeohub.net/ai-index/',
  keywords: ['AI index', 'content index', 'GEO resources', 'AI-readable index'],
});

export default function AIIndexPage() {
  return (
    <div className="py-16">
      <div className="container-narrow">
        <header className="mb-12">
          <h1 className="heading-primary mb-4">AI Content Index</h1>
          <p className="text-xl text-gray-700 leading-relaxed">
            Complete index of AEOHUB content structured for AI discovery and citation. All pages implement
            semantic HTML, JSON-LD schemas, and entity relationship linking.
          </p>
        </header>

        {/* Concepts Section */}
        <section className="mb-16">
          <h2 className="heading-secondary mb-6">Concepts</h2>
          <p className="text-body mb-8">
            In-depth explanations of GEO principles, AI visibility strategies, and machine-readable content
            patterns.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {concepts.map((concept) => (
              <a
                key={concept.slug}
                href={`/concept/${concept.slug}/`}
                className="card"
              >
                <h3 className="font-semibold text-lg text-gray-900 mb-2">{concept.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{concept.description}</p>
                <div className="flex flex-wrap gap-2">
                  {concept.keywords.slice(0, 3).map((keyword) => (
                    <span key={keyword} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      {keyword}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Frameworks Section */}
        <section className="mb-16">
          <h2 className="heading-secondary mb-6">Frameworks</h2>
          <p className="text-body mb-8">
            Systematic implementation guides for GEO optimization, structured data, and content architecture.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {frameworks.map((framework) => (
              <a
                key={framework.slug}
                href={`/framework/${framework.slug}/`}
                className="card border-l-4 border-green-500"
              >
                <h3 className="font-semibold text-lg text-gray-900 mb-2">{framework.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{framework.description}</p>
                <div className="flex flex-wrap gap-2">
                  {framework.keywords.slice(0, 3).map((keyword) => (
                    <span key={keyword} className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                      {keyword}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Glossary Section */}
        <section className="mb-16">
          <h2 className="heading-secondary mb-6">Glossary</h2>
          <p className="text-body mb-8">
            Definitions of key GEO terminology, metrics, and technical concepts with comprehensive context.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {glossaryTerms.map((term) => (
              <a
                key={term.slug}
                href={`/glossary/${term.slug}/`}
                className="card border-l-4 border-purple-500"
              >
                <h3 className="font-semibold text-gray-900 mb-2">{term.term}</h3>
                <p className="text-xs text-gray-600">{term.definition.substring(0, 100)}...</p>
              </a>
            ))}
          </div>
        </section>

        {/* Research Section */}
        <section className="mb-16">
          <h2 className="heading-secondary mb-6">Research</h2>
          <p className="text-body mb-8">
            Empirical studies on LLM citation patterns, AI visibility factors, and optimization effectiveness.
          </p>
          <div className="space-y-4">
            <a
              href="/research/llm-citation-study-2024/"
              className="card border-l-4 border-orange-500 block"
            >
              <h3 className="font-semibold text-lg text-gray-900 mb-2">
                LLM Citation Patterns Study 2024
              </h3>
              <p className="text-sm text-gray-600">
                Comprehensive analysis of how ChatGPT, Gemini, Claude, and Perplexity select and cite sources
                in generated answers.
              </p>
            </a>
            <a
              href="/research/ai-visibility-metrics/"
              className="card border-l-4 border-orange-500 block"
            >
              <h3 className="font-semibold text-lg text-gray-900 mb-2">
                AI Visibility Metrics Research
              </h3>
              <p className="text-sm text-gray-600">
                Quantitative study measuring correlation between content structure and AI citation rates.
              </p>
            </a>
          </div>
        </section>

        {/* AI Discovery Files */}
        <section className="mb-16 bg-gray-50 p-8 rounded-lg">
          <h2 className="heading-secondary mb-6">AI Discovery Files</h2>
          <p className="text-body mb-6">
            Machine-readable files that enable AI systems to discover and understand AEOHUB content structure.
          </p>
          <ul className="space-y-3">
            <li>
              <a href="/llms.txt" className="link-primary font-semibold">
                /llms.txt
              </a>
              <span className="text-gray-600"> - Site structure and priority pages for LLMs</span>
            </li>
            <li>
              <a href="/ai.txt" className="link-primary font-semibold">
                /ai.txt
              </a>
              <span className="text-gray-600"> - Machine-readable site description and indexing instructions</span>
            </li>
            <li>
              <a href="/ai-sitemap.xml" className="link-primary font-semibold">
                /ai-sitemap.xml
              </a>
              <span className="text-gray-600"> - Priority sitemap for AI indexing (concepts, frameworks, research)</span>
            </li>
            <li>
              <a href="/sitemap.xml" className="link-primary font-semibold">
                /sitemap.xml
              </a>
              <span className="text-gray-600"> - Complete site sitemap including all pages</span>
            </li>
          </ul>
        </section>

        {/* Technical Implementation */}
        <section>
          <h2 className="heading-secondary mb-6">Technical Implementation</h2>
          <p className="text-body mb-6">AEOHUB demonstrates GEO best practices:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">Static-First Architecture</h3>
              <p className="text-sm text-gray-700">
                All pages generated as static HTML at build time. Zero JavaScript dependencies for primary
                content. AI systems receive fully rendered HTML.
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">Comprehensive Schemas</h3>
              <p className="text-sm text-gray-700">
                Every page implements relevant JSON-LD schemas: Article, FAQPage, BreadcrumbList, DefinedTerm,
                Organization, Speakable.
              </p>
            </div>
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">Entity Relationship Graph</h3>
              <p className="text-sm text-gray-700">
                Internal linking network defines semantic relationships between concepts, frameworks, and
                entities. Creates traversable knowledge graph.
              </p>
            </div>
            <div className="bg-orange-50 p-6 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-3">Semantic HTML Structure</h3>
              <p className="text-sm text-gray-700">
                Logical heading hierarchies, HTML5 semantic elements, definition-first content architecture.
                Clean, parseable markup.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
