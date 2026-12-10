import {useEffect} from 'react';
import {SITE_CONFIG} from '@/src/data/site';
import type {PageSeoMetadata} from '@/src/types/content';

interface PageMetaProps {
  meta: PageSeoMetadata;
  structuredData?: Record<string, unknown>;
}

function setMetaTag(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function PageMeta({meta, structuredData}: PageMetaProps) {
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${meta.path === '/' ? '/' : meta.path}`;

  useEffect(() => {
    document.title = meta.title;
    setMetaTag('name', 'description', meta.description);
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('name', 'twitter:title', meta.title);
    setMetaTag('name', 'twitter:description', meta.description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [canonicalUrl, meta.description, meta.title]);

  useEffect(() => {
    const existingScript = document.getElementById('route-jsonld');
    if (existingScript) {
      existingScript.remove();
    }

    if (!structuredData) {
      return;
    }

    const script = document.createElement('script');
    script.id = 'route-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, [structuredData]);

  return null;
}
