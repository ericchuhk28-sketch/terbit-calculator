/**
 * Terbit Calculator - JSON-LD Schema Generator
 * Generates structured data for search engines and rich snippets
 * Supports Tool, WebApplication, FAQPage, and BreadcrumbList schemas
 */

export interface SchemaMarkup {
  '@context': string;
  '@type': string;
  [key: string]: any;
}

/**
 * Generate Tool schema for individual calculators
 * Used for rich snippets in search results
 */
export function generateToolSchema(
  name: string,
  description: string,
  url: string,
  category: string
): SchemaMarkup {
  return {
    '@context': 'https://schema.org',
    '@type': 'Tool',
    name,
    description,
    url,
    applicationCategory: `CalculatorApplication/${category}`,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '500',
    },
    author: {
      '@type': 'Organization',
      name: 'Terbit Calculator',
      url: 'https://terbit-calculator.com',
    },
  };
}

/**
 * Generate WebApplication schema for the main site
 */
export function generateWebApplicationSchema(): SchemaMarkup {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Terbit Calculator',
    description: 'Free online calculators for financial, health, math, and business calculations',
    url: 'https://terbit-calculator.com',
    applicationCategory: 'Productivity',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '2500',
    },
    author: {
      '@type': 'Organization',
      name: 'Terbit',
      url: 'https://terbit-my.com',
    },
    browserRequirements: 'Requires JavaScript. Works on all modern browsers.',
  };
}

/**
 * Generate Organization schema
 */
export function generateOrganizationSchema(): SchemaMarkup {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Terbit Calculator',
    url: 'https://terbit-calculator.com',
    logo: 'https://terbit-calculator.com/logo.png',
    description: 'Free online calculator tools for financial, health, math, and business calculations',
    sameAs: [
      'https://www.facebook.com/terbit',
      'https://www.instagram.com/terbit',
      'https://www.twitter.com/terbit',
      'https://www.linkedin.com/company/terbit',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Support',
      email: 'support@terbit-calculator.com',
      url: 'https://terbit-calculator.com/contact',
    },
  };
}

/**
 * Generate BreadcrumbList schema for navigation
 */
export function generateBreadcrumbSchema(
  breadcrumbs: Array<{ name: string; url: string }>
): SchemaMarkup {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generate FAQPage schema for FAQ pages
 */
export function generateFAQSchema(
  faqs: Array<{ question: string; answer: string }>
): SchemaMarkup {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/**
 * Generate HowTo schema for calculator guides
 */
export function generateHowToSchema(
  title: string,
  description: string,
  steps: Array<{ name: string; description: string }>
): SchemaMarkup {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: title,
    description,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.description,
    })),
  };
}

/**
 * Generate Article schema for blog posts
 */
export function generateArticleSchema(
  headline: string,
  description: string,
  image: string,
  datePublished: string,
  dateModified: string,
  author: string
): SchemaMarkup {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    image,
    datePublished,
    dateModified,
    author: {
      '@type': 'Person',
      name: author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Terbit Calculator',
      logo: {
        '@type': 'ImageObject',
        url: 'https://terbit-calculator.com/logo.png',
      },
    },
  };
}

/**
 * Generate LocalBusiness schema (if applicable)
 */
export function generateLocalBusinessSchema(): SchemaMarkup {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Terbit Calculator',
    url: 'https://terbit-calculator.com',
    telephone: '+60-1-234-5678',
    email: 'support@terbit-calculator.com',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'MY',
      addressRegion: 'Kuala Lumpur',
    },
  };
}

/**
 * Generate AggregateOffer schema for pricing
 */
export function generateAggregateOfferSchema(): SchemaMarkup {
  return {
    '@context': 'https://schema.org',
    '@type': 'AggregateOffer',
    priceCurrency: 'USD',
    lowPrice: '0',
    highPrice: '0',
    offerCount: '26',
    offers: [
      {
        '@type': 'Offer',
        name: 'Free Calculator Tools',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
    ],
  };
}

/**
 * Generate SoftwareApplication schema
 */
export function generateSoftwareApplicationSchema(): SchemaMarkup {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Terbit Calculator',
    description: 'Free online calculator tools for various calculations',
    url: 'https://terbit-calculator.com',
    applicationCategory: 'Productivity',
    operatingSystem: 'Web Browser',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '2500',
    },
  };
}

/**
 * Generate SearchAction schema for sitelinks search box
 */
