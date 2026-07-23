import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';

export interface SEOProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'profile' | 'LegalService';
  keywords?: string[];
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  jsonLd?: Record<string, any> | Record<string, any>[];
  noIndex?: boolean;
}

export function useSEO(props: SEOProps = {}) {
  const location = useLocation();

  const currentPath = location.pathname;
  const baseUrl = typeof window !== 'undefined' && window.location.origin 
    ? window.location.origin 
    : 'https://hermanwijaya-notaris.co.id';
  
  const fullCanonicalUrl = props.canonicalUrl || `${baseUrl}${currentPath}`;
  
  const siteTitle = `${siteConfig.officeName} - ${siteConfig.notaryName}`;
  
  const fullTitle = props.title
    ? `${props.title} | ${siteTitle}`
    : `${siteTitle} | Notaris & PPAT Jakarta Selatan Terpercaya`;

  const metaDescription =
    props.description ||
    `Kantor Notaris & PPAT ${siteConfig.notaryName}. Layanan Legalisasi Akta, Pendirian PT/CV, Akta Jual Beli Tanah (AJB), Hak Tanggungan (APHT), Sertifikasi, & Konsultasi Hukum di Jakarta Selatan.`;

  const defaultKeywords = [
    'Notaris',
    'PPAT',
    'Notaris Jakarta Selatan',
    'PPAT Jakarta Selatan',
    'Legalisasi Akta',
    'Pendirian PT',
    'Pendirian CV',
    'Akta Jual Beli Tanah',
    'AJB',
    'Hak Tanggungan',
    'APHT',
    'Notaris Terpercaya',
    'Layanan PPAT',
    'Dr. H. Herman Wijaya'
  ];

  const keywordsString = props.keywords && props.keywords.length > 0
    ? props.keywords.join(', ')
    : defaultKeywords.join(', ');

  const ogImage = props.ogImage || `${baseUrl}/og-image.jpg`;
  const ogType = props.ogType || (currentPath.startsWith('/articles/') ? 'article' : 'website');

  useEffect(() => {
    // 1. Set document title
    document.title = fullTitle;

    // Helper to set or create meta tag
    const setMetaTag = (attrName: string, attrValue: string, content: string) => {
      let element = document.querySelector(`meta[${attrName}="${CSS.escape(attrValue)}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper to set or create link tag
    const setLinkTag = (rel: string, href: string) => {
      let element = document.querySelector(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
    };

    // 2. Standard Meta Tags
    setMetaTag('name', 'description', metaDescription);
    setMetaTag('name', 'keywords', keywordsString);
    setMetaTag('name', 'robots', props.noIndex ? 'noindex, nofollow' : 'index, follow');
    setMetaTag('name', 'author', props.author || siteConfig.notaryName);

    // 3. Canonical URL Link
    setLinkTag('canonical', fullCanonicalUrl);

    // 4. Open Graph Meta Tags
    setMetaTag('property', 'og:site_name', siteTitle);
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', metaDescription);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:url', fullCanonicalUrl);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:locale', 'id_ID');

    if (ogType === 'article') {
      if (props.publishedTime) {
        setMetaTag('property', 'article:published_time', props.publishedTime);
      }
      if (props.modifiedTime) {
        setMetaTag('property', 'article:modified_time', props.modifiedTime);
      }
      setMetaTag('property', 'article:author', props.author || siteConfig.notaryName);
    }

    // 5. Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', metaDescription);
    setMetaTag('name', 'twitter:image', ogImage);

    // 6. Structured JSON-LD Data for LocalBusiness / Notary
    const localBusinessSchema = {
      '@context': 'https://schema.org',
      '@type': ['Notary', 'LegalService', 'ProfessionalService'],
      '@id': `${baseUrl}/#organization`,
      name: `${siteConfig.officeName} - ${siteConfig.notaryName}`,
      legalName: `${siteConfig.officeName} ${siteConfig.notaryName}`,
      alternateName: `Kantor Notaris ${siteConfig.notaryName}`,
      url: baseUrl,
      logo: `${baseUrl}/logo.png`,
      image: ogImage,
      description: metaDescription,
      telephone: siteConfig.contact.phone,
      email: siteConfig.contact.email,
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: siteConfig.address.street,
        addressLocality: siteConfig.address.subdistrict,
        addressRegion: siteConfig.address.city,
        postalCode: siteConfig.address.postalCode,
        addressCountry: 'ID'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -6.2382,
        longitude: 106.8021
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:30',
          closes: '17:00'
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Saturday'],
          description: 'Dengan Perjanjian Khusus'
        }
      ],
      sameAs: [
        siteConfig.address.mapUrl
      ],
      areaServed: [
        {
          '@type': 'AdministrativeArea',
          name: 'Jakarta Selatan'
        },
        {
          '@type': 'AdministrativeArea',
          name: 'DKI Jakarta'
        },
        {
          '@type': 'Country',
          name: 'Indonesia'
        }
      ]
    };

    // WebPage schema tailored for current path
    const webPageSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${fullCanonicalUrl}#webpage`,
      url: fullCanonicalUrl,
      name: fullTitle,
      description: metaDescription,
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        url: baseUrl,
        name: siteTitle
      },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: getBreadcrumbList(currentPath, baseUrl, props.title)
      }
    };

    let schemaGraph: any[] = [localBusinessSchema, webPageSchema];

    if (props.jsonLd) {
      if (Array.isArray(props.jsonLd)) {
        schemaGraph = [...schemaGraph, ...props.jsonLd];
      } else {
        schemaGraph.push(props.jsonLd);
      }
    }

    const jsonLdContent = {
      '@context': 'https://schema.org',
      '@graph': schemaGraph
    };

    let scriptTag = document.getElementById('json-ld-schema');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'json-ld-schema';
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(jsonLdContent, null, 2);

  }, [
    fullTitle,
    metaDescription,
    keywordsString,
    fullCanonicalUrl,
    ogImage,
    ogType,
    currentPath,
    props.noIndex,
    props.author,
    props.publishedTime,
    props.modifiedTime,
    props.jsonLd
  ]);
}

function getBreadcrumbList(pathname: string, baseUrl: string, pageTitle?: string) {
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Beranda',
      item: baseUrl
    }
  ];

  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) return items;

  let accumPath = baseUrl;
  segments.forEach((segment, index) => {
    accumPath += `/${segment}`;
    const position = index + 2;
    
    let name = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
    if (segment === 'about') name = 'Tentang Kami';
    else if (segment === 'services') name = 'Layanan Notaris & PPAT';
    else if (segment === 'checklists') name = 'Persyaratan Dokumen';
    else if (segment === 'articles') name = 'Artikel & Edukasi Hukum';
    else if (segment === 'faq') name = 'Tanya Jawab (FAQ)';
    else if (segment === 'contact') name = 'Kontak & Lokasi';
    else if (segment === 'appointment') name = 'Buat Janji Temu';
    else if (segment === 'privacy') name = 'Kebijakan Privasi';
    else if (segment === 'terms') name = 'Syarat & Ketentuan';

    if (index === segments.length - 1 && pageTitle) {
      name = pageTitle;
    }

    items.push({
      '@type': 'ListItem',
      position,
      name,
      item: accumPath
    });
  });

  return items;
}
