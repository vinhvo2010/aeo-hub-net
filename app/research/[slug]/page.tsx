import { Metadata } from 'next';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return [
    { slug: 'llm-citation-study-2024' },
    { slug: 'ai-visibility-metrics' },
  ];
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  return {
    title: `${params.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')} | AEOHUB Research`,
    description: 'Research article on GEO and AI visibility',
  };
}

export default async function ResearchPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  return (
    <article className="py-16">
      <div className="container-narrow">
        <h1 className="heading-primary mb-4">
          {params.slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
        </h1>
        <p className="text-body">
          Research content for {params.slug}. This is a placeholder demonstrating the route structure.
          In production, implement full research articles with data, methodology, findings, and citations.
        </p>
        <a href="/" className="link-primary mt-8 inline-block">← Back to Home</a>
      </div>
    </article>
  );
}
