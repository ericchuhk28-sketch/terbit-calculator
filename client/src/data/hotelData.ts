export interface HotelChain {
  id: string;
  brand: string;
  programme: string;
  flag: string;
  region: string;
  pointsPerDollar: number; // base earning rate (points per USD spent)
  tierMultipliers: {
    base: number;
    silver: number;
    gold: number;
    platinum: number;
    titanium?: number;
    diamond?: number;
  };
  tiers: Array<{ name: string; nightsRequired: number; color: string }>;
  pointCentsValue: number; // approximate value per point in USD cents
  redemptionPointsPerNight: {
    budget: number;
    midscale: number;
    upscale: number;
    luxury: number;
  };
  taxRate: number; // typical tax rate %
  serviceCharge: number; // typical service charge %
  pointsExpiry: string;
  website: string;
}

export const HOTEL_CHAINS: HotelChain[] = [
  // --- Global Mega Chains ---
  {
    id: "marriott",
    brand: "Marriott International",
    programme: "Marriott Bonvoy",
    flag: "🇺🇸",
    region: "Americas",
    pointsPerDollar: 10,
    tierMultipliers: { base: 1, silver: 1.2, gold: 1.5, platinum: 1.75, titanium: 2.0 },
    tiers: [
      { name: "Member", nightsRequired: 0, color: "#6b7280" },
      { name: "Silver Elite", nightsRequired: 10, color: "#9ca3af" },
      { name: "Gold Elite", nightsRequired: 25, color: "#d97706" },
      { name: "Platinum Elite", nightsRequired: 50, color: "#6d28d9" },
      { name: "Titanium Elite", nightsRequired: 75, color: "#0f172a" },
      { name: "Ambassador Elite", nightsRequired: 100, color: "#b45309" },
    ],
    pointCentsValue: 0.7,
    redemptionPointsPerNight: { budget: 7500, midscale: 17500, upscale: 35000, luxury: 70000 },
    taxRate: 12,
    serviceCharge: 10,
    pointsExpiry: "Points expire after 24 months of inactivity",
    website: "https://www.marriott.com/loyalty",
  },
  {
    id: "hilton",
    brand: "Hilton Hotels & Resorts",
    programme: "Hilton Honors",
    flag: "🇺🇸",
    region: "Americas",
    pointsPerDollar: 10,
    tierMultipliers: { base: 1, silver: 1.5, gold: 1.75, platinum: 2.0, diamond: 2.5 },
    tiers: [
      { name: "Member", nightsRequired: 0, color: "#6b7280" },
      { name: "Silver", nightsRequired: 10, color: "#9ca3af" },
      { name: "Gold", nightsRequired: 40, color: "#d97706" },
      { name: "Diamond", nightsRequired: 60, color: "#1d4ed8" },
    ],
    pointCentsValue: 0.5,
    redemptionPointsPerNight: { budget: 5000, midscale: 20000, upscale: 50000, luxury: 95000 },
    taxRate: 12,
    serviceCharge: 10,
    pointsExpiry: "Points expire after 12 months of inactivity",
    website: "https://www.hilton.com/en/hilton-honors",
  },
  {
    id: "ihg",
    brand: "IHG Hotels & Resorts",
    programme: "IHG One Rewards",
    flag: "🇬🇧",
    region: "Europe",
    pointsPerDollar: 10,
    tierMultipliers: { base: 1, silver: 1.5, gold: 2.0, platinum: 2.5 },
    tiers: [
      { name: "Club", nightsRequired: 0, color: "#6b7280" },
      { name: "Silver", nightsRequired: 10, color: "#9ca3af" },
      { name: "Gold", nightsRequired: 40, color: "#d97706" },
      { name: "Platinum", nightsRequired: 70, color: "#6d28d9" },
      { name: "Spire", nightsRequired: 75, color: "#0f172a" },
    ],
    pointCentsValue: 0.5,
    redemptionPointsPerNight: { budget: 5000, midscale: 15000, upscale: 35000, luxury: 70000 },
    taxRate: 12,
    serviceCharge: 10,
    pointsExpiry: "Points expire after 12 months of inactivity",
    website: "https://www.ihg.com/onerewards",
  },
  {
    id: "hyatt",
    brand: "Hyatt Hotels",
    programme: "World of Hyatt",
    flag: "🇺🇸",
    region: "Americas",
    pointsPerDollar: 5,
    tierMultipliers: { base: 1, silver: 1.5, gold: 2.0, platinum: 2.5 },
    tiers: [
      { name: "Member", nightsRequired: 0, color: "#6b7280" },
      { name: "Discoverist", nightsRequired: 10, color: "#059669" },
      { name: "Explorist", nightsRequired: 30, color: "#0284c7" },
      { name: "Globalist", nightsRequired: 60, color: "#7c3aed" },
    ],
    pointCentsValue: 1.7,
    redemptionPointsPerNight: { budget: 3500, midscale: 12000, upscale: 20000, luxury: 40000 },
    taxRate: 12,
    serviceCharge: 10,
    pointsExpiry: "Points expire after 24 months of inactivity",
    website: "https://world.hyatt.com",
  },
  {
    id: "accor",
    brand: "Accor Hotels",
    programme: "ALL — Accor Live Limitless",
    flag: "🇫🇷",
    region: "Europe",
    pointsPerDollar: 2,
    tierMultipliers: { base: 1, silver: 1.25, gold: 1.5, platinum: 2.0 },
    tiers: [
      { name: "Classic", nightsRequired: 0, color: "#6b7280" },
      { name: "Silver", nightsRequired: 10, color: "#9ca3af" },
      { name: "Gold", nightsRequired: 30, color: "#d97706" },
      { name: "Platinum", nightsRequired: 60, color: "#6d28d9" },
      { name: "Diamond", nightsRequired: 100, color: "#0f172a" },
    ],
    pointCentsValue: 2.0,
    redemptionPointsPerNight: { budget: 2000, midscale: 5000, upscale: 10000, luxury: 20000 },
    taxRate: 12,
    serviceCharge: 10,
    pointsExpiry: "Points expire after 12 months of inactivity",
    website: "https://all.accor.com",
  },
  {
    id: "wyndham",
    brand: "Wyndham Hotels & Resorts",
    programme: "Wyndham Rewards",
    flag: "🇺🇸",
    region: "Americas",
    pointsPerDollar: 10,
    tierMultipliers: { base: 1, silver: 1.25, gold: 1.5, platinum: 2.0 },
    tiers: [
      { name: "Blue", nightsRequired: 0, color: "#3b82f6" },
      { name: "Gold", nightsRequired: 10, color: "#d97706" },
      { name: "Platinum", nightsRequired: 40, color: "#6d28d9" },
      { name: "Diamond", nightsRequired: 75, color: "#0f172a" },
    ],
    pointCentsValue: 0.9,
    redemptionPointsPerNight: { budget: 7500, midscale: 15000, upscale: 30000, luxury: 60000 },
    taxRate: 12,
    serviceCharge: 10,
    pointsExpiry: "Points expire after 18 months of inactivity",
    website: "https://www.wyndhamhotels.com/wyndham-rewards",
  },
  {
    id: "bestwestern",
    brand: "Best Western Hotels",
    programme: "Best Western Rewards",
    flag: "🇺🇸",
    region: "Americas",
    pointsPerDollar: 10,
    tierMultipliers: { base: 1, silver: 1.25, gold: 1.5, platinum: 2.0 },
    tiers: [
      { name: "Blue", nightsRequired: 0, color: "#3b82f6" },
      { name: "Gold", nightsRequired: 10, color: "#d97706" },
      { name: "Platinum", nightsRequired: 30, color: "#6d28d9" },
      { name: "Diamond", nightsRequired: 50, color: "#0f172a" },
      { name: "Diamond Select", nightsRequired: 75, color: "#b45309" },
    ],
    pointCentsValue: 0.6,
    redemptionPointsPerNight: { budget: 8000, midscale: 16000, upscale: 32000, luxury: 64000 },
    taxRate: 12,
    serviceCharge: 10,
    pointsExpiry: "Points expire after 12 months of inactivity",
    website: "https://www.bestwestern.com/en_US/rewards.html",
  },
  {
    id: "radisson",
    brand: "Radisson Hotel Group",
    programme: "Radisson Rewards",
    flag: "🇧🇪",
    region: "Europe",
    pointsPerDollar: 20,
    tierMultipliers: { base: 1, silver: 1.25, gold: 1.5, platinum: 2.0 },
    tiers: [
      { name: "Club", nightsRequired: 0, color: "#6b7280" },
      { name: "Silver", nightsRequired: 10, color: "#9ca3af" },
      { name: "Gold", nightsRequired: 30, color: "#d97706" },
      { name: "Platinum", nightsRequired: 60, color: "#6d28d9" },
    ],
    pointCentsValue: 0.3,
    redemptionPointsPerNight: { budget: 9000, midscale: 18000, upscale: 36000, luxury: 72000 },
    taxRate: 12,
    serviceCharge: 10,
    pointsExpiry: "Points expire after 12 months of inactivity",
    website: "https://www.radissonhotels.com/en-us/rewards",
  },
  {
    id: "shangri-la",
    brand: "Shangri-La Hotels",
    programme: "Shangri-La Circle",
    flag: "🇭🇰",
    region: "Asia Pacific",
    pointsPerDollar: 3,
    tierMultipliers: { base: 1, silver: 1.5, gold: 2.0, platinum: 2.5 },
    tiers: [
      { name: "Jade", nightsRequired: 0, color: "#059669" },
      { name: "Gold", nightsRequired: 25, color: "#d97706" },
      { name: "Diamond", nightsRequired: 50, color: "#1d4ed8" },
    ],
    pointCentsValue: 1.2,
    redemptionPointsPerNight: { budget: 5000, midscale: 12000, upscale: 25000, luxury: 50000 },
    taxRate: 10,
    serviceCharge: 10,
    pointsExpiry: "Points expire after 36 months",
    website: "https://www.shangri-la.com/circle",
  },
  {
    id: "choice",
    brand: "Choice Hotels International",
    programme: "Choice Privileges",
    flag: "🇺🇸",
    region: "Americas",
    pointsPerDollar: 10,
    tierMultipliers: { base: 1, silver: 1.25, gold: 1.5, platinum: 2.0 },
    tiers: [
      { name: "Member", nightsRequired: 0, color: "#6b7280" },
      { name: "Gold", nightsRequired: 10, color: "#d97706" },
      { name: "Platinum", nightsRequired: 20, color: "#6d28d9" },
      { name: "Diamond", nightsRequired: 40, color: "#0f172a" },
    ],
    pointCentsValue: 0.6,
    redemptionPointsPerNight: { budget: 6000, midscale: 12000, upscale: 24000, luxury: 48000 },
    taxRate: 12,
    serviceCharge: 10,
    pointsExpiry: "Points expire after 18 months of inactivity",
    website: "https://www.choicehotels.com/choice-privileges",
  },
  // --- Asia Pacific ---
  {
    id: "banyan-tree",
    brand: "Banyan Tree Hotels",
    programme: "Banyan Tree Sanctuary Club",
    flag: "🇸🇬",
    region: "Asia Pacific",
    pointsPerDollar: 5,
    tierMultipliers: { base: 1, silver: 1.5, gold: 2.0, platinum: 2.5 },
    tiers: [
      { name: "Sanctuary", nightsRequired: 0, color: "#059669" },
      { name: "Sanctuary Plus", nightsRequired: 15, color: "#d97706" },
      { name: "Sanctuary Elite", nightsRequired: 30, color: "#7c3aed" },
    ],
    pointCentsValue: 1.0,
    redemptionPointsPerNight: { budget: 8000, midscale: 18000, upscale: 35000, luxury: 70000 },
    taxRate: 9,
    serviceCharge: 10,
    pointsExpiry: "Points expire after 24 months",
    website: "https://www.banyantree.com/sanctuary-club",
  },
  {
    id: "minor",
    brand: "Minor Hotels (Anantara, AVANI, NH)",
    programme: "Minor DISCOVERY",
    flag: "🇹🇭",
    region: "Asia Pacific",
    pointsPerDollar: 5,
    tierMultipliers: { base: 1, silver: 1.25, gold: 1.5, platinum: 2.0 },
    tiers: [
      { name: "Classic", nightsRequired: 0, color: "#6b7280" },
      { name: "Silver", nightsRequired: 10, color: "#9ca3af" },
      { name: "Gold", nightsRequired: 30, color: "#d97706" },
      { name: "Platinum", nightsRequired: 60, color: "#6d28d9" },
    ],
    pointCentsValue: 0.8,
    redemptionPointsPerNight: { budget: 5000, midscale: 12000, upscale: 25000, luxury: 50000 },
    taxRate: 7,
    serviceCharge: 10,
    pointsExpiry: "Points expire after 24 months",
    website: "https://www.minordiscovery.com",
  },
  // --- Middle East ---
  {
    id: "jumeirah",
    brand: "Jumeirah Hotels & Resorts",
    programme: "Jumeirah One",
    flag: "🇦🇪",
    region: "Middle East",
    pointsPerDollar: 5,
    tierMultipliers: { base: 1, silver: 1.5, gold: 2.0, platinum: 3.0 },
    tiers: [
      { name: "Blue", nightsRequired: 0, color: "#3b82f6" },
      { name: "Silver", nightsRequired: 10, color: "#9ca3af" },
      { name: "Gold", nightsRequired: 25, color: "#d97706" },
      { name: "Platinum", nightsRequired: 50, color: "#6d28d9" },
    ],
    pointCentsValue: 1.5,
    redemptionPointsPerNight: { budget: 10000, midscale: 25000, upscale: 50000, luxury: 100000 },
    taxRate: 5,
    serviceCharge: 7,
    pointsExpiry: "Points expire after 24 months",
    website: "https://www.jumeirah.com/jumeirah-one",
  },
  {
    id: "rotana",
    brand: "Rotana Hotels",
    programme: "Rotana Rewards",
    flag: "🇦🇪",
    region: "Middle East",
    pointsPerDollar: 5,
    tierMultipliers: { base: 1, silver: 1.5, gold: 2.0, platinum: 2.5 },
    tiers: [
      { name: "Classic", nightsRequired: 0, color: "#6b7280" },
      { name: "Silver", nightsRequired: 10, color: "#9ca3af" },
      { name: "Gold", nightsRequired: 25, color: "#d97706" },
      { name: "Platinum", nightsRequired: 50, color: "#6d28d9" },
    ],
    pointCentsValue: 1.0,
    redemptionPointsPerNight: { budget: 8000, midscale: 20000, upscale: 40000, luxury: 80000 },
    taxRate: 5,
    serviceCharge: 7,
    pointsExpiry: "Points expire after 24 months",
    website: "https://www.rotana.com/rotana-rewards",
  },
];

export const REGIONS = ["All Regions", "Americas", "Europe", "Asia Pacific", "Middle East"];

export const PROPERTY_CATEGORIES = [
  { value: "budget", label: "Budget / Economy (< $80/night)" },
  { value: "midscale", label: "Midscale ($80–$200/night)" },
  { value: "upscale", label: "Upscale ($200–$500/night)" },
  { value: "luxury", label: "Luxury (> $500/night)" },
];

export const TIER_OPTIONS = [
  { value: "base", label: "Base Member" },
  { value: "silver", label: "Silver" },
  { value: "gold", label: "Gold" },
  { value: "platinum", label: "Platinum / Diamond" },
  { value: "titanium", label: "Titanium / Top Tier" },
];
