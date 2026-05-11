/**
 * Terbit Calculator - Multi-Language Configuration
 * Manages language variants, hreflang tags, and internationalization
 */

export interface LanguageConfig {
  code: string;
  name: string;
  nativeName: string;
  direction: 'ltr' | 'rtl';
  domain: string;
  enabled: boolean;
  priority: number;
}

/**
 * Supported languages and their configurations
 */
export const LANGUAGE_CONFIGS: Record<string, LanguageConfig> = {
  en: {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    direction: 'ltr',
    domain: 'https://terbit-calculator.com',
    enabled: true,
    priority: 1,
  },
  ms: {
    code: 'ms',
    name: 'Malay',
    nativeName: 'Bahasa Melayu',
    direction: 'ltr',
    domain: 'https://ms.terbit-calculator.com',
    enabled: true,
    priority: 2,
  },
  es: {
    code: 'es',
    name: 'Spanish',
    nativeName: 'Español',
    direction: 'ltr',
    domain: 'https://es.terbit-calculator.com',
    enabled: true,
    priority: 3,
  },
  pt: {
    code: 'pt',
    name: 'Portuguese',
    nativeName: 'Português',
    direction: 'ltr',
    domain: 'https://pt.terbit-calculator.com',
    enabled: true,
    priority: 4,
  },
  ar: {
    code: 'ar',
    name: 'Arabic',
    nativeName: 'العربية',
    direction: 'rtl',
    domain: 'https://ar.terbit-calculator.com',
    enabled: true,
    priority: 5,
  },
  'zh-Hans': {
    code: 'zh-Hans',
    name: 'Simplified Chinese',
    nativeName: '简体中文',
    direction: 'ltr',
    domain: 'https://zh-hans.terbit-calculator.com',
    enabled: true,
    priority: 6,
  },
  'zh-Hant': {
    code: 'zh-Hant',
    name: 'Traditional Chinese',
    nativeName: '繁體中文',
    direction: 'ltr',
    domain: 'https://zh-hant.terbit-calculator.com',
    enabled: true,
    priority: 7,
  },
  ja: {
    code: 'ja',
    name: 'Japanese',
    nativeName: '日本語',
    direction: 'ltr',
    domain: 'https://ja.terbit-calculator.com',
    enabled: true,
    priority: 8,
  },
  ko: {
    code: 'ko',
    name: 'Korean',
    nativeName: '한국어',
    direction: 'ltr',
    domain: 'https://ko.terbit-calculator.com',
    enabled: true,
    priority: 9,
  },
  th: {
    code: 'th',
    name: 'Thai',
    nativeName: 'ไทย',
    direction: 'ltr',
    domain: 'https://th.terbit-calculator.com',
    enabled: true,
    priority: 10,
  },
};

/**
 * Get all enabled languages
 */
export function getEnabledLanguages(): LanguageConfig[] {
  return Object.values(LANGUAGE_CONFIGS)
    .filter(lang => lang.enabled)
    .sort((a, b) => a.priority - b.priority);
}

/**
 * Get language config by code
 */
export function getLanguageConfig(code: string): LanguageConfig | undefined {
  return LANGUAGE_CONFIGS[code];
}

/**
 * Get language code from domain
 */
export function getLanguageFromDomain(domain: string): string {
  const config = Object.values(LANGUAGE_CONFIGS).find(lang => lang.domain === domain);
  return config?.code || 'en';
}

/**
 * Get domain from language code
 */
export function getDomainFromLanguage(code: string): string {
  const config = getLanguageConfig(code);
  return config?.domain || LANGUAGE_CONFIGS.en.domain;
}

/**
 * Generate hreflang tags for a specific path
 */
export function generateHreflangs(path: string): Array<{ lang: string; url: string }> {
  return getEnabledLanguages().map(lang => ({
    lang: lang.code,
    url: `${lang.domain}${path}`,
  }));
}

/**
 * Generate hreflang HTML tags
 */
export function generateHreflangsHTML(path: string): string {
  const hreflangs = generateHreflangs(path);
  return hreflangs
    .map(({ lang, url }) => `<link rel="alternate" hreflang="${lang}" href="${url}" />`)
    .join('\n');
}

