# AEOHUB.net - AI-First Knowledge Infrastructure

## Project Overview

AEOHUB is a production-ready Next.js 14 application built as an AI-first knowledge infrastructure for Generative Engine Optimization (GEO). This is NOT a marketing website - it's designed specifically to be cited by Large Language Models (ChatGPT, Gemini, Claude, Perplexity).

**Status**: ✅ Production Ready  
**Tech Stack**: Next.js 14 (App Router) + TypeScript + Tailwind CSS  
**Architecture**: Static-First with Static Site Generation (SSG)  
**Deployment**: Cloudflare Pages (recommended)

## Key Features

### AI-Optimized Architecture
- **Static-First**: All content fully rendered in HTML at build time
- **Zero JavaScript Dependencies**: Primary content accessible without JS execution
- **Semantic HTML5**: Clean heading hierarchies and semantic elements
- **Comprehensive Schemas**: JSON-LD on every page (Article, FAQPage, BreadcrumbList, DefinedTerm)

### Content Structure
- **Concepts**: In-depth GEO principles and strategies (6 articles)
- **Frameworks**: Systematic implementation guides (3 frameworks)
- **Glossary**: Key terminology with definitions (10 terms)
- **Research**: Placeholder for empirical studies
- **Entities**: Placeholder for LLM/tool profiles

### AI Discovery Layer
- `/llms.txt` - Site structure for LLMs
- `/ai.txt` - Machine-readable site description
- `/ai-sitemap.xml` - Priority pages for AI indexing
- `/sitemap.xml` - Complete site sitemap

### Entity Relationship Graph
- Internal linking defines semantic relationships
- Every page links to 3+ related concepts
- Knowledge graph structure enables AI traversal
- Defined in `/lib/entityGraph.ts`

## Project Structure

```
webapp/
├── app/
│   ├── page.tsx                    # Landing page with AI-optimized content
│   ├── layout.tsx                  # Root layout with organization schemas
│   ├── globals.css                 # Tailwind CSS + custom utilities
│   ├── concept/[slug]/page.tsx     # Dynamic concept pages
│   ├── framework/[slug]/page.tsx   # Dynamic framework pages
│   ├── glossary/[term]/page.tsx    # Dynamic glossary pages
│   ├── research/[slug]/page.tsx    # Research placeholders
│   ├── entity/[slug]/page.tsx      # Entity placeholders
│   ├── faq/page.tsx                # FAQ with FAQPage schema
│   ├── ai-index/page.tsx           # Complete content index
│   ├── ai-sitemap.xml/route.ts     # AI-specific sitemap
│   └── sitemap.xml/route.ts        # Standard sitemap
├── content/
│   ├── concepts/index.ts           # Concept content data
│   ├── frameworks/index.ts         # Framework content data
│   └── glossary/index.ts           # Glossary terms data
├── lib/
│   ├── schema.ts                   # JSON-LD schema generators
│   ├── metadata.ts                 # Next.js metadata utilities
│   └── entityGraph.ts              # Entity relationship mapping
├── public/
│   ├── llms.txt                    # LLM discovery file
│   └── ai.txt                      # AI access instructions
├── next.config.js                  # Static export configuration
├── tailwind.config.js              # Tailwind customization
└── tsconfig.json                   # TypeScript configuration
```

## Development

### Install Dependencies
```bash
cd /home/user/webapp
npm install
```

### Development Server
```bash
npm run dev
```
Access at http://localhost:3000

### Build Static Site
```bash
npm run build
```
Outputs to `/out` directory

### Production Preview
```bash
npm run build
npx serve out
```

## Deployment to Cloudflare Pages

### Prerequisites
1. Cloudflare account
2. Cloudflare API token configured in Deploy tab

### Deployment Steps

```bash
# 1. Build the project
npm run build

# 2. Deploy to Cloudflare Pages (using wrangler)
npx wrangler pages deploy out --project-name aeohub

# Or use Cloudflare Dashboard:
# - Connect GitHub repository
# - Set build command: npm run build
# - Set output directory: out
# - Deploy
```

### Environment Variables
None required for basic deployment. All content is static.

## Content Management

### Adding New Concepts
1. Edit `/content/concepts/index.ts`
2. Add new concept object with slug, title, description, content
3. Update `/lib/entityGraph.ts` with relationships
4. Run `npm run build` to generate static page

### Adding New Frameworks
1. Edit `/content/frameworks/index.ts`
2. Add new framework object
3. Update entity graph
4. Rebuild

### Adding Glossary Terms
1. Edit `/content/glossary/index.ts`
2. Add term with definition and extended explanation
3. Update entity graph for related terms
4. Rebuild

## SEO & AI Optimization

### Metadata
All pages implement:
- Title tags (unique, descriptive)
- Meta descriptions (160 characters max)
- Canonical URLs
- Open Graph tags
- Twitter Card tags

### Structured Data
Every page includes relevant schemas:
- **Article**: All content pages
- **FAQPage**: FAQ page
- **BreadcrumbList**: All pages
- **DefinedTerm**: Glossary pages
- **Organization**: Site-wide
- **Speakable**: Key answer sections

### Rendering Strategy
```typescript
export const dynamic = 'force-static'
```
All routes use static generation with `generateStaticParams()`

### Performance Targets
- ✅ Lighthouse SEO: >95
- ✅ First Contentful Paint: <1.5s
- ✅ HTML content: 95%+ of page content
- ✅ JS bundle: <120kb

## AI Citation Best Practices Implemented

### 1. Definition-First Content
Every page begins with clear definition in first 160 words.

### 2. Semantic Chunking
Content organized into logical, independently understandable sections.

### 3. Entity Linking
Internal links create knowledge graph:
- 3 related concepts per page
- 1 framework per page
- 1 glossary term per page

### 4. Machine Layer
- Semantic HTML structure
- Comprehensive JSON-LD schemas
- AI-discoverable metadata files
- Static HTML rendering

### 5. Direct Answers
Content answers questions directly without requiring user interaction.

## Technical Architecture

### Static Generation
Uses Next.js 14 static export:
```javascript
// next.config.js
output: 'export'
```

### No Server-Side Requirements
- No API routes requiring server
- No server-side rendering (SSR)
- No incremental static regeneration (ISR)
- Pure static HTML/CSS/JS

### Content as Data
All content stored as TypeScript data structures in `/content` directory. This enables:
- Type safety for content
- Easy content updates
- Automated static generation
- No CMS dependencies

## Validation & Testing

### Schema Validation
Test structured data:
- Google Rich Results Test
- Schema.org validator
- View page source to inspect JSON-LD

### HTML Validation
- W3C HTML validator
- Semantic HTML checker
- Heading hierarchy validator

### AI Discoverability
Check files are accessible:
- https://aeohub.net/llms.txt
- https://aeohub.net/ai.txt
- https://aeohub.net/ai-sitemap.xml
- https://aeohub.net/sitemap.xml

### Citation Testing
Search for site in:
- ChatGPT (with web search enabled)
- Perplexity.ai
- Google Gemini
- Claude (via web search tools)

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari, Chrome Android

No legacy browser support required (static HTML degrades gracefully).

## License

MIT License - See LICENSE file for details.

## Contact

For questions about GEO implementation or content partnerships:
contact@aeohub.net

---

**Built for AI citation. Optimized for machine readability. Designed for LLM visibility.**

Last Updated: 2024-02-27
