import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { enitexaSeo } from '../data/enitexaSeo';

const DEFAULTS = {
  title: 'Sarang Rajan | Portfolio',
  description:
    'Sarang Rajan — Mobile Team Lead & Full Stack Developer. Portfolio of apps, platforms, and digital products.',
  image: 'https://sarangrajan.in/logo.png',
};

const ENITEXA_OG_IMAGE = 'https://sarangrajan.in/assets/enitexa-logo-dark-bg.jpg';

function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Sets document title + meta for portfolio and Enitexa.Ai routes.
 * Helps Google / social previews once the page is crawled.
 */
export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalized = pathname.replace(/\/$/, '') || '/';
    const page =
      enitexaSeo[normalized] ||
      (normalized.startsWith('/enitexa.ai')
        ? enitexaSeo['/enitexa.ai']
        : DEFAULTS);

    const title = page.title;
    const description = page.description;
    const url = `https://sarangrajan.in${normalized === '/' ? '/' : normalized}`;
    const isEnitexa = normalized.startsWith('/enitexa.ai');
    const image = isEnitexa ? ENITEXA_OG_IMAGE : DEFAULTS.image;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', isEnitexa ? 'Enitexa.Ai' : 'Sarang Rajan');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', image);
    upsertMeta('name', 'twitter:card', 'summary');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', image);
    upsertLink('canonical', url);
  }, [pathname]);

  return null;
}