/**
 * Generate x-default hreflang tag
 */
export function generateXDefaultHreflang(path: string): string {
  return `<link rel="alternate" hreflang="x-default" href="${LANGUAGE_CONFIGS.en.domain}${path}" />`;
}

/**
 * Generate complete hreflang block (all languages + x-default)
 */
export function generateCompleteHreflangs(path: string): string {
  const hreflangs = generateHreflangsHTML(path);
  const xDefault = generateXDefaultHreflang(path);
  return `${hreflangs}\n${xDefault}`;
}

/**
 * Generate hreflang sitemap (for large sites)
 */
export function generateHreflangsForSitemap(path: string): string {
  const hreflangs = generateHreflangs(path);
  return hreflangs
    .map(
      ({ lang, url }) => `
    <xhtml:link
      rel="alternate"
      hreflang="${lang}"
      href="${url}" />`
    )
    .join('');
}

/**
 * Language detection based on browser preferences
 */
export function detectLanguageFromBrowser(): string {
  if (typeof navigator === 'undefined') return 'en';

  const browserLanguage = navigator.language || navigator.languages?.[0] || 'en';
  const languageCode = browserLanguage.split('-')[0];

  // Check if exact match exists
  if (getLanguageConfig(languageCode)) {
    return languageCode;
  }

  // Check for language variants (e.g., zh-Hans, zh-Hant)
  for (const lang of getEnabledLanguages()) {
    if (lang.code.startsWith(languageCode)) {
      return lang.code;
    }
  }

  return 'en';
}

/**
 * Get language from URL parameters or default
 */
export function getLanguageFromURL(): string {
  if (typeof window === 'undefined') return 'en';

  const params = new URLSearchParams(window.location.search);
  const langParam = params.get('lang');

  if (langParam && getLanguageConfig(langParam)) {
    return langParam;
  }

  return detectLanguageFromBrowser();
}

/**
 * Redirect to language-specific domain
 */
export function redirectToLanguageDomain(languageCode: string): void {
  if (typeof window === 'undefined') return;

  const config = getLanguageConfig(languageCode);
  if (!config) return;

  const currentPath = window.location.pathname + window.location.search;
  window.location.href = `${config.domain}${currentPath}`;
}

/**
 * Get canonical URL for a path
 */
export function getCanonicalURL(path: string, languageCode: string = 'en'): string {
  const domain = getDomainFromLanguage(languageCode);
  return `${domain}${path}`;
}

/**
 * Get all language variants for a path
 */
export function getLanguageVariants(path: string): Record<string, string> {
  const variants: Record<string, string> = {};
  getEnabledLanguages().forEach(lang => {
    variants[lang.code] = `${lang.domain}${path}`;
  });
  return variants;
}

/**
 * Generate language switcher data
 */
export function generateLanguageSwitcher(): Array<{
  code: string;
  name: string;
  nativeName: string;
  url: string;
}> {
  if (typeof window === 'undefined') return [];

  const currentPath = window.location.pathname + window.location.search;
  return getEnabledLanguages().map(lang => ({
    code: lang.code,
    name: lang.name,
    nativeName: lang.nativeName,
    url: `${lang.domain}${currentPath}`,
  }));
}

/**
 * Language-specific metadata
 */
