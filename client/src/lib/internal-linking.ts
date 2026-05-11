/**
 * Terbit Calculator - Internal Linking Strategy
 * Optimizes PageRank distribution and improves SEO through strategic internal links
 */

export interface RelatedCalculator {
  id: string;
  title: string;
  path: string;
  description: string;
  category: string;
}

/**
 * Internal linking map - defines related calculators for each calculator
 * Helps distribute PageRank and improves user navigation
 */
export const INTERNAL_LINKING_MAP: Record<string, string[]> = {
  // Financial calculators
  mortgage: ['loan', 'compound-interest', 'investment', 'salary'],
  loan: ['mortgage', 'compound-interest', 'salary', 'investment'],
  'compound-interest': ['investment', 'loan', 'mortgage', 'salary'],
  investment: ['compound-interest', 'salary', 'inflation', 'loan'],
  salary: ['investment', 'sales-tax', 'inflation', 'loan'],
  'sales-tax': ['salary', 'inflation', 'percentage', 'fx'],
  inflation: ['investment', 'salary', 'compound-interest', 'fx'],
  fx: ['salary', 'inflation', 'hotel-cost', 'airline-mileage'],

  // Health calculators
  bmi: ['calorie', 'body-fat', 'bmr', 'ideal-weight'],
  calorie: ['bmi', 'bmr', 'body-fat', 'ideal-weight'],
  'body-fat': ['bmi', 'calorie', 'bmr', 'ideal-weight'],
  bmr: ['calorie', 'bmi', 'body-fat', 'ideal-weight'],
  'ideal-weight': ['bmi', 'calorie', 'body-fat', 'bmr'],

  // Math calculators
  fraction: ['percentage', 'std-dev', 'triangle', 'random'],
  percentage: ['fraction', 'sales-tax', 'triangle', 'std-dev'],
  'std-dev': ['percentage', 'fraction', 'triangle', 'random'],
  triangle: ['percentage', 'fraction', 'std-dev', 'random'],
  random: ['fraction', 'percentage', 'std-dev', 'triangle'],

  // DateTime calculators
  age: ['date-difference', 'time', 'hours', 'bmi'],
  'date-difference': ['age', 'time', 'hours', 'date-difference'],
  time: ['hours', 'age', 'date-difference', 'salary'],
  hours: ['time', 'age', 'date-difference', 'salary'],

  // Procurement calculators
  tlc: ['sales-tax', 'fx', 'investment', 'salary'],
  roadmap: ['tlc', 'investment', 'salary', 'compound-interest'],

  // Travel calculators
  'airline-mileage': ['hotel-cost', 'fx', 'investment', 'percentage'],
  'hotel-cost': ['airline-mileage', 'fx', 'salary', 'investment'],
};

/**
 * Get related calculators for a specific calculator
 */
export function getRelatedCalculators(
  calculatorId: string,
  allCalculators: Record<string, RelatedCalculator>
): RelatedCalculator[] {
  const relatedIds = INTERNAL_LINKING_MAP[calculatorId] || [];
  return relatedIds
    .map(id => allCalculators[id])
    .filter((calc): calc is RelatedCalculator => calc !== undefined);
}

/**
 * Calculate link priority based on category similarity
 */
export function calculateLinkPriority(
  sourceId: string,
  targetId: string,
  allCalculators: Record<string, RelatedCalculator>
): number {
  const source = allCalculators[sourceId];
  const target = allCalculators[targetId];

  if (!source || !target) return 0;

  // Same category = higher priority
  if (source.category === target.category) return 1.0;

  // Related categories = medium priority
  const relatedCategories: Record<string, string[]> = {
    Financial: ['Investment', 'Math'],
    Health: ['Math'],
    Math: ['Financial', 'Health'],
    'Date & Time': ['Financial'],
    Procurement: ['Financial'],
    Travel: ['Financial'],
  };

  if (relatedCategories[source.category]?.includes(target.category)) {
    return 0.7;
  }

  // Different categories = lower priority
  return 0.4;
}

/**
 * Generate breadcrumb navigation
 */
export function generateBreadcrumbs(
  currentPath: string,
  currentTitle: string
): Array<{ name: string; path: string }> {
  const breadcrumbs: Array<{ name: string; path: string }> = [
    { name: 'Home', path: '/' },
  ];

  const pathParts = currentPath.split('/').filter(Boolean);

  if (pathParts.length > 0) {
    const category = pathParts[0];
    const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);
    breadcrumbs.push({
      name: categoryTitle,
      path: `/${category}`,
    });
  }

  breadcrumbs.push({
    name: currentTitle,
    path: currentPath,
  });

  return breadcrumbs;
}

/**
 * Generate internal link HTML
 */
export function generateInternalLink(
  targetPath: string,
  targetTitle: string,
  anchorText?: string
): string {
  return `<a href="${targetPath}" title="${targetTitle}">${anchorText || targetTitle}</a>`;
}

/**
 * Generate related calculators section HTML
 */
export function generateRelatedCalculatorsHTML(
  relatedCalculators: RelatedCalculator[]
): string {
  if (relatedCalculators.length === 0) return '';

  const links = relatedCalculators
    .map(
      calc =>
        `<li><a href="${calc.path}" title="${calc.title}">${calc.title}</a> - ${calc.description}</li>`
    )
    .join('\n');

  return `
    <section class="related-calculators">
      <h2>Related Calculators</h2>
      <ul>
        ${links}
      </ul>
    </section>
  `.trim();
}

/**
 * Generate category page with links to all calculators in category
 */
