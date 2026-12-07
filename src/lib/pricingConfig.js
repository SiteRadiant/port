/**
 * Centralized Regional Pricing Configuration for SiteRadiant
 *
 * Configured Regions:
 * - IN: India (INR, ₹)
 * - US: United States (USD, $)
 * - GB: United Kingdom (GBP, £)
 * - CA: Canada (CAD, C$)
 * - AU: Australia (AUD, A$)
 * - AE: United Arab Emirates (AED, AED )
 * - EU: Europe (EUR, €)
 *
 * Note:
 * - If a regional price is not set, or is null/undefined, the UI displays "Get a Quote".
 * - If price is 0, the UI displays "Custom".
 * - Each region has its own hardcoded prices — no exchange rates are used.
 */

export const REGIONS = {
  IN: {
    code: 'IN',
    name: 'India',
    flag: '🇮🇳',
    currency: 'INR',
    symbol: '₹',
    locale: 'en-IN',
    budgets: [
      'Under ₹10,000',
      '₹10,000 - ₹30,000',
      '₹30,000 - ₹1,00,000',
      '₹1,00,000 - ₹5,00,000',
      'Above ₹5,00,000'
    ]
  },
  US: {
    code: 'US',
    name: 'United States',
    flag: '🇺🇸',
    currency: 'USD',
    symbol: '$',
    locale: 'en-US',
    budgets: [
      'Under $1,000',
      '$1,000 - $2,500',
      '$2,500 - $5,000',
      '$5,000 - $15,000',
      'Above $15,000'
    ]
  },
  GB: {
    code: 'GB',
    name: 'United Kingdom',
    flag: '🇬🇧',
    currency: 'GBP',
    symbol: '£',
    locale: 'en-GB',
    budgets: [
      'Under £800',
      '£800 - £2,000',
      '£2,000 - £4,000',
      '£4,000 - £12,000',
      'Above £12,000'
    ]
  },
  CA: {
    code: 'CA',
    name: 'Canada',
    flag: '🇨🇦',
    currency: 'CAD',
    symbol: 'C$',
    locale: 'en-CA',
    budgets: [
      'Under C$1,200',
      'C$1,200 - C$3,500',
      'C$3,500 - C$7,000',
      'C$7,000 - C$20,000',
      'Above C$20,000'
    ]
  },
  AU: {
    code: 'AU',
    name: 'Australia',
    flag: '🇦🇺',
    currency: 'AUD',
    symbol: 'A$',
    locale: 'en-AU',
    budgets: [
      'Under A$1,500',
      'A$1,500 - A$3,800',
      'A$3,800 - A$7,500',
      'A$7,500 - A$22,000',
      'Above A$22,000'
    ]
  },
  AE: {
    code: 'AE',
    name: 'United Arab Emirates',
    flag: '🇦🇪',
    currency: 'AED',
    symbol: 'AED ',
    locale: 'en-AE',
    budgets: [
      'Under AED 3,500',
      'AED 3,500 - AED 9,500',
      'AED 9,500 - AED 18,500',
      'AED 18,500 - AED 55,000',
      'Above AED 55,000'
    ]
  },
  EU: {
    code: 'EU',
    name: 'Europe',
    flag: '🇪🇺',
    currency: 'EUR',
    symbol: '€',
    locale: 'en-IE',
    budgets: [
      'Under €1,000',
      '€1,000 - €2,300',
      '€2,300 - €4,650',
      '€4,650 - €14,000',
      'Above €14,000'
    ]
  }
};

export const EUROPEAN_COUNTRY_CODES = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR',
  'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL',
  'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE'
]);

export const DEFAULT_REGION = 'IN';

/**
 * Regional pricing data table.
 * All existing Indian INR prices are preserved exactly as they are.
 * Each region has its own hardcoded prices.
 */
