import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { frameworks } from '@/content/frameworks';
import { generateFrameworkMetadata } from '@/lib/metadata';
import {
  generateArticleSchema,
  generateBreadcrumbSchema,
  generateSpeakableSchema,
} from '@/lib/schema';
import { getRelatedContent, getBreadcrumbs, generateInternalLink } from '@/lib/entityGraph';
import { concepts } from '@/content/concepts';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return frameworks.map((framework) => ({
    slug: framework.slug,
  }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const framework = frameworks.find((f) => f.slug === params.slug);
  if (!framework) return {};
  return generateFrameworkMetadata(framework.slug, framework.title, framework.description);
}

export default async function FrameworkPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const framework = frameworks.find((f) => f.slug === params.slug);

  if (!framework) {
    notFound();
  }

  const relatedContent = getRelatedContent(framework.slug, 'framework');
  const breadcrumbs = getBreadcrumbs(framework.slug, 'framework', framework.title);

  const articleSchema = generateArticleSchema({
    headline: framework.title,
    description: framework.description,
    url: `https://aeohub.net/framework/${framework.slug}/`,
    keywords: framework.keywords,
    articleBody: framework.content,
    datePublished: framework.publishedDate,
    dateModified: framework.publishedDate,
  });

  const breadcrumbSchema = generateBreadcrumbSchema(breadcrumbs);
  const speakableSchema = generateSpeakableSchema(['.framework-definition', '.speakable-content']);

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
            <div className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full mb-4">
              Framework
            </div>
            <h1 className="heading-primary mb-4">{framework.title}</h1>
            <p className="text-xl text-gray-700 leading-relaxed framework-definition speakable-content">
              {framework.description}
            </p>
            <div className="mt-6 flex items-center gap-4 text-sm text-gray-600">
              <time dateTime={framework.publishedDate}>
                Published: {new Date(framework.publishedDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </time>
            </div>
          </header>

          <div className="prose-ai space-y-6 max-w-none">
            {framework.content.split('\n\n').map((paragraph, index) => {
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
              if (paragraph.match(/^- \[/)) {
                const items = paragraph.split('\n').filter((line) => line.trim());
                return (
                  <ul key={index} className="space-y-2">
                    {items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <input
                          type="checkbox"
                          disabled
                          checked={item.includes('[x]')}
                          className="mt-1.5"
                        />
                        <span className="text-body">{item.replace(/^- \[[x ]\]\s*/, '')}</span>
                      </li>
                    ))}
                  </ul>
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
              if (paragraph.match(/^\*\*/)) {
                return (
                  <div key={index} className="bg-blue-50 border-l-4 border-blue-600 p-4 text-body">
                    {paragraph.replace(/\*\*/g, '')}
                  </div>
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
                  <h3 className="heading-tertiary">Core Concepts</h3>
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
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
