import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { glossaryTerms } from '@/content/glossary';
import { generateGlossaryMetadata } from '@/lib/metadata';
import {
  generateDefinedTermSchema,
  generateBreadcrumbSchema,
  generateSpeakableSchema,
} from '@/lib/schema';
import { getBreadcrumbs, generateInternalLink } from '@/lib/entityGraph';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return glossaryTerms.map((term) => ({
    term: term.slug,
  }));
}

export async function generateMetadata(props: { params: Promise<{ term: string }> }): Promise<Metadata> {
  const params = await props.params;
  const glossaryTerm = glossaryTerms.find((t) => t.slug === params.term);
  if (!glossaryTerm) return {};
  return generateGlossaryMetadata(glossaryTerm.term, glossaryTerm.definition);
}

export default async function GlossaryPage(props: { params: Promise<{ term: string }> }) {
  const params = await props.params;
  const glossaryTerm = glossaryTerms.find((t) => t.slug === params.term);

  if (!glossaryTerm) {
    notFound();
  }

  const breadcrumbs = getBreadcrumbs(params.term, 'glossary', glossaryTerm.term);

  const definedTermSchema = generateDefinedTermSchema({
    term: glossaryTerm.term,
    definition: glossaryTerm.definition,
    url: `https://aeohub.net/glossary/${params.term}/`,
    relatedTerms: glossaryTerm.relatedTerms,
  });

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const speakableSchema = generateSpeakableSchema(['.term-definition', '.speakable-content']);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(definedTermSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />

      <article className="py-16">
        <div className="container-narrow">
          {/* Breadcrumbs */}
          <nav className="mb-8 text-sm text-gray-600" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2">
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.url} className="flex items-center gap-2">
                  {index > 0 && <span>/</span>}
                  {index === breadcrumbs.length - 1 ? (
                    <span className="text-gray-900 font-medium">{crumb.name}</span>
                  ) : (
                    <a href={crumb.url} className="hover:text-blue-600">
                      {crumb.name}
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {/* Main Content */}
          <header className="mb-12">
            <div className="inline-block bg-purple-100 text-purple-800 text-sm font-semibold px-3 py-1 rounded-full mb-4">
              Glossary Term
            </div>
            <h1 className="heading-primary mb-6">{glossaryTerm.term}</h1>
            
            {/* Short Definition - Speakable */}
            <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-r-lg mb-8 term-definition speakable-content">
              <h2 className="text-sm font-semibold text-purple-900 uppercase tracking-wide mb-2">
                Definition
              </h2>
              <p className="text-lg text-gray-800 leading-relaxed">
                {glossaryTerm.definition}
              </p>
            </div>
          </header>

          {/* Extended Definition */}
          <section className="mb-12">
            <h2 className="heading-secondary">Detailed Explanation</h2>
            <div className="prose-ai space-y-4">
              {glossaryTerm.extendedDefinition.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                  return (
                    <h3 key={index} className="heading-tertiary">
                      {paragraph.replace(/\*\*/g, '')}
                    </h3>
                  );
                }
                if (paragraph.match(/^\d+\./)) {
                  const items = paragraph.split('\n').filter((line) => line.trim());
                  return (
                    <ol key={index} className="list-decimal list-inside space-y-2 text-body">
                      {items.map((item, i) => (
                        <li key={i}>{item.replace(/^\d+\.\s*/, '')}</li>
                      ))}
                    </ol>
                  );
                }
                if (paragraph.startsWith('- **')) {
                  const items = paragraph.split('\n').filter((line) => line.trim());
                  return (
                    <ul key={index} className="space-y-3">
                      {items.map((item, i) => {
                        const match = item.match(/^- \*\*(.+?)\*\*:\s*(.+)/);
                        if (match) {
                          return (
                            <li key={i} className="text-body">
                              <strong className="text-gray-900">{match[1]}</strong>: {match[2]}
                            </li>
                          );
                        }
                        return (
                          <li key={i} className="text-body">
                            {item.replace(/^-\s*/, '')}
                          </li>
                        );
                      })}
                    </ul>
                  );
                }
                return (
                  <p key={index} className="text-body">
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </section>

          {/* Usage Context */}
          <section className="mb-12">
            <h2 className="heading-secondary">Usage Context</h2>
            <p className="text-body">{glossaryTerm.usageContext}</p>
          </section>

          {/* Related Terms */}
          {glossaryTerm.relatedTerms.length > 0 && (
            <section className="mt-12 pt-12 border-t border-gray-200">
              <h2 className="heading-secondary mb-6">Related Terms</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {glossaryTerm.relatedTerms.map((relatedSlug) => {
                  const related = glossaryTerms.find((t) => t.slug === relatedSlug);
                  if (!related) return null;
                  return (
                    <a
                      key={relatedSlug}
                      href={generateInternalLink(relatedSlug, 'glossary')}
                      className="card hover:border-purple-300 transition-colors"
                    >
                      <h3 className="font-semibold text-gray-900 mb-2">{related.term}</h3>
                      <p className="text-sm text-gray-600">{related.definition.substring(0, 120)}...</p>
                    </a>
                  );
                })}
              </div>
            </section>
          )}

          {/* Back to Glossary */}
          <div className="mt-12 text-center">
            <a href="/glossary/geo/" className="link-primary text-lg font-semibold">
              ← Back to Glossary
            </a>
          </div>
        </div>
      </article>
    </>
  );
}