export function generateSearchActionSchema(): SchemaMarkup {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url: 'https://terbit-calculator.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://terbit-calculator.com/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

/**
 * Convert schema object to JSON-LD script tag
 */
export function schemaToScriptTag(schema: SchemaMarkup): string {
  return `<script type="application/ld+json">${JSON.stringify(schema)}</script>`;
}

/**
 * Generate multiple schemas and combine them
 */
export function generateCombinedSchema(schemas: SchemaMarkup[]): string {
  if (schemas.length === 1) {
    return schemaToScriptTag(schemas[0]);
  }

  return `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': schemas,
  })}</script>`;
}

/**
 * Calculator-specific schema templates
 */
export const CALCULATOR_SCHEMAS = {
  mortgage: {
    title: 'Mortgage Calculator Guide',
    steps: [
      { name: 'Enter Loan Amount', description: 'Input the home purchase price or loan amount' },
      { name: 'Set Interest Rate', description: 'Enter the annual interest rate' },
      { name: 'Choose Loan Term', description: 'Select the loan duration in years' },
      { name: 'Calculate', description: 'Click calculate to see monthly payment' },
    ],
  },
  loan: {
    title: 'Loan Calculator Guide',
    steps: [
      { name: 'Enter Principal', description: 'Input the loan amount' },
      { name: 'Set Interest Rate', description: 'Enter the annual percentage rate (APR)' },
      { name: 'Set Loan Term', description: 'Choose the repayment period' },
      { name: 'View Results', description: 'See monthly payment and total interest' },
    ],
  },
  bmi: {
    title: 'BMI Calculator Guide',
    steps: [
      { name: 'Enter Height', description: 'Input your height in cm or inches' },
      { name: 'Enter Weight', description: 'Input your weight in kg or lbs' },
      { name: 'Select Units', description: 'Choose metric or imperial units' },
      { name: 'Calculate BMI', description: 'Get your body mass index and health status' },
    ],
  },
  calorie: {
    title: 'Calorie Calculator Guide',
    steps: [
      { name: 'Enter Personal Info', description: 'Input age, gender, height, and weight' },
      { name: 'Select Activity Level', description: 'Choose your typical daily activity' },
      { name: 'Set Goal', description: 'Select weight loss, maintenance, or gain' },
      { name: 'Calculate', description: 'Get your daily calorie requirements' },
    ],
  },
  percentage: {
    title: 'Percentage Calculator Guide',
    steps: [
      { name: 'Choose Calculation Type', description: 'Select percentage, increase, or decrease' },
      { name: 'Enter Values', description: 'Input the numbers to calculate' },
      { name: 'Calculate', description: 'Get the percentage result' },
      { name: 'View Results', description: 'See detailed breakdown' },
    ],
  },
  age: {
    title: 'Age Calculator Guide',
    steps: [
      { name: 'Enter Birth Date', description: 'Input your date of birth' },
      { name: 'Select Today Date', description: 'Choose the reference date (usually today)' },
      { name: 'Calculate', description: 'Click to calculate your age' },
      { name: 'View Age Details', description: 'See years, months, and days' },
    ],
  },
};

/**
 * Get schema for a specific calculator
 */
export function getCalculatorSchema(calculatorId: string): SchemaMarkup | undefined {
  const schema = CALCULATOR_SCHEMAS[calculatorId as keyof typeof CALCULATOR_SCHEMAS];
  if (!schema) return undefined;

  return generateHowToSchema(
    schema.title,
    `Learn how to use the ${calculatorId} calculator`,
    schema.steps
  );
}

/**
 * Generate complete SEO schema package for homepage
 */
export function generateHomepageSchemaPackage(): string {
  const schemas = [
    generateWebApplicationSchema(),
    generateOrganizationSchema(),
    generateSearchActionSchema(),
    generateAggregateOfferSchema(),
  ];

  return generateCombinedSchema(schemas);
}

/**
 * Generate complete SEO schema package for calculator page
 */
export function generateCalculatorPageSchemaPackage(
  calculatorId: string,
  name: string,
  description: string,
  url: string,
  category: string,
  breadcrumbs: Array<{ name: string; url: string }>
): string {
  const schemas = [
    generateToolSchema(name, description, url, category),
    generateBreadcrumbSchema(breadcrumbs),
  ];

  const calculatorSchema = getCalculatorSchema(calculatorId);
  if (calculatorSchema) {
    schemas.push(calculatorSchema);
  }

  return generateCombinedSchema(schemas);
}

/**
 * Generate complete SEO schema package for FAQ page
 */
export function generateFAQPageSchemaPackage(
  faqs: Array<{ question: string; answer: string }>
): string {
  const schemas = [generateFAQSchema(faqs), generateOrganizationSchema()];

  return generateCombinedSchema(schemas);
}
