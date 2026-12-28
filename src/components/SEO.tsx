import { Helmet } from 'react-helmet-async';
import { siteConfig } from '@/data/siteConfig';

const SITE_ORIGIN = 'https://www.alamanahmedicalcenter.com';
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/logo.png`;

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  image?: string;
  type?: 'website' | 'article' | 'profile';
  noindex?: boolean;
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function normalizeCanonical(canonical?: string): string {
  if (!canonical) return `${SITE_ORIGIN}/`;
  if (/^https?:\/\//i.test(canonical)) return canonical;
  const path = canonical.startsWith('/') ? canonical : `/${canonical}`;
  return `${SITE_ORIGIN}${path}`;
}

function resolveImage(image?: string): string {
  if (!image) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(image)) return image;
  const path = image.startsWith('/') ? image : `/${image}`;
  return `${SITE_ORIGIN}${path}`;
}

export function SEO({
  title,
  description,
  canonical,
  image,
  type = 'website',
  noindex = false,
  structuredData,
}: SEOProps) {
  const brandName = siteConfig.name || 'Al Amanah Medical Center';
  const legalName = siteConfig.legalName || brandName;

  const fullTitle = title
    ? title.includes(brandName)
      ? title
      : `${title} | ${brandName}`
    : `${brandName}${siteConfig.tagline ? ` — ${siteConfig.tagline}` : ''}`;

  const desc =
    description ||
    'Multi-specialty medical, dental, cardiology, internal medicine, Unani, and homeopathy care in Sharjah, UAE. Book an appointment at Al Amanah Medical Center.';

  const url = normalizeCanonical(canonical);
  const ogImage = resolveImage(image);

  const extraSchemas = Array.isArray(structuredData)
    ? structuredData
    : structuredData
      ? [structuredData]
      : [];

  const streetAddress = [siteConfig.address?.suite, siteConfig.address?.building]
    .filter(Boolean)
    .join(', ');

  const defaultSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    '@id': `${SITE_ORIGIN}/#clinic`,
    name: legalName,
    alternateName: brandName,
    description: desc,
    url: SITE_ORIGIN,
    image: ogImage,
    telephone: siteConfig.phoneRaw,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      ...(streetAddress ? { streetAddress } : {}),
      addressLocality: siteConfig.address?.city || 'Sharjah',
      addressRegion: 'Sharjah',
      addressCountry: 'AE',
    },
    ...(siteConfig.established ? { foundingDate: String(siteConfig.established) } : {}),
  };

  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      defaultSchema,
      ...extraSchemas.map((schema) => {
        const { '@context': _ignored, ...rest } = schema;
        return rest;
      }),
    ],
  };

  return (
    <Helmet prioritizeSeoTags>
      <html lang="en" />
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta
        name="robots"
        content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}
      />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:site_name" content={brandName} />
      <meta property="og:locale" content="en_AE" />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={`${brandName} — Sharjah`} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={ogImage} />

      {/* Structured Data */}
      <script type="application/ld+json">{JSON.stringify(jsonLdGraph)}</script>
    </Helmet>
  );
}