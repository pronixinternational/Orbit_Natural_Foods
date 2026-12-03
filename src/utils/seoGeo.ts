import { PlanetProduct } from '../data/products';
import { ORBIT_CONTACT_INFO } from '../data/exportData';

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function updateDynamicSeoGeo(
  view: 'home-universe' | 'products-hub' | 'product-detail' | 'leader-desk',
  planet?: PlanetProduct | null
) {
  let title = 'ORBIT Natural Foods — Indian Natural Food Ingredients & Global Export';
  let description =
    'Authentic Indian Jaggery, Moringa, Rice, Corn, Dehydrated Onion & Garlic, Mithila Makhana, and Desi Cow Ghee exported worldwide from Ballia, Uttar Pradesh & Indian ports.';

  if (view === 'products-hub') {
    title = 'ORBIT Village Bazaar — 8 Authentic Indian Natural Ingredients & HS Codes';
    description =
      'Explore the ORBIT Village Showcase: farm-sourced Indian Jaggery (HS 1701.13.10), Moringa (HS 1211.90.29), Rice, Corn, Dehydrated Alliums, Makhana (HS 2008.19.21), and Desi Cow Ghee (HS 0405.90.20).';
  } else if (view === 'product-detail' && planet) {
    const hsList = Array.from(new Set(planet.variants.map((v) => v.hsCode))).join(' / ');
    title = `${planet.name} (HS ${hsList}) — ORBIT Natural Foods India Export`;
    description = `${planet.categoryDescription} Variants: ${planet.variants
      .map((v) => v.name)
      .join(', ')}. Sourced from ${planet.variants[0]?.originRegion ?? 'India'} with export COA & compliance.`;
  } else if (view === 'leader-desk') {
    title = 'Leader Desk — ORBIT Natural Foods Trade & Visitor Management';
    description =
      'Authenticated trade lead and visitor management console for ORBIT Natural Foods.';
  }

  document.title = title;
  setMetaTag('name', 'description', description);
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);

  // Canonical link
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute(
    'href',
    window.location.origin + window.location.pathname + window.location.hash
  );

  // Inject/update dynamic Product Schema JSON-LD for GEO & Rich Results
  const existingLd = document.getElementById('orbit-dynamic-ld');
  if (existingLd) existingLd.remove();

  if (view === 'product-detail' && planet) {
    const script = document.createElement('script');
    script.id = 'orbit-dynamic-ld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: `${planet.name} — ORBIT Natural Foods`,
      description: planet.categoryDescription,
      brand: {
        '@type': 'Brand',
        name: 'ORBIT Natural Foods',
      },
      countryOfOrigin: {
        '@type': 'Country',
        name: 'India',
      },
      category: planet.cardSubtitle,
      sku: planet.variants.map((v) => v.hsCode).join(', '),
      manufacturer: {
        '@type': 'Organization',
        name: 'ORBIT Natural Foods',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'ARTO Office, Jira Basti',
          addressLocality: 'Ballia',
          addressRegion: 'Uttar Pradesh',
          postalCode: '277001',
          addressCountry: 'IN',
        },
        telephone: ORBIT_CONTACT_INFO.whatsappDisplay,
      },
    });
    document.head.appendChild(script);
  }
}
