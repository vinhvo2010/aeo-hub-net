import './globals.css';
import type { Metadata } from 'next';
import { generateOrganizationSchema, generateWebSiteSchema } from '@/lib/schema';
import { GoogleAnalytics } from '@/components/GoogleAnalytics';

export const metadata: Metadata = {
  metadataBase: new URL('https://aeohub.net'),
  title: {
    default: 'AEOHUB | Generative Engine Optimization Knowledge Base',
    template: '%s | AEOHUB',
  },
  description:
    'AI-first knowledge infrastructure for Generative Engine Optimization (GEO). Authoritative resource on LLM citation patterns, machine-readable content architecture, and AI visibility strategies.',
  keywords: [
    'GEO',
    'Generative Engine Optimization',
    'AI SEO',
    'LLM citation',
    'machine-readable content',
    'AI visibility',
    'semantic HTML',
    'structured data',
  ],
  authors: [{ name: 'AEOHUB' }],
  creator: 'AEOHUB',
  publisher: 'AEOHUB',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aeohub.net',
    siteName: 'AEOHUB',
    title: 'AEOHUB | Generative Engine Optimization Knowledge Base',
    description:
      'AI-first knowledge infrastructure for Generative Engine Optimization (GEO). Authoritative resource on LLM citation patterns and AI visibility.',
    images: [
      {
        url: 'https://aeohub.net/og-default.png',
        width: 1200,
        height: 630,
        alt: 'AEOHUB',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AEOHUB | Generative Engine Optimization Knowledge Base',
    description:
      'AI-first knowledge infrastructure for GEO. Authoritative resource on LLM citation patterns and AI visibility.',
    creator: '@aeohub',
    images: ['https://aeohub.net/og-default.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = generateOrganizationSchema();
  const websiteSchema = generateWebSiteSchema();

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body>
        <GoogleAnalytics />
        <header className="border-b border-gray-200 bg-white">
          <nav className="container-narrow py-6">
            <div className="flex items-center justify-between">
              <a href="/" className="text-2xl font-bold text-gray-900">
                AEOHUB
              </a>
              <div className="flex gap-6">
                <a href="/concept/generative-engine-optimization/" className="text-gray-600 hover:text-gray-900">
                  Concepts
                </a>
                <a href="/framework/geo-visibility-framework/" className="text-gray-600 hover:text-gray-900">
                  Frameworks
                </a>
                <a href="/glossary/geo/" className="text-gray-600 hover:text-gray-900">
                  Glossary
                </a>
                <a href="/research/llm-citation-study-2024/" className="text-gray-600 hover:text-gray-900">
                  Research
                </a>
              </div>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="border-t border-gray-200 bg-gray-50 mt-20">
          <div className="container-narrow py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">AEOHUB</h3>
                <p className="text-sm text-gray-600">
                  AI-first knowledge infrastructure for Generative Engine Optimization.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Resources</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="/concept/generative-engine-optimization/" className="text-gray-600 hover:text-gray-900">
                      Concepts
                    </a>
                  </li>
                  <li>
                    <a href="/framework/geo-visibility-framework/" className="text-gray-600 hover:text-gray-900">
                      Frameworks
                    </a>
                  </li>
                  <li>
                    <a href="/glossary/geo/" className="text-gray-600 hover:text-gray-900">
                      Glossary
                    </a>
                  </li>
                  <li>
                    <a href="/research/llm-citation-study-2024/" className="text-gray-600 hover:text-gray-900">
                      Research
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">AI Access</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="/ai-index/" className="text-gray-600 hover:text-gray-900">
                      AI Index
                    </a>
                  </li>
                  <li>
                    <a href="/llms.txt" className="text-gray-600 hover:text-gray-900">
                      llms.txt
                    </a>
                  </li>
                  <li>
                    <a href="/ai.txt" className="text-gray-600 hover:text-gray-900">
                      ai.txt
                    </a>
                  </li>
                  <li>
                    <a href="/ai-sitemap.xml" className="text-gray-600 hover:text-gray-900">
                      AI Sitemap
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-600">
              © {new Date().getFullYear()} AEOHUB. Built for AI citation and machine readability.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
