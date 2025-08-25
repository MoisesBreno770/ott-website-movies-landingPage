import { useEffect } from 'react';

interface MetaTags {
  title?: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
}

export function useDocumentMeta({
  title,
  description,
  ogTitle,
  ogDescription,
}: MetaTags) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }

    if (description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', description);
    }

    if (ogTitle) {
      let ogMetaTitle = document.querySelector('meta[property="og:title"]');
      if (!ogMetaTitle) {
        ogMetaTitle = document.createElement('meta');
        ogMetaTitle.setAttribute('property', 'og:title');
        document.head.appendChild(ogMetaTitle);
      }
      ogMetaTitle.setAttribute('content', ogTitle);
    }

    if (ogDescription) {
      let ogMetaDescription = document.querySelector('meta[property="og:description"]');
      if (!ogMetaDescription) {
        ogMetaDescription = document.createElement('meta');
        ogMetaDescription.setAttribute('property', 'og:description');
        document.head.appendChild(ogMetaDescription);
      }
      ogMetaDescription.setAttribute('content', ogDescription);
    }

  }, [title, description, ogTitle, ogDescription]);
}