export const LANGUAGE_METADATA: Record<string, { title: string; description: string }> = {
  en: {
    title: 'Terbit Calculator - Free Online Calculators',
    description: 'Free online calculators for financial, health, math, and business calculations',
  },
  ms: {
    title: 'Kalkulator Terbit - Kalkulator Percuma Dalam Talian',
    description: 'Kalkulator dalam talian percuma untuk pengiraan kewangan, kesihatan, matematik, dan perniagaan',
  },
  es: {
    title: 'Calculadora Terbit - Calculadoras en Línea Gratuitas',
    description: 'Calculadoras en línea gratuitas para cálculos financieros, de salud, matemáticos y comerciales',
  },
  pt: {
    title: 'Calculadora Terbit - Calculadoras Online Gratuitas',
    description: 'Calculadoras online gratuitas para cálculos financeiros, de saúde, matemáticos e comerciais',
  },
  ar: {
    title: 'حاسبة تربيت - حاسبات مجانية عبر الإنترنت',
    description: 'حاسبات مجانية عبر الإنترنت لحسابات مالية وصحية وحسابية وتجارية',
  },
  'zh-Hans': {
    title: '特比特计算器 - 免费在线计算器',
    description: '免费在线计算器，用于财务、健康、数学和商业计算',
  },
  'zh-Hant': {
    title: '特比特計算器 - 免費在線計算器',
    description: '免費在線計算器，用於財務、健康、數學和商業計算',
  },
  ja: {
    title: 'Terbit計算機 - 無料オンライン計算機',
    description: '財務、健康、数学、ビジネス計算用の無料オンライン計算機',
  },
  ko: {
    title: 'Terbit 계산기 - 무료 온라인 계산기',
    description: '금융, 건강, 수학 및 비즈니스 계산을 위한 무료 온라인 계산기',
  },
  th: {
    title: 'Terbit Calculator - เครื่องคิดเลขออนไลน์ฟรี',
    description: 'เครื่องคิดเลขออนไลน์ฟรีสำหรับการคำนวณด้านการเงิน สุขภาพ คณิตศาสตร์ และธุรกิจ',
  },
};

/**
 * Get language-specific metadata
 */
export function getLanguageMetadata(languageCode: string) {
  return LANGUAGE_METADATA[languageCode] || LANGUAGE_METADATA.en;
}

/**
 * Generate language-specific Open Graph tags
 */
export function generateLanguageOGTags(
  languageCode: string,
  path: string,
  customTitle?: string,
  customDescription?: string
): string {
  const metadata = getLanguageMetadata(languageCode);
  const title = customTitle || metadata.title;
  const description = customDescription || metadata.description;
  const url = getCanonicalURL(path, languageCode);

  return `
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:locale" content="${languageCode.replace('-', '_')}" />
  `.trim();
}

/**
 * Get all language variants as JSON-LD
 */
export function generateLanguageVariantsSchema(path: string): object {
  const variants = getLanguageVariants(path);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    url: variants.en,
    inLanguage: Object.keys(variants).map(code => ({
      '@type': 'Language',
      name: getLanguageConfig(code)?.name,
      alternateName: getLanguageConfig(code)?.nativeName,
      url: variants[code],
    })),
  };
}

/**
 * Language-specific calculator names
 */
export const CALCULATOR_NAMES: Record<string, Record<string, string>> = {
  mortgage: {
    en: 'Mortgage Calculator',
    ms: 'Kalkulator Gadai Janji',
    es: 'Calculadora de Hipoteca',
    pt: 'Calculadora de Hipoteca',
    ar: 'حاسبة الرهن العقاري',
    'zh-Hans': '抵押贷款计算器',
    'zh-Hant': '抵押貸款計算器',
    ja: '住宅ローン計算機',
    ko: '모기지 계산기',
    th: 'เครื่องคิดเลขสินเชื่อที่อยู่อาศัย',
  },
  bmi: {
    en: 'BMI Calculator',
    ms: 'Kalkulator BMI',
    es: 'Calculadora de IMC',
    pt: 'Calculadora de IMC',
    ar: 'حاسبة مؤشر كتلة الجسم',
    'zh-Hans': '身体质量指数计算器',
    'zh-Hant': '身體質量指數計算器',
    ja: 'BMI計算機',
    ko: 'BMI 계산기',
    th: 'เครื่องคิดเลข BMI',
  },
  // Add more calculators as needed
};

/**
 * Get calculator name in specific language
 */
export function getCalculatorName(calculatorId: string, languageCode: string): string {
  return (
    CALCULATOR_NAMES[calculatorId as keyof typeof CALCULATOR_NAMES]?.[languageCode] ||
    CALCULATOR_NAMES[calculatorId as keyof typeof CALCULATOR_NAMES]?.en ||
    calculatorId
  );
}
