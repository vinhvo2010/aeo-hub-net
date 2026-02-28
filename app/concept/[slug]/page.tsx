import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { concepts } from '@/content/concepts';
import { generateConceptMetadata } from '@/lib/metadata';
import {
  generateArticleSchema,
  generateBreadcrumbSchema,
  generateSpeakableSchema,
} from '@/lib/schema';
import { getRelatedContent, getBreadcrumbs, generateInternalLink } from '@/lib/entityGraph';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return concepts.map((concept) => ({
    slug: concept.slug,
  }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const concept = concepts.find((c) => c.slug === params.slug);
  if (!concept) return {};
  return generateConceptMetadata(concept.slug, concept.title, concept.description);
}

export default async function ConceptPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const concept = concepts.find((c) => c.slug === params.slug);

  if (!concept) {
    notFound();
  }

  const relatedContent = getRelatedContent(concept.slug, 'concept');
  const breadcrumbs = getBreadcrumbs(concept.slug, 'concept', concept.title);

  const articleSchema = generateArticleSchema({
    headline: concept.title,
    description: concept.description,
    url: `https://aeohub.net/concept/${concept.slug}/`,
    keywords: concept.keywords,
    articleBody: concept.content,
    datePublished: concept.publishedDate,
    dateModified: concept.publishedDate,
  });

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const speakableSchema = generateSpeakableSchema(['.concept-definition', '.speakable-content']);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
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
            <h1 className="heading-primary mb-4">{concept.title}</h1>
            <p className="text-xl text-gray-700 leading-relaxed concept-definition speakable-content">
              {concept.description}
            </p>
            <div className="mt-6 flex items-center gap-4 text-sm text-gray-600">
              <time dateTime={concept.publishedDate}>
                Published: {new Date(concept.publishedDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
              <span>•</span>
              <span>Concept</span>
            </div>
          </header>

          <div className="prose-ai space-y-6 max-w-none">
            {concept.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={index} className="heading-secondary">
                    {paragraph.replace('## ', '')}
                  </h2>
                );
              }
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={index} className="heading-tertiary">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('```')) {
                const codeContent = paragraph.replace(/```[\w]*\n?/g, '');
                return (
                  <pre key={index} className="bg-gray-100 p-4 rounded-lg overflow-x-auto">
                    <code className="text-sm font-mono">{codeContent}</code>
                  </pre>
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
              if (paragraph.startsWith('-')) {
                const items = paragraph.split('\n').filter((line) => line.trim());
                return (
                  <ul key={index} className="list-disc list-inside space-y-2 text-body">
                    {items.map((item, i) => (
                      <li key={i}>{item.replace(/^-\s*/, '')}</li>
                    ))}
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

          {/* Related Content */}
          <section className="mt-16 pt-16 border-t border-gray-200">
            <h2 className="heading-secondary mb-8">Related Content</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedContent.concepts.length > 0 && (
                <div>
                  <h3 className="heading-tertiary">Related Concepts</h3>
                  <ul className="space-y-3">
                    {relatedContent.concepts.map((slug) => {
                      const related = concepts.find((c) => c.slug === slug);
                      if (!related) return null;
                      return (
                        <li key={slug}>
                          <a href={generateInternalLink(slug, 'concept')} className="link-primary">
                            {related.title}
                          </a>
                          <p className="text-sm text-gray-600 mt-1">{related.description.substring(0, 100)}...</p>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {relatedContent.frameworks.length > 0 && (
                <div>
                  <h3 className="heading-tertiary">Related Frameworks</h3>
                  <ul className="space-y-3">
                    {relatedContent.frameworks.map((slug) => (
                      <li key={slug}>
                        <a href={generateInternalLink(slug, 'framework')} className="link-primary">
                          {slug
                            .split('-')
                            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                            .join(' ')}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {relatedContent.glossary.length > 0 && (
                <div>
                  <h3 className="heading-tertiary">Key Terms</h3>
                  <ul className="space-y-3">
                    {relatedContent.glossary.map((slug) => (
                      <li key={slug}>
                        <a href={generateInternalLink(slug, 'glossary')} className="link-primary">
                          {slug
                            .split('-')
                            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                            .join(' ')}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {relatedContent.research.length > 0 && (
                <div>
                  <h3 className="heading-tertiary">Research</h3>
                  <ul className="space-y-3">
                    {relatedContent.research.map((slug) => (
                      <li key={slug}>
                        <a href={generateInternalLink(slug, 'research')} className="link-primary">
                          {slug
                            .split('-')
                            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                            .join(' ')}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