export function generateCategoryPageLinks(
  categoryCalculators: RelatedCalculator[]
): string {
  const links = categoryCalculators
    .map(
      calc =>
        `<div class="calculator-card">
      <h3><a href="${calc.path}">${calc.title}</a></h3>
      <p>${calc.description}</p>
    </div>`
    )
    .join('\n');

  return `
    <div class="calculators-grid">
      ${links}
    </div>
  `.trim();
}

/**
 * Calculate internal link density for a page
 */
export function calculateLinkDensity(
  totalWords: number,
  internalLinkCount: number
): number {
  return (internalLinkCount / totalWords) * 100;
}

/**
 * Validate internal linking structure
 */
export function validateLinkingStructure(
  linkingMap: Record<string, string[]>
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Check for orphaned calculators
  const allCalculators = new Set<string>();
  Object.keys(linkingMap).forEach(id => allCalculators.add(id));
  Object.values(linkingMap).forEach(links => {
    links.forEach(id => allCalculators.add(id));
  });

  allCalculators.forEach(calcId => {
    if (!linkingMap[calcId]) {
      errors.push(`Calculator "${calcId}" is orphaned (no outgoing links)`);
    }
  });

  // Check for broken links
  Object.entries(linkingMap).forEach(([sourceId, targetIds]) => {
    targetIds.forEach(targetId => {
      if (!allCalculators.has(targetId)) {
        errors.push(`Link from "${sourceId}" to non-existent "${targetId}"`);
      }
    });
  });

  // Check for excessive links (more than 5)
  Object.entries(linkingMap).forEach(([sourceId, targetIds]) => {
    if (targetIds.length > 5) {
      errors.push(`Calculator "${sourceId}" has too many related links (${targetIds.length})`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Generate internal linking report
 */
export function generateLinkingReport(
  linkingMap: Record<string, string[]>
): {
  totalCalculators: number;
  totalLinks: number;
  averageLinksPerCalculator: number;
  linkDensity: number;
  validation: { valid: boolean; errors: string[] };
} {
  const totalCalculators = Object.keys(linkingMap).length;
  const totalLinks = Object.values(linkingMap).reduce((sum, links) => sum + links.length, 0);
  const averageLinksPerCalculator = totalLinks / totalCalculators;
  const linkDensity = (totalLinks / (totalCalculators * totalCalculators)) * 100;
  const validation = validateLinkingStructure(linkingMap);

  return {
    totalCalculators,
    totalLinks,
    averageLinksPerCalculator,
    linkDensity,
    validation,
  };
}

/**
 * Optimize internal linking for SEO
 */
export function optimizeInternalLinking(
  linkingMap: Record<string, string[]>
): Record<string, string[]> {
  const optimized: Record<string, string[]> = {};

  Object.entries(linkingMap).forEach(([sourceId, targetIds]) => {
    // Keep only top 4 most relevant links
    optimized[sourceId] = targetIds.slice(0, 4);
  });

  return optimized;
}

/**
 * Generate anchor text suggestions for internal links
 */
export function generateAnchorTextSuggestions(
  targetCalculatorTitle: string
): string[] {
  return [
    targetCalculatorTitle,
    `${targetCalculatorTitle} tool`,
    `Free ${targetCalculatorTitle}`,
    `Try our ${targetCalculatorTitle}`,
    `Calculate with ${targetCalculatorTitle}`,
  ];
}

/**
 * Calculate PageRank distribution
 */
export function calculatePageRankDistribution(
  linkingMap: Record<string, string[]>,
  dampingFactor: number = 0.85
): Record<string, number> {
  const calculators = Object.keys(linkingMap);
  const pageRank: Record<string, number> = {};

  // Initialize PageRank
  calculators.forEach(id => {
    pageRank[id] = 1 / calculators.length;
  });

  // Iterate to calculate PageRank
  for (let iteration = 0; iteration < 10; iteration++) {
    const newPageRank: Record<string, number> = {};

    calculators.forEach(id => {
      let rank = (1 - dampingFactor) / calculators.length;

      // Add contribution from pages linking to this one
      calculators.forEach(sourceId => {
        const links = linkingMap[sourceId] || [];
        if (links.includes(id)) {
          rank += (dampingFactor * pageRank[sourceId]) / links.length;
        }
      });

      newPageRank[id] = rank;
    });

    pageRank = newPageRank;
  }

  return pageRank;
}

/**
 * Identify high-priority calculators for link building
 */
export function identifyHighPriorityCalculators(
  linkingMap: Record<string, string[]>,
  topN: number = 5
): string[] {
  const pageRank = calculatePageRankDistribution(linkingMap);
  return Object.entries(pageRank)
    .sort(([, a], [, b]) => b - a)
    .slice(0, topN)
    .map(([id]) => id);
}

/**
 * Generate internal linking checklist
 */
export function generateInternalLinkingChecklist(): string[] {
  return [
    '✓ All calculators have 3-4 related calculator links',
    '✓ Links use descriptive anchor text',
    '✓ No broken internal links',
    '✓ Related calculators are contextually relevant',
    '✓ Link distribution is balanced across categories',
    '✓ Category pages link to all calculators in category',
    '✓ Homepage links to top calculators',
    '✓ FAQ page links to relevant calculators',
    '✓ Breadcrumb navigation implemented',
    '✓ Internal link density is 2-5%',
    '✓ No excessive internal linking (>5 links per page)',
    '✓ Links follow SEO best practices',
    '✓ Mobile-friendly link layout',
    '✓ Links are crawlable (not JavaScript-only)',
  ];
}
