/**
 * Terbit Calculator - SEO Metadata Library
 * Comprehensive SEO metadata for all 26 calculator pages
 * Optimized for search rankings and social sharing
 */

export interface CalculatorMetadata {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterTitle: string;
  twitterDescription: string;
  category: string;
  relatedCalculators: string[];
}

export const CALCULATOR_METADATA: Record<string, CalculatorMetadata> = {
  // ==================== FINANCIAL CALCULATORS ====================
  mortgage: {
    path: '/financial/mortgage',
    title: 'Mortgage Calculator - Calculate Monthly Payments & Amortization',
    description: 'Free mortgage calculator. Calculate monthly payments, total interest, and amortization schedule. Compare fixed and adjustable rates instantly.',
    keywords: [
      'mortgage calculator',
      'mortgage payment calculator',
      'monthly mortgage payment',
      'home loan calculator',
      'mortgage amortization',
      'mortgage interest calculator',
    ],
    ogTitle: 'Mortgage Calculator - Free Online Tool',
    ogDescription: 'Calculate mortgage payments and create amortization schedules',
    ogImage: 'https://terbit-calculator.com/og-mortgage.png',
    twitterTitle: 'Mortgage Calculator',
    twitterDescription: 'Calculate monthly mortgage payments instantly',
    category: 'Financial',
    relatedCalculators: ['loan', 'compound-interest', 'investment'],
  },

  loan: {
    path: '/financial/loan',
    title: 'Loan Calculator - Calculate Loan Payments & Interest',
    description: 'Free loan calculator. Calculate monthly payments, total interest, and create loan amortization schedules. Works for personal, auto, and business loans.',
    keywords: [
      'loan calculator',
      'personal loan calculator',
      'auto loan calculator',
      'loan payment calculator',
      'loan interest calculator',
      'amortization calculator',
    ],
    ogTitle: 'Loan Calculator - Free Online Tool',
    ogDescription: 'Calculate loan payments and interest instantly',
    ogImage: 'https://terbit-calculator.com/og-loan.png',
    twitterTitle: 'Loan Calculator',
    twitterDescription: 'Calculate loan payments and amortization',
    category: 'Financial',
    relatedCalculators: ['mortgage', 'compound-interest', 'salary'],
  },

  'compound-interest': {
    path: '/financial/compound-interest',
    title: 'Compound Interest Calculator - Calculate Investment Growth',
    description: 'Free compound interest calculator. Calculate compound interest on savings, investments, and loans. See how your money grows over time.',
    keywords: [
      'compound interest calculator',
      'compound interest formula',
      'investment calculator',
      'savings calculator',
      'interest calculator',
      'compound interest',
    ],
    ogTitle: 'Compound Interest Calculator',
    ogDescription: 'Calculate compound interest on investments and savings',
    ogImage: 'https://terbit-calculator.com/og-compound.png',
    twitterTitle: 'Compound Interest Calculator',
    twitterDescription: 'See how your investments grow with compound interest',
    category: 'Financial',
    relatedCalculators: ['investment', 'loan', 'mortgage'],
  },

  investment: {
    path: '/financial/investment',
    title: 'Investment Calculator - Calculate Returns & Growth',
    description: 'Free investment calculator. Calculate investment returns, future value, and ROI. Plan your investment strategy with detailed projections.',
    keywords: [
      'investment calculator',
      'investment return calculator',
      'ROI calculator',
      'return on investment',
      'investment growth calculator',
      'future value calculator',
    ],
    ogTitle: 'Investment Calculator',
    ogDescription: 'Calculate investment returns and project future growth',
    ogImage: 'https://terbit-calculator.com/og-investment.png',
    twitterTitle: 'Investment Calculator',
    twitterDescription: 'Plan your investments with accurate projections',
    category: 'Financial',
    relatedCalculators: ['compound-interest', 'salary', 'inflation'],
  },

  salary: {
    path: '/financial/salary',
    title: 'Salary Calculator - Calculate Net Pay & Deductions',
    description: 'Free salary calculator. Calculate net pay, taxes, and deductions. Compare salary offers and plan your budget accurately.',
    keywords: [
      'salary calculator',
      'net pay calculator',
      'take home pay calculator',
      'tax calculator',
      'paycheck calculator',
      'gross to net calculator',
    ],
    ogTitle: 'Salary Calculator',
    ogDescription: 'Calculate your net pay and tax deductions',
    ogImage: 'https://terbit-calculator.com/og-salary.png',
    twitterTitle: 'Salary Calculator',
    twitterDescription: 'Calculate your take-home pay instantly',
    category: 'Financial',
    relatedCalculators: ['sales-tax', 'inflation', 'loan'],
  },

  'sales-tax': {
    path: '/financial/sales-tax',
    title: 'Sales Tax Calculator - Calculate Tax on Purchases',
    description: 'Free sales tax calculator. Calculate sales tax on purchases by state. Find total cost including tax instantly.',
    keywords: [
      'sales tax calculator',
      'tax calculator',
      'sales tax',
      'state tax calculator',
      'purchase tax calculator',
    ],
    ogTitle: 'Sales Tax Calculator',
    ogDescription: 'Calculate sales tax on your purchases',
    ogImage: 'https://terbit-calculator.com/og-sales-tax.png',
    twitterTitle: 'Sales Tax Calculator',
    twitterDescription: 'Find the total cost including sales tax',
    category: 'Financial',
    relatedCalculators: ['salary', 'inflation', 'percentage'],
  },

  inflation: {
    path: '/financial/inflation',
    title: 'Inflation Calculator - Calculate Purchasing Power',
    description: 'Free inflation calculator. Calculate how inflation affects purchasing power. See what your money was worth in the past or will be worth in the future.',
    keywords: [
      'inflation calculator',
      'purchasing power calculator',
      'inflation rate calculator',
      'historical inflation',
      'future value inflation',
    ],
    ogTitle: 'Inflation Calculator',
    ogDescription: 'Calculate the impact of inflation on purchasing power',
    ogImage: 'https://terbit-calculator.com/og-inflation.png',
    twitterTitle: 'Inflation Calculator',
    twitterDescription: 'See how inflation affects your money',
    category: 'Financial',
    relatedCalculators: ['investment', 'salary', 'compound-interest'],
  },

  fx: {
    path: '/financial/fx',
    title: 'Currency Converter - Convert Foreign Exchange Rates',
    description: 'Free currency converter. Convert between currencies with real-time exchange rates. Calculate international transactions instantly.',
    keywords: [
      'currency converter',
      'forex calculator',
      'exchange rate calculator',
      'currency exchange',
      'foreign exchange',
      'money converter',
    ],
    ogTitle: 'Currency Converter',
    ogDescription: 'Convert currencies with live exchange rates',
    ogImage: 'https://terbit-calculator.com/og-fx.png',
    twitterTitle: 'Currency Converter',
    twitterDescription: 'Convert between currencies instantly',
    category: 'Financial',
    relatedCalculators: ['salary', 'investment', 'travel/hotel-cost'],
  },

  // ==================== HEALTH CALCULATORS ====================
  bmi: {
    path: '/health/bmi',
    title: 'BMI Calculator - Calculate Body Mass Index',
    description: 'Free BMI calculator. Calculate your body mass index and check if your weight is healthy. Includes BMI chart and health recommendations.',
    keywords: [
      'BMI calculator',
      'body mass index calculator',
      'BMI chart',
      'healthy weight calculator',
      'weight calculator',
      'BMI for adults',
    ],
    ogTitle: 'BMI Calculator',
    ogDescription: 'Calculate your body mass index and health status',
    ogImage: 'https://terbit-calculator.com/og-bmi.png',
    twitterTitle: 'BMI Calculator',
    twitterDescription: 'Check your body mass index instantly',
    category: 'Health',
    relatedCalculators: ['calorie', 'body-fat', 'ideal-weight'],
  },

  calorie: {
    path: '/health/calorie',
    title: 'Calorie Calculator - Calculate Daily Calorie Needs',
    description: 'Free calorie calculator. Calculate your daily calorie requirements based on activity level. Plan your diet and fitness goals accurately.',
    keywords: [
      'calorie calculator',
      'daily calorie needs',
      'calorie requirement calculator',
      'TDEE calculator',
      'calorie intake calculator',
      'calorie burn calculator',
    ],
    ogTitle: 'Calorie Calculator',
    ogDescription: 'Calculate your daily calorie requirements',
    ogImage: 'https://terbit-calculator.com/og-calorie.png',
    twitterTitle: 'Calorie Calculator',
    twitterDescription: 'Find your daily calorie needs',
    category: 'Health',
    relatedCalculators: ['bmi', 'bmr', 'body-fat'],
  },

  'body-fat': {
    path: '/health/body-fat',
    title: 'Body Fat Calculator - Calculate Body Fat Percentage',
    description: 'Free body fat calculator. Calculate body fat percentage using multiple methods. Track your fitness progress and health metrics.',
    keywords: [
      'body fat calculator',
      'body fat percentage',
      'body composition calculator',
      'fat percentage calculator',
      'lean body mass calculator',
    ],
    ogTitle: 'Body Fat Calculator',
    ogDescription: 'Calculate your body fat percentage',
    ogImage: 'https://terbit-calculator.com/og-body-fat.png',
    twitterTitle: 'Body Fat Calculator',
    twitterDescription: 'Calculate your body fat percentage',
    category: 'Health',
    relatedCalculators: ['bmi', 'bmr', 'calorie'],
  },

  bmr: {
    path: '/health/bmr',
    title: 'BMR Calculator - Calculate Basal Metabolic Rate',
    description: 'Free BMR calculator. Calculate your basal metabolic rate and daily calorie burn. Plan weight loss and fitness goals based on your metabolism.',
    keywords: [
      'BMR calculator',
      'basal metabolic rate calculator',
      'metabolism calculator',
      'calorie burn calculator',
      'TDEE calculator',
      'daily calorie burn',
    ],
    ogTitle: 'BMR Calculator',
    ogDescription: 'Calculate your basal metabolic rate',
    ogImage: 'https://terbit-calculator.com/og-bmr.png',
    twitterTitle: 'BMR Calculator',
    twitterDescription: 'Calculate your metabolism and calorie burn',
    category: 'Health',
    relatedCalculators: ['calorie', 'bmi', 'body-fat'],
  },

  'ideal-weight': {
    path: '/health/ideal-weight',
    title: 'Ideal Weight Calculator - Calculate Healthy Weight Range',
    description: 'Free ideal weight calculator. Calculate your healthy weight range based on height and age. Get personalized weight recommendations.',
    keywords: [
      'ideal weight calculator',
      'healthy weight calculator',
      'weight range calculator',
      'target weight calculator',
      'goal weight calculator',
    ],
    ogTitle: 'Ideal Weight Calculator',
    ogDescription: 'Calculate your ideal healthy weight range',
    ogImage: 'https://terbit-calculator.com/og-ideal-weight.png',
    twitterTitle: 'Ideal Weight Calculator',
    twitterDescription: 'Find your ideal healthy weight',
    category: 'Health',
    relatedCalculators: ['bmi', 'calorie', 'body-fat'],
  },

  // ==================== MATH CALCULATORS ====================
  fraction: {
    path: '/math/fraction',
    title: 'Fraction Calculator - Add, Subtract, Multiply, Divide',
    description: 'Free fraction calculator. Add, subtract, multiply, and divide fractions. Simplify fractions and convert to decimals instantly.',
    keywords: [
      'fraction calculator',
      'add fractions calculator',
      'fraction simplifier',
      'decimal to fraction',
      'fraction to decimal',
      'mixed number calculator',
    ],
    ogTitle: 'Fraction Calculator',
    ogDescription: 'Calculate with fractions easily',
    ogImage: 'https://terbit-calculator.com/og-fraction.png',
    twitterTitle: 'Fraction Calculator',
    twitterDescription: 'Add, subtract, multiply, divide fractions',
    category: 'Math',
    relatedCalculators: ['percentage', 'std-dev', 'random'],
  },

  percentage: {
    path: '/math/percentage',
    title: 'Percentage Calculator - Calculate Percentages Instantly',
    description: 'Free percentage calculator. Calculate percentages, percent change, and percentage increase/decrease. Solve percentage problems easily.',
    keywords: [
      'percentage calculator',
      'percent calculator',
      'percentage increase calculator',
      'percentage decrease calculator',
      'percent change calculator',
      'discount calculator',
    ],
    ogTitle: 'Percentage Calculator',
    ogDescription: 'Calculate percentages and percent changes',
    ogImage: 'https://terbit-calculator.com/og-percentage.png',
    twitterTitle: 'Percentage Calculator',
    twitterDescription: 'Calculate percentages instantly',
    category: 'Math',
    relatedCalculators: ['fraction', 'triangle', 'std-dev'],
  },

  'std-dev': {
    path: '/math/std-dev',
    title: 'Standard Deviation Calculator - Calculate Statistical Variance',
    description: 'Free standard deviation calculator. Calculate mean, variance, and standard deviation. Analyze data sets and statistical distributions.',
    keywords: [
      'standard deviation calculator',
      'variance calculator',
      'mean calculator',
      'statistical calculator',
      'data analysis calculator',
      'population standard deviation',
    ],
    ogTitle: 'Standard Deviation Calculator',
    ogDescription: 'Calculate standard deviation and variance',
    ogImage: 'https://terbit-calculator.com/og-std-dev.png',
    twitterTitle: 'Standard Deviation Calculator',
    twitterDescription: 'Calculate statistical variance',
    category: 'Math',
    relatedCalculators: ['percentage', 'fraction', 'random'],
  },

  triangle: {
    path: '/math/triangle',
    title: 'Triangle Calculator - Calculate Area, Perimeter & Angles',
    description: 'Free triangle calculator. Calculate triangle area, perimeter, sides, and angles. Solve geometry problems with multiple calculation methods.',
    keywords: [
      'triangle calculator',
      'triangle area calculator',
      'triangle perimeter calculator',
      'triangle angle calculator',
      'pythagorean theorem calculator',
      'geometry calculator',
    ],
    ogTitle: 'Triangle Calculator',
    ogDescription: 'Calculate triangle properties and dimensions',
    ogImage: 'https://terbit-calculator.com/og-triangle.png',
    twitterTitle: 'Triangle Calculator',
    twitterDescription: 'Calculate triangle area and angles',
    category: 'Math',
    relatedCalculators: ['percentage', 'std-dev', 'fraction'],
  },

  random: {
    path: '/math/random',
    title: 'Random Number Generator - Generate Random Numbers',
    description: 'Free random number generator. Generate random numbers, sequences, and lists. Perfect for games, lotteries, and statistical sampling.',
    keywords: [
      'random number generator',
      'random number',
      'random sequence generator',
      'lottery number generator',
      'random list generator',
      'random picker',
    ],
    ogTitle: 'Random Number Generator',
    ogDescription: 'Generate random numbers and sequences',
    ogImage: 'https://terbit-calculator.com/og-random.png',
    twitterTitle: 'Random Number Generator',
    twitterDescription: 'Generate random numbers instantly',
    category: 'Math',
    relatedCalculators: ['fraction', 'percentage', 'std-dev'],
  },

  // ==================== DATE & TIME CALCULATORS ====================
  age: {
    path: '/datetime/age',
    title: 'Age Calculator - Calculate Your Exact Age',
    description: 'Free age calculator. Calculate your exact age in years, months, and days. Find out how many days old you are.',
    keywords: [
      'age calculator',
      'how old am I',
      'age in days calculator',
      'birthday calculator',
      'age calculator by date of birth',
    ],
    ogTitle: 'Age Calculator',
    ogDescription: 'Calculate your exact age instantly',
    ogImage: 'https://terbit-calculator.com/og-age.png',
    twitterTitle: 'Age Calculator',
    twitterDescription: 'Find out your exact age',
    category: 'Date & Time',
    relatedCalculators: ['date-difference', 'time', 'hours'],
  },

  'date-difference': {
    path: '/datetime/date-difference',
    title: 'Date Difference Calculator - Calculate Days Between Dates',
    description: 'Free date difference calculator. Calculate the number of days, weeks, months, and years between two dates. Perfect for project planning.',
    keywords: [
      'date difference calculator',
      'days between dates calculator',
      'date calculator',
      'days calculator',
      'date range calculator',
      'time between dates',
    ],
    ogTitle: 'Date Difference Calculator',
    ogDescription: 'Calculate days between dates',
    ogImage: 'https://terbit-calculator.com/og-date-difference.png',
    twitterTitle: 'Date Difference Calculator',
    twitterDescription: 'Calculate days between any two dates',
    category: 'Date & Time',
    relatedCalculators: ['age', 'time', 'hours'],
  },

  time: {
    path: '/datetime/time',
    title: 'Time Calculator - Add & Subtract Time',
    description: 'Free time calculator. Add and subtract time intervals. Calculate total hours, minutes, and seconds for project management and scheduling.',
    keywords: [
      'time calculator',
      'add time calculator',
      'time addition calculator',
      'hours and minutes calculator',
      'time duration calculator',
      'elapsed time calculator',
    ],
    ogTitle: 'Time Calculator',
    ogDescription: 'Add and subtract time intervals',
    ogImage: 'https://terbit-calculator.com/og-time.png',
    twitterTitle: 'Time Calculator',
    twitterDescription: 'Calculate time intervals easily',
    category: 'Date & Time',
    relatedCalculators: ['hours', 'date-difference', 'age'],
  },

  hours: {
    path: '/datetime/hours',
    title: 'Hours Calculator - Calculate Work Hours & Payroll',
    description: 'Free hours calculator. Calculate work hours, overtime, and payroll. Track employee hours and generate timesheets.',
    keywords: [
      'hours calculator',
      'work hours calculator',
      'payroll calculator',
      'time tracking calculator',
      'overtime calculator',
      'timesheet calculator',
    ],
    ogTitle: 'Hours Calculator',
    ogDescription: 'Calculate work hours and payroll',
    ogImage: 'https://terbit-calculator.com/og-hours.png',
    twitterTitle: 'Hours Calculator',
    twitterDescription: 'Calculate work hours and overtime',
    category: 'Date & Time',
    relatedCalculators: ['time', 'date-difference', 'salary'],
  },

  // ==================== PROCUREMENT CALCULATORS ====================
  tlc: {
    path: '/procurement/tlc',
    title: 'Total Landed Cost Calculator - Calculate Import Costs',
    description: 'Free total landed cost calculator. Calculate all import costs including shipping, tariffs, and taxes. Essential for procurement professionals.',
    keywords: [
      'total landed cost calculator',
      'TLC calculator',
      'import cost calculator',
      'landed cost',
      'shipping cost calculator',
      'tariff calculator',
    ],
    ogTitle: 'Total Landed Cost Calculator',
    ogDescription: 'Calculate total import costs and landed expenses',
    ogImage: 'https://terbit-calculator.com/og-tlc.png',
    twitterTitle: 'Total Landed Cost Calculator',
    twitterDescription: 'Calculate import costs and tariffs',
    category: 'Procurement',
    relatedCalculators: ['sales-tax', 'fx', 'investment'],
  },

  roadmap: {
    path: '/procurement/roadmap',
    title: 'Procurement Roadmap - Strategic Planning Tool',
    description: 'Free procurement roadmap tool. Plan your procurement strategy and timeline. Organize supplier management and sourcing activities.',
    keywords: [
      'procurement roadmap',
      'procurement planning',
      'supplier management',
      'sourcing strategy',
      'procurement strategy',
      'supply chain planning',
    ],
    ogTitle: 'Procurement Roadmap',
    ogDescription: 'Plan your procurement strategy',
    ogImage: 'https://terbit-calculator.com/og-roadmap.png',
    twitterTitle: 'Procurement Roadmap',
    twitterDescription: 'Strategic procurement planning tool',
    category: 'Procurement',
    relatedCalculators: ['tlc', 'investment', 'salary'],
  },

  // ==================== TRAVEL CALCULATORS ====================
  'airline-mileage': {
    path: '/travel/airline-mileage',
    title: 'Airline Mileage Calculator - Calculate Frequent Flyer Miles',
    description: 'Free airline mileage calculator. Calculate frequent flyer miles and rewards. Plan your travel rewards strategy and redemptions.',
    keywords: [
      'airline miles calculator',
      'frequent flyer miles calculator',
      'miles calculator',
      'rewards calculator',
      'flight miles calculator',
      'frequent flyer rewards',
    ],
    ogTitle: 'Airline Mileage Calculator',
    ogDescription: 'Calculate frequent flyer miles and rewards',
    ogImage: 'https://terbit-calculator.com/og-airline.png',
    twitterTitle: 'Airline Mileage Calculator',
    twitterDescription: 'Calculate your frequent flyer miles',
    category: 'Travel',
    relatedCalculators: ['hotel-cost', 'fx', 'investment'],
  },

  'hotel-cost': {
    path: '/travel/hotel-cost',
    title: 'Hotel Cost Calculator - Calculate Travel Accommodation Costs',
    description: 'Free hotel cost calculator. Calculate accommodation expenses for trips. Compare hotel prices and plan your travel budget.',
    keywords: [
      'hotel cost calculator',
      'accommodation cost calculator',
      'travel budget calculator',
      'hotel price calculator',
      'trip cost calculator',
      'travel expense calculator',
    ],
    ogTitle: 'Hotel Cost Calculator',
    ogDescription: 'Calculate hotel and accommodation costs',
    ogImage: 'https://terbit-calculator.com/og-hotel.png',
    twitterTitle: 'Hotel Cost Calculator',
    twitterDescription: 'Calculate your travel accommodation costs',
    category: 'Travel',
    relatedCalculators: ['airline-mileage', 'fx', 'salary'],
  },
};

