import { Metadata } from 'next';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return [
    { slug: 'chatgpt' },
    { slug: 'gemini' },
    { slug: 'claude' },
    { slug: 'perplexity' },
    { slug: 'schema-org' },
  ];
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  return {
    title: `${params.slug.charAt(0).toUpperCase() + params.slug.slice(1)} | AEOHUB Entities`,
    description: 'Entity information for GEO context',
  };
}

export default async function EntityPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  return (
    <article className="py-16">
      <div className="container-narrow">
        <h1 className="heading-primary mb-4">
          {params.slug.charAt(0).toUpperCase() + params.slug.slice(1)}
        </h1>
        <p className="text-body">
          Entity information for {params.slug}. This is a placeholder demonstrating the route structure.
          In production, implement full entity pages with descriptions, relationships, and citation data.
        </p>
        <a href="/" className="link-primary mt-8 inline-block">← Back to Home</a>
      </div>
    </article>
  );
}
