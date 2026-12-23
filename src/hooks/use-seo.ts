import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface SeoOptions {
  /** Chave i18n do título da página. Se omitida, usa só o título padrão do site. */
  titleKey?: string;
  /** Chave i18n da descrição. Se omitida, mantém a descrição padrão do index.html. */
  descriptionKey?: string;
  /** Caminho da página, ex.: "/projects". Usado no canonical e no og:url. */
  path: string;
  /** Páginas sem valor para busca (ex.: 404) */
  noIndex?: boolean;
}

const SITE_NAME = 'Lucas Anselmo';
const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(
  /\/$/,
  ''
);

function setMeta(selector: string, attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Atualiza título, descrição, canonical, Open Graph e idioma do documento
 * a cada troca de rota ou de idioma. Os valores estáticos em index.html
 * continuam servindo para crawlers que não executam JavaScript.
 */
export function useSeo({ titleKey, descriptionKey, path, noIndex }: SeoOptions) {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const lang = i18n.language.startsWith('pt') ? 'pt-BR' : 'en';
    const baseTitle = t('seo.default_title');
    const title = titleKey ? `${t(titleKey)} | ${SITE_NAME}` : baseTitle;
    const description = descriptionKey
      ? t(descriptionKey)
      : t('seo.default_description');
    const url = SITE_URL ? `${SITE_URL}${path === '/' ? '' : path}` : undefined;

    document.documentElement.lang = lang;
    document.title = title;

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
      description
    );
    setMeta(
      'meta[property="og:locale"]',
      'property',
      'og:locale',
      lang === 'pt-BR' ? 'pt_BR' : 'en_US'
    );
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      description
    );
    setMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noIndex ? 'noindex, follow' : 'index, follow'
    );

    if (url) {
      setCanonical(url);
      setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    }
  }, [t, i18n.language, titleKey, descriptionKey, path, noIndex]);
}