/**
 * Get metadata for a specific calculator
 */
export function getCalculatorMetadata(calculatorId: string): CalculatorMetadata | undefined {
  return CALCULATOR_METADATA[calculatorId];
}

/**
 * Get all calculators by category
 */
export function getCalculatorsByCategory(category: string): CalculatorMetadata[] {
  return Object.values(CALCULATOR_METADATA).filter(calc => calc.category === category);
}

/**
 * Get all unique categories
 */
export function getAllCategories(): string[] {
  const categories = new Set(Object.values(CALCULATOR_METADATA).map(calc => calc.category));
  return Array.from(categories).sort();
}

/**
 * Generate meta tags HTML for a calculator
 */
export function generateMetaTagsHTML(metadata: CalculatorMetadata): string {
  return `
    <title>${metadata.title}</title>
    <meta name="description" content="${metadata.description}" />
    <meta name="keywords" content="${metadata.keywords.join(', ')}" />
    <meta property="og:title" content="${metadata.ogTitle}" />
    <meta property="og:description" content="${metadata.ogDescription}" />
    <meta property="og:image" content="${metadata.ogImage}" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${metadata.twitterTitle}" />
    <meta name="twitter:description" content="${metadata.twitterDescription}" />
    <meta name="twitter:image" content="${metadata.ogImage}" />
    <link rel="canonical" href="https://terbit-calculator.com${metadata.path}" />
  `.trim();
}

/**
 * Get related calculators for internal linking
 */
export function getRelatedCalculators(calculatorId: string): CalculatorMetadata[] {
  const metadata = getCalculatorMetadata(calculatorId);
  if (!metadata) return [];

  return metadata.relatedCalculators
    .map(id => getCalculatorMetadata(id))
    .filter((calc): calc is CalculatorMetadata => calc !== undefined);
}
