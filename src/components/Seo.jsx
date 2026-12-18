import { useEffect } from 'react'
import products from '../data/products'

// EDIT: replace with the real domain once registered (also update
// index.html, public/robots.txt and public/sitemap.xml).
const SITE_URL = 'https://www.curovapharma.com'

// Injects Product structured data (JSON-LD) built from src/data/products.js,
// so Google can show each product as a rich result. Renders nothing visible.
export default function Seo() {
  useEffect(() => {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Curova Pharma Products',
      itemListElement: products.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          '@id': `${SITE_URL}/#${p.id}`,
          name: p.name,
          sku: p.id,
          url: `${SITE_URL}/#${p.id}`,
          alternateName: `${p.name} ${p.category}`,
          description: `${p.tagline}. Composition: ${p.composition}. Pack: ${p.pack}.`,
          image: new URL(p.image, window.location.origin).href,
          category: p.category,
          additionalProperty: [
            { '@type': 'PropertyValue', name: 'Composition', value: p.composition },
            { '@type': 'PropertyValue', name: 'Pack size', value: p.pack },
          ],
          brand: {
            '@type': 'Brand',
            name: 'Curova Pharma',
          },
          manufacturer: { '@id': `${SITE_URL}/#organization` },
          offers: {
            '@type': 'Offer',
            url: `${SITE_URL}/#${p.id}`,
            priceCurrency: 'INR',
            price: (p.price.match(/\d+(?:\.\d+)?/) || ['0'])[0],
            availability: 'https://schema.org/InStock',
          },
        },
      })),
    }

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = 'product-jsonld'
    script.textContent = JSON.stringify(data)
    document.head.appendChild(script)
    return () => script.remove()
  }, [])

  return null
}
