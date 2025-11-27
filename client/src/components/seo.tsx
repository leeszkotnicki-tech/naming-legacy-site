import { useEffect } from "react";

interface ArticleSchema {
  headline: string;
  description: string;
  author: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  articleSection?: string;
  wordCount?: number;
}

interface ItemListSchema {
  name: string;
  description: string;
  numberOfItems: number;
  itemListElement: Array<{
    name: string;
    description?: string;
    position: number;
  }>;
}

interface WebSiteSchema {
  name: string;
  description: string;
  url: string;
}

interface SEOProps {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonical?: string;
  type?: "website" | "article";
  article?: ArticleSchema;
  itemList?: ItemListSchema;
  webSite?: WebSiteSchema;
}

export function SEO({ 
  title, 
  description, 
  ogTitle, 
  ogDescription,
  ogImage = "https://naminglegacy.com/og-image.png",
  canonical,
  type = "website",
  article,
  itemList,
  webSite
}: SEOProps) {
  useEffect(() => {
    document.title = title;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }
    
    let ogTypeMeta = document.querySelector('meta[property="og:type"]');
    if (!ogTypeMeta) {
      ogTypeMeta = document.createElement('meta');
      ogTypeMeta.setAttribute('property', 'og:type');
      document.head.appendChild(ogTypeMeta);
    }
    ogTypeMeta.setAttribute('content', type);
    
    let ogUrlMeta = document.querySelector('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute('content', canonical || window.location.href);
    
    let ogSiteNameMeta = document.querySelector('meta[property="og:site_name"]');
    if (!ogSiteNameMeta) {
      ogSiteNameMeta = document.createElement('meta');
      ogSiteNameMeta.setAttribute('property', 'og:site_name');
      document.head.appendChild(ogSiteNameMeta);
    }
    ogSiteNameMeta.setAttribute('content', 'Naming Legacy');
    
    const ogTitleMeta = document.querySelector('meta[property="og:title"]');
    if (ogTitleMeta) {
      ogTitleMeta.setAttribute('content', ogTitle || title);
    }
    
    const ogDescMeta = document.querySelector('meta[property="og:description"]');
    if (ogDescMeta) {
      ogDescMeta.setAttribute('content', ogDescription || description);
    }
    
    const ogImageMeta = document.querySelector('meta[property="og:image"]');
    if (ogImageMeta) {
      ogImageMeta.setAttribute('content', ogImage);
    }
    
    let twitterCardMeta = document.querySelector('meta[name="twitter:card"]');
    if (!twitterCardMeta) {
      twitterCardMeta = document.createElement('meta');
      twitterCardMeta.setAttribute('name', 'twitter:card');
      document.head.appendChild(twitterCardMeta);
    }
    twitterCardMeta.setAttribute('content', 'summary_large_image');
    
    const twitterTitleMeta = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitleMeta) {
      twitterTitleMeta.setAttribute('content', ogTitle || title);
    }
    
    const twitterDescMeta = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescMeta) {
      twitterDescMeta.setAttribute('content', ogDescription || description);
    }
    
    const twitterImageMeta = document.querySelector('meta[name="twitter:image"]');
    if (twitterImageMeta) {
      twitterImageMeta.setAttribute('content', ogImage);
    }
    
    if (canonical) {
      let linkCanonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
      if (!linkCanonical) {
        linkCanonical = document.createElement('link');
        linkCanonical.rel = 'canonical';
        document.head.appendChild(linkCanonical);
      }
      linkCanonical.href = canonical;
    }
    
    const existingSchemas = document.querySelectorAll('script[type="application/ld+json"][data-seo-component="true"]');
    existingSchemas.forEach(schema => schema.remove());
    
    const schemas: object[] = [];
    
    if (webSite) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": webSite.name,
        "description": webSite.description,
        "url": webSite.url,
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": `${webSite.url}?search={search_term_string}`
          },
          "query-input": "required name=search_term_string"
        }
      });
    }
    
    if (itemList) {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": itemList.name,
        "description": itemList.description,
        "numberOfItems": itemList.numberOfItems,
        "itemListElement": itemList.itemListElement.map((item, index) => ({
          "@type": "ListItem",
          "position": item.position || index + 1,
          "name": item.name,
          ...(item.description && { "description": item.description })
        }))
      });
    }
    
    if (article && type === "article") {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": article.headline,
        "description": article.description,
        "image": article.image || ogImage,
        "datePublished": article.datePublished,
        "dateModified": article.dateModified || article.datePublished,
        "author": {
          "@type": "Organization",
          "name": article.author,
          "url": "https://naminglegacy.com"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Naming Legacy",
          "url": "https://naminglegacy.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://naminglegacy.com/logo.png"
          }
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": canonical || window.location.href
        },
        ...(article.articleSection && { "articleSection": article.articleSection }),
        ...(article.wordCount && { "wordCount": article.wordCount })
      });
    }
    
    schemas.forEach((schema) => {
      const schemaScript = document.createElement('script');
      schemaScript.type = 'application/ld+json';
      schemaScript.setAttribute('data-seo-component', 'true');
      schemaScript.textContent = JSON.stringify(schema);
      document.head.appendChild(schemaScript);
    });
  }, [title, description, ogTitle, ogDescription, ogImage, canonical, type, article, itemList, webSite]);
  
  return null;
}