export const regionalPricingData = {
  website: {
    title: 'Website Development',
    subtitle: 'Fast, SEO-ready websites and web applications built to turn visitors into customers.',
    tagline: 'Crafted to Convert',
    plans: [
      {
        name: 'Starter',
        popular: false,
        desc: 'Clean, fast marketing websites',
        features: [
          'Up to 5 pages',
          'Custom responsive design',
          'Contact form',
          'Basic on-page SEO',
          'Social media integration'
        ],
        pricing: {
          IN: { price: 7999, original: 10999 },
          US: { price: 850 },
          GB: { price: 675 },
          CA: { price: 1150 },
          AU: { price: 1300 },
          AE: { price: 3100 },
          EU: { price: 800 }
        }
      },
      {
        name: 'Growth',
        popular: true,
        desc: 'Full-stack web app with CMS',
        features: [
          'Up to 10 pages',
          'Premium custom design',
          'CMS integration',
          'Advanced enquiry forms',
          'Blog integration',
          'Basic on-page SEO'
        ],
        pricing: {
          IN: { price: 11499, original: 15999 },
          US: { price: 1350 },
          GB: { price: 1050 },
          CA: { price: 1850 },
          AU: { price: 2050 },
          AE: { price: 4950 },
          EU: { price: 1250 }
        }
      },
      {
        name: 'Enterprise',
        popular: false,
        desc: 'Complex portals and platforms',
        features: [
          'Up to 20 pages',
          'Fully custom UI/UX',
          'Advanced CMS integration',
          'Custom functionality',
          'Third-party integrations',
          'Performance optimization'
        ],
        pricing: {
          IN: { price: 21999, original: 34999 },
          US: { price: 2500 },
          GB: { price: 1950 },
          CA: { price: 3400 },
          AU: { price: 3800 },
          AE: { price: 9200 },
          EU: { price: 2300 }
        }
      }
    ]
  },
  ecommerce: {
    title: 'E-Commerce Development',
    subtitle: 'Scalable online stores and marketplaces built to drive sales.',
    tagline: 'Commerce, Accelerated',
    plans: [
      {
        name: 'Starter',
        popular: false,
        desc: 'Custom store',
        features: [
          'Custom storefront',
          'Shopping cart and checkout',
          'Payment gateway integration',
          'Product and category management',
          'Basic order management'
        ],
        pricing: {
          IN: { price: 19999, original: 24999 },
          US: { price: 2000 },
          GB: { price: 1600 },
          CA: { price: 2700 },
          AU: { price: 3000 },
          AE: { price: 7350 },
          EU: { price: 1850 }
        }
      },
      {
        name: 'Growth',
        popular: true,
        desc: 'Premium custom storefront',
        features: [
          'Premium storefront design',
          'Product filters and variants',
          'Inventory management',
          'Coupon and discount management',
          'Customer accounts',
          'Sales dashboard'
        ],
        pricing: {
          IN: { price: 29999, original: 49999 },
          US: { price: 3200 },
          GB: { price: 2550 },
          CA: { price: 4350 },
          AU: { price: 4800 },
          AE: { price: 11750 },
          EU: { price: 2950 }
        }
      },
      {
        name: 'Enterprise',
        popular: false,
        desc: 'Advanced custom e-commerce',
        features: [
          'Fully custom storefront',
          'Advanced product management',
          'Custom pricing functionality',
          'ERP / CRM integration',
          'Advanced admin dashboard',
          'Custom e-commerce functionality'
        ],
        pricing: {
          IN: { price: 89999, original: 149999 },
          US: { price: 6500 },
          GB: { price: 5200 },
          CA: { price: 8850 },
          AU: { price: 9800 },
          AE: { price: 23900 },
          EU: { price: 6000 }
        }
      }
    ]
  },
  lms: {
    title: 'LMS Development',
    subtitle: 'Scalable e-learning platforms to host courses, manage students, and monetize your knowledge.',
    tagline: 'Teach the World',
    plans: [
      {
        name: 'Starter',
        popular: false,
        desc: 'Basic course hosting',
        features: [
          'Student registration and login',
          'Course management',
          'Video and document uploads',
          'Student dashboard',
          'Basic progress tracking'
        ],
        pricing: {
          IN: { price: 24999, original: 34999 },
          US: { price: 1500 },
          GB: { price: 1200 },
          CA: { price: 2050 },
          AU: { price: 2250 },
          AE: { price: 5500 },
          EU: { price: 1400 }
        }
      },
      {
        name: 'Growth',
        popular: true,
        desc: 'Advanced e-learning portal',
        features: [
          'Everything in Starter',
          'Multiple instructor accounts',
          'Quizzes and assessments',
          'Assignment submissions',
          'Completion certificates',
          'Payment gateway integration'
        ],
        pricing: {
          IN: { price: 39999, original: 54999 },
          US: { price: 2400 },
          GB: { price: 1950 },
          CA: { price: 3250 },
          AU: { price: 3600 },
          AE: { price: 8800 },
          EU: { price: 2250 }
        }
      },
      {
        name: 'Enterprise',
        popular: false,
        desc: 'Full-scale learning platform',
        features: [
          'Everything in Growth',
          'Advanced role management',
          'Custom student dashboards',
          'Live class integration',
          'Advanced reporting',
          'Custom functionality'
        ],
        pricing: {
          IN: { price: 99999, original: 149999 },
          US: { price: 5000 },
          GB: { price: 4000 },
          CA: { price: 6800 },
          AU: { price: 7500 },
          AE: { price: 18400 },
          EU: { price: 4650 }
        }
      }
    ]
  }
};
