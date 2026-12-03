export interface ProductVariant {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  applications: string[];
  form: string;
  meshOrGrade: string;
  moistureMax: string;
  shelfLife: string;
  retailPack: string;
  bulkPack: string;
  moq: string;
  hsCode: string;
  originRegion: string;
  accentHex: string;
}

export type ProductCategoryGroup =
  | 'plant-based'
  | 'grains-cereals'
  | 'dehydrated-veg'
  | 'traditional-foods';

export interface PlanetProduct {
  id:
    | 'jaggery'
    | 'moringa'
    | 'rice'
    | 'corn'
    | 'onion'
    | 'garlic'
    | 'makhana'
    | 'ghee';
  name: string;
  categoryGroup: ProductCategoryGroup;
  cardSubtitle: string;
  shortTagline: string;
  categoryDescription: string;
  originStory: string;
  orbitRadius: number;
  orbitSpeed: number;
  orbitTilt: number;
  initialAngle: number;
  planetScale: number;
  primaryColor: string;
  secondaryColor: string;
  atmosphereColor: string;
  image?: string;
  variants: ProductVariant[];
}

export type ExperienceSectionId =
  | 'global-export'
  | 'b2b-ingredients'
  | 'retail-products'
  | 'clean-natural'
  | 'quality-assurance'
  | 'our-products'
  | 'our-story'
  | 'contact';

export const PLANET_PRODUCTS: PlanetProduct[] = [
  {
    id: 'jaggery',
    name: 'Jaggery',
    categoryGroup: 'plant-based',
    cardSubtitle: "Nature's Sweetener",
    shortTagline: 'Unrefined golden cane sweetener',
    categoryDescription:
      'Slow-evaporated sugarcane juice from Western Indian cooperatives, offered in crystalline powder and precision-cut cubes.',
    originStory:
      'Cultivated in mineral-rich alluvial soils of Kolhapur and Maharashtra, clarified using traditional plant-based okra mucilage without chemical bleaching agents.',
    orbitRadius: 8.6,
    orbitSpeed: 0.028,
    orbitTilt: 0.08,
    initialAngle: 3.08,
    planetScale: 1.24,
    primaryColor: '#C87D28',
    secondaryColor: '#F1B85C',
    atmosphereColor: '#E5A140',
    image: '/src/assets/images/ingredient_jaggery_macro_1796249333244.jpg',
    variants: [
      {
        id: 'jaggery-powder',
        name: 'Jaggery Powder',
        subtitle: 'Free-flowing golden cane crystals',
        description:
          'Finely granulated, low-moisture natural cane jaggery powder engineered for rapid dissolution in beverages, bakery premixes, and retail table sachets.',
        applications: [
          'Artisanal Bakery & Confectionery',
          'Functional Beverage Sweetening',
          'Retail Table Pantry Pouches',
        ],
        form: 'Fine free-flowing crystalline powder',
        meshOrGrade: '30–40 Mesh Export Grade',
        moistureMax: '≤ 2.5%',
        shelfLife: '18 Months (ambient sealed)',
        retailPack: '400g Matte-Black Zip Pouch',
        bulkPack: '25 kg Multi-Wall Kraft Bag w/ PE Liner',
        moq: '1 Metric Ton (B2B) · 500 Units (Retail)',
        hsCode: '1701.13.10',
        originRegion: 'Kolhapur, Maharashtra, India',
        accentHex: '#E5A94E',
      },
      {
        id: 'jaggery-cubes',
        name: 'Jaggery Cubes',
        subtitle: 'Precision-molded golden cane blocks',
        description:
          'Uniformly portioned 8g–10g unrefined cane jaggery cubes retaining rich caramel-molasses notes, designed for culinary dosing and premium retail jars.',
        applications: [
          'Specialty Tea & Coffee Accompaniment',
          'Gourmet Culinary & Sauce Glazes',
          'Branded Glass Jar Retail',
        ],
        form: 'Uniformly molded golden amber cubes',
        meshOrGrade: '8g / 10g Calibrated Cubes',
        moistureMax: '≤ 3.5%',
        shelfLife: '15 Months',
        retailPack: '350g Faceted Glass Jar',
        bulkPack: '20 kg Corrugated Export Carton',
        moq: '1 Metric Ton (B2B) · 500 Units (Retail)',
        hsCode: '1701.13.10',
        originRegion: 'Mandya & Kolhapur, India',
        accentHex: '#C87D28',
      },
    ],
  },
  {
    id: 'moringa',
    name: 'Moringa',
    categoryGroup: 'plant-based',
    cardSubtitle: 'The Green Superfood',
    shortTagline: 'Shade-dried botanical leaf powder',
    categoryDescription:
      'Vibrant emerald Moringa oleifera leaf harvest, gently shade-dried and cryogenic-milled to preserve natural chlorophyll tone.',
    originStory:
      'Grown across smallholder farms in Tamil Nadu and Andhra Pradesh, harvested before dawn and dehydrated in low-temperature solar tunnels to retain natural color and aroma.',
    orbitRadius: 7.4,
    orbitSpeed: 0.032,
    orbitTilt: -0.05,
    initialAngle: -2.01,
    planetScale: 1.18,
    primaryColor: '#1E7A55',
    secondaryColor: '#48A97B',
    atmosphereColor: '#2E9468',
    variants: [
      {
        id: 'moringa-powder',
        name: 'Moringa Leaf Powder',
        subtitle: 'Micro-milled 100-mesh botanical leaf',
        description:
          'Single-origin shade-dried Moringa oleifera leaf powder offering smooth dispersion in smoothie blends, savory seasonings, pasta doughs, and nutraceutical formulations.',
        applications: [
          'Plant-Based Beverage Premixes',
          'Culinary Seasoning & Savory Blends',
          'Private-Label Botanical Tins',
        ],
        form: 'Ultra-fine vibrant emerald powder',
        meshOrGrade: '80–100 Mesh Air-Classified',
        moistureMax: '≤ 6.5%',
        shelfLife: '24 Months (light-barrier pack)',
        retailPack: '200g Matte-Black UV Barrier Pouch',
        bulkPack: '20 kg Foil-Lined Fiber Drum',
        moq: '500 kg (B2B) · 500 Units (Retail)',
        hsCode: '1211.90.29',
        originRegion: 'Coimbatore & Erode, Tamil Nadu, India',
        accentHex: '#2E9468',
      },
    ],
  },
  {
    id: 'rice',
    name: 'Rice',
    categoryGroup: 'grains-cereals',
    cardSubtitle: 'Flakes, Vermicelli & Powder',
    shortTagline: 'Heirloom grains, flakes & vermicelli',
    categoryDescription:
      'Versatile rice derivatives milled from selected Indian non-GMO paddy varieties—spanning flattened poha flakes, extruded vermicelli, and silk-milled flour.',
    originStory:
      'Sourced from irrigated river basins of Chhattisgarh, Punjab, and Telangana, processed in BRCGS-certified automated rice mills with optical color sorting.',
    orbitRadius: 8.8,
    orbitSpeed: 0.029,
    orbitTilt: 0.05,
    initialAngle: 2.38,
    planetScale: 1.18,
    primaryColor: '#E8E0CF',
    secondaryColor: '#D4AF6A',
    atmosphereColor: '#DFC793',
    variants: [
      {
        id: 'rice-flakes',
        name: 'Rice Flakes (Poha)',
        subtitle: 'Thin & medium rolled parboiled flakes',
        description:
          'Lightly parboiled and precision-rolled rice flakes with clean ivory brightness and consistent rehydration behavior for breakfast cereals and savory snacks.',
        applications: [
          'Ready-to-Cook Breakfast Mixes',
          'Extruded & Baked Snack Bars',
          'Ethnic Retail Pantry Packs',
        ],
        form: 'Rolled flat ivory rice flakes',
        meshOrGrade: 'Thin (0.6mm) / Medium (1.1mm)',
        moistureMax: '≤ 11.0%',
        shelfLife: '12 Months',
        retailPack: '500g Matte-Black Stand-Up Pouch',
        bulkPack: '25 kg PP Woven / Kraft Sack',
        moq: '5 Metric Tons (B2B) · 1,000 Units (Retail)',
        hsCode: '1104.19.00',
        originRegion: 'Raipur, Chhattisgarh, India',
        accentHex: '#ECE6D8',
      },
      {
        id: 'rice-vermicelli',
        name: 'Rice Vermicelli',
        subtitle: 'Delicate non-sticky steamed rice strands',
        description:
          'Naturally gluten-free rice vermicelli extruded from pure aged rice flour without synthetic binders, yielding clean texture in hot broths and stir-fries.',
        applications: [
          'Foodservice Noodle Entrées',
          'Instant Cup & Meal Kits',
          'Gourmet Retail Pantry Boxes',
        ],
        form: 'Extruded fine ivory rice noodles',
        meshOrGrade: '0.8mm – 1.2mm Strand Diameter',
        moistureMax: '≤ 10.5%',
        shelfLife: '18 Months',
        retailPack: '400g Gold-Foiled Rigid Box',
        bulkPack: '10 kg Export Master Carton',
        moq: '2 Metric Tons (B2B) · 1,000 Units (Retail)',
        hsCode: '1902.30.10',
        originRegion: 'Erode, Tamil Nadu, India',
        accentHex: '#D9C8A3',
      },
      {
        id: 'rice-powder',
        name: 'Rice Powder',
        subtitle: 'Ultra-fine white & parboiled rice flour',
        description:
          'Clean-tasting, allergen-friendly milled rice flour engineered for gluten-free baking, crisp tempura batters, and baby cereal formulations.',
        applications: [
          'Gluten-Free Bakery & Pastry',
          'Crisp Coating & Batter Systems',
          'Infant & Clinical Nutrition Bases',
        ],
        form: 'Silky micro-milled rice flour',
        meshOrGrade: '100–120 Mesh Fine Flour',
        moistureMax: '≤ 11.5%',
        shelfLife: '12 Months',
        retailPack: '500g Resealable Matte Pouch',
        bulkPack: '25 kg Multi-Wall Kraft Bag',
        moq: '5 Metric Tons (B2B) · 1,000 Units (Retail)',
        hsCode: '1102.90.29',
        originRegion: 'Karnal & Raipur, India',
        accentHex: '#F3EFE6',
      },
    ],
  },
  {
    id: 'corn',
    name: 'Corn',
    categoryGroup: 'grains-cereals',
    cardSubtitle: 'Flakes & Starch Solutions',
    shortTagline: 'Non-GMO golden flakes & native starch',
    categoryDescription:
      'Industrial and retail maize derivatives processed from traceable Indian yellow dent corn—delivering crisp golden flakes and high-purity native starch.',
    originStory:
      'Harvested from fertile Malwa Plateau and Karnataka maize belts, wet-milled and roller-flaked under strict aflatoxin and non-GMO screening protocols.',
    orbitRadius: 7.8,
    orbitSpeed: 0.031,
    orbitTilt: -0.06,
    initialAngle: -1.07,
    planetScale: 1.2,
    primaryColor: '#D9A026',
    secondaryColor: '#F3CA52',
    atmosphereColor: '#EAB93E',
    variants: [
      {
        id: 'corn-flakes',
        name: 'Corn Flakes',
        subtitle: 'Golden toasted breakfast & coating flakes',
        description:
          'Crisp golden maize flakes crafted from dehulled grits, available as unsweetened cereal bases or coarse crushed crumbs for plant-based savory coatings.',
        applications: [
          'Breakfast Cereal Manufacturing',
          'Savory Crumb & Breading Systems',
          'Retail Gourmet Breakfast Boxes',
        ],
        form: 'Toasted golden maize flakes',
        meshOrGrade: 'Whole Flake / Crushed Crumb (4–8 Mesh)',
        moistureMax: '≤ 4.0%',
        shelfLife: '12 Months',
        retailPack: '375g Matte-Black Gold Carton',
        bulkPack: '15 kg Food-Grade PE Liner Carton',
        moq: '3 Metric Tons (B2B) · 1,000 Units (Retail)',
        hsCode: '1904.10.10',
        originRegion: 'Indore, Madhya Pradesh, India',
        accentHex: '#F0BE3D',
      },
      {
        id: 'corn-starch',
        name: 'Corn Starch',
        subtitle: 'Food & pharma grade native maize starch',
        description:
          'High-whiteness native corn starch with consistent viscosity profile for sauces, soups, confectionery molding, and clean-label thickening.',
        applications: [
          'Sauces, Soups & Gravy Thickening',
          'Bakery Texture & Crispness Control',
          'Confectionery & Dusting Agent',
        ],
        form: 'Luminous satin-white fine powder',
        meshOrGrade: '≥ 99% Passing 100 Mesh',
        moistureMax: '≤ 12.5%',
        shelfLife: '24 Months',
        retailPack: '400g Matte-Black Resealable Pouch',
        bulkPack: '25 kg Paper Bag / 850 kg Jumbo Bag',
        moq: '10 Metric Tons (B2B) · 1,000 Units (Retail)',
        hsCode: '1108.12.00',
        originRegion: 'Davangere, Karnataka, India',
        accentHex: '#F7F3E8',
      },
    ],
  },
  {
    id: 'onion',
    name: 'Dehydrated Onion',
    categoryGroup: 'dehydrated-veg',
    cardSubtitle: 'Flakes & Powder',
    shortTagline: 'Aromatic rose-purple flakes & powder',
    categoryDescription:
      'Precision air-dried Indian red and pink onions preserving natural pungency and deep color for global culinary and seasoning houses.',
    originStory:
      'Sourced from Mahuva—India’s premier dehydration hub in Gujarat—washed, optical-sorted, and gently dried in multi-stage conveyor kilns.',
    orbitRadius: 11.0,
    orbitSpeed: 0.026,
    orbitTilt: 0.07,
    initialAngle: -0.36,
    planetScale: 1.24,
    primaryColor: '#7A3B5E',
    secondaryColor: '#C87D87',
    atmosphereColor: '#B5637D',
    variants: [
      {
        id: 'onion-flakes',
        name: 'Dehydrated Onion Flakes',
        subtitle: 'Crisp kibbled red & pink onion petals',
        description:
          'Uniformly sliced, low-moisture dehydrated onion flakes delivering authentic sautéed aroma and visual appeal in dry soup mixes, spice rubs, and ready meals.',
        applications: [
          'Dry Soup & Meal Kit Formulations',
          'Meat & Plant-Based Spice Rubs',
          'Foodservice Culinary Prep',
        ],
        form: 'Crisp kibbled rose-violet flakes',
        meshOrGrade: '8–15mm Standard Kibbled',
        moistureMax: '≤ 5.5%',
        shelfLife: '24 Months',
        retailPack: '180g Amber Glass Spice Jar',
        bulkPack: '14 kg / 20 kg PE-Lined Carton',
        moq: '2 Metric Tons (B2B) · 500 Units (Retail)',
        hsCode: '0712.20.00',
        originRegion: 'Mahuva, Gujarat, India',
        accentHex: '#B96B84',
      },
      {
        id: 'onion-powder',
        name: 'Dehydrated Onion Powder',
        subtitle: 'High-pungency 100-mesh aromatic powder',
        description:
          'Finely milled dehydrated onion powder with anti-caking moisture control, providing uniform savory depth across extruded snacks, dressings, and savory seasonings.',
        applications: [
          'Snack Seasonings & Tortilla Dusting',
          'Condiments, Ketchups & Dressings',
          'Global Spice Retail Range',
        ],
        form: 'Fine aromatic cream-mauve powder',
        meshOrGrade: '80–100 Mesh',
        moistureMax: '≤ 5.0%',
        shelfLife: '24 Months',
        retailPack: '200g Matte-Black Spice Tin',
        bulkPack: '25 kg Foil-Lined Kraft Bag',
        moq: '2 Metric Tons (B2B) · 500 Units (Retail)',
        hsCode: '0712.20.00',
        originRegion: 'Mahuva, Gujarat, India',
        accentHex: '#D8A2AD',
      },
    ],
  },
  {
    id: 'garlic',
    name: 'Dehydrated Garlic',
    categoryGroup: 'dehydrated-veg',
    cardSubtitle: 'Flakes, Powder & Cloves',
    shortTagline: 'Ivory cloves, flakes & milled powder',
    categoryDescription:
      'High-allicin Indian garlic varieties dehydrated to lock in sharp savory character across whole dried cloves, sliced flakes, and fine powders.',
    originStory:
      'Cultivated in Neemuch and Gujarat winter harvests, peeled pneumatically and dehydrated within 24 hours of field intake for peak aroma retention.',
    orbitRadius: 11.4,
    orbitSpeed: 0.025,
    orbitTilt: -0.04,
    initialAngle: 0.42,
    planetScale: 1.24,
    primaryColor: '#DFD2B5',
    secondaryColor: '#C5A059',
    atmosphereColor: '#D9BC82',
    variants: [
      {
        id: 'garlic-cloves',
        name: 'Dehydrated Garlic Cloves',
        subtitle: 'Whole peeled & dried aromatic cloves',
        description:
          'Intact dehydrated whole garlic cloves offering extended ambient stability, effortless rehydration, and zero peeling labor for commercial kitchens and pickle processors.',
        applications: [
          'Commercial Pickling & Preserves',
          'Slow-Simmered Sauces & Curries',
          'Specialty Culinary Jars',
        ],
        form: 'Whole peeled ivory-gold cloves',
        meshOrGrade: 'Whole Clove Select (12–18mm)',
        moistureMax: '≤ 5.5%',
        shelfLife: '24 Months',
        retailPack: '200g Glass Jar w/ Gold Seal',
        bulkPack: '20 kg PE-Lined Master Carton',
        moq: '1 Metric Ton (B2B) · 500 Units (Retail)',
        hsCode: '0712.90.30',
        originRegion: 'Neemuch & Saurashtra, India',
        accentHex: '#EAE0C8',
      },
      {
        id: 'garlic-flakes',
        name: 'Dehydrated Garlic Flakes',
        subtitle: 'Thin-sliced champagne-ivory chips',
        description:
          'Evenly sliced garlic flakes dried to crisp golden-ivory perfection, ideal for roasting, frying into aromatic garnishes, or blending into coarse rubs.',
        applications: [
          'Artisanal Spice Grinders & Rubs',
          'Toasted Savory Toppings',
          'Meal Kit & Ramen Garnish Packs',
        ],
        form: 'Thin sliced crisp ivory flakes',
        meshOrGrade: '2–3mm Slice Thickness',
        moistureMax: '≤ 5.5%',
        shelfLife: '24 Months',
        retailPack: '160g Matte-Black Tin',
        bulkPack: '15 kg / 20 kg Carton w/ Liner',
        moq: '2 Metric Tons (B2B) · 500 Units (Retail)',
        hsCode: '0712.90.30',
        originRegion: 'Mahuva, Gujarat, India',
        accentHex: '#D8C396',
      },
      {
        id: 'garlic-powder',
        name: 'Dehydrated Garlic Powder',
        subtitle: 'Pungent 100-mesh culinary garlic flour',
        description:
          'Concentrated dehydrated garlic powder standardized for consistent flavor potency across industrial marinades, savory snacks, and dry blends.',
        applications: [
          'Marinades, Sausage & Savory Meats',
          'Extruded Snack & Cracker Seasoning',
          'Retail Pantry Spice Collection',
        ],
        form: 'Fine warm-ivory powder',
        meshOrGrade: '80–100 Mesh',
        moistureMax: '≤ 5.0%',
        shelfLife: '24 Months',
        retailPack: '200g Matte-Black Spice Tin',
        bulkPack: '25 kg Foil-Lined Export Bag',
        moq: '2 Metric Tons (B2B) · 500 Units (Retail)',
        hsCode: '0712.90.20',
        originRegion: 'Mahuva, Gujarat, India',
        accentHex: '#F0E6CE',
      },
    ],
  },
  {
    id: 'makhana',
    name: 'Makhana',
    categoryGroup: 'plant-based',
    cardSubtitle: 'Premium Fox Nuts',
    shortTagline: 'Popped wetland lotus fox nuts',
    categoryDescription:
      'Hand-harvested Euryale ferox lotus seeds from Bihar wetlands, traditionally popped into light, crisp pearl-white spheres.',
    originStory:
      'Foraged from natural freshwater ponds in Mithila, Bihar—sun-dried, graded by sieve size (4 to 6 Suta), and slow-popped over earthen heat.',
    orbitRadius: 7.6,
    orbitSpeed: 0.03,
    orbitTilt: 0.05,
    initialAngle: 1.66,
    planetScale: 1.18,
    primaryColor: '#EFECE3',
    secondaryColor: '#267856',
    atmosphereColor: '#6DB393',
    variants: [
      {
        id: 'makhana-foxnuts',
        name: 'Makhana / Fox Nuts',
        subtitle: 'Jumbo 5–6 Suta popped lotus seeds',
        description:
          'Premium large-caliber popped fox nuts with crisp airy crunch and neutral toasted note, ready for gourmet seasoning lines or direct luxury retail snacking.',
        applications: [
          'Roasted Gourmet Snack Lines',
          'Plant-Based Savory Trail Mixes',
          'Luxury Retail Snack Pouches',
        ],
        form: 'Whole popped ivory lotus spheres',
        meshOrGrade: '5 Suta+ / 6 Suta Jumbo (18–22mm)',
        moistureMax: '≤ 4.5%',
        shelfLife: '12 Months (nitrogen-flushed)',
        retailPack: '100g Matte-Black Nitrogen Pouch',
        bulkPack: '8 kg / 10 kg Master Carton',
        moq: '500 kg (B2B) · 500 Units (Retail)',
        hsCode: '2008.19.21',
        originRegion: 'Darbhanga & Madhubani (Mithila GI), Bihar, India',
        accentHex: '#F3EFE4',
      },
    ],
  },
  {
    id: 'ghee',
    name: 'Desi Cow Ghee',
    categoryGroup: 'traditional-foods',
    cardSubtitle: 'Traditional Purity & Richness',
    shortTagline: 'Slow-clarified golden butterfat',
    categoryDescription:
      'Rich, aromatic clarified butter prepared via cultured curd churning (Bilona method) from grass-fed indigenous Indian cattle herds.',
    originStory:
      'Crafted in small-batch copper-lined kettles across Rajasthan and Gujarat dairy cooperatives, producing characteristic granular texture and toasted nutty aroma.',
    orbitRadius: 8.8,
    orbitSpeed: 0.027,
    orbitTilt: -0.04,
    initialAngle: 1.05,
    planetScale: 1.24,
    primaryColor: '#E8A825',
    secondaryColor: '#FFD66B',
    atmosphereColor: '#F2BF49',
    image: '/assets/aistudio/Desi_Cow_Ghee_Golden_Orbit_48e90ab3.png',
    variants: [
      {
        id: 'desi-cow-ghee',
        name: 'Desi Cow Ghee',
        subtitle: 'Cultured clarified golden butterfat',
        description:
          'High smoke-point (250°C) clarified golden cow ghee with rich danedar crystal texture, packed in retail faceted glass jars or nitrogen-blanketed export drums.',
        applications: [
          'Fine Dining & High-Heat Culinary',
          'Artisanal Confectionery & Mithai',
          'Luxury Glass Jar Retail',
        ],
        form: 'Granular golden clarified butterfat',
        meshOrGrade: 'Milk Fat ≥ 99.6% · Moisture ≤ 0.3%',
        moistureMax: '≤ 0.3%',
        shelfLife: '12 Months (ambient cool storage)',
        retailPack: '500ml Faceted Glass Jar w/ Gold Lid',
        bulkPack: '15 kg Tin / 190 kg Lacquered Drum',
        moq: '1 Metric Ton (B2B) · 300 Jars (Retail)',
        hsCode: '0405.90.20',
        originRegion: 'Bikaner & Anand Belt, India',
        accentHex: '#F4BE46',
      },
    ],
  },
];

export interface BusinessExperienceContent {
  id: ExperienceSectionId;
  title: string;
  kicker: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlights: { label: string; detail: string }[];
  metrics: { value: string; label: string }[];
  ctaLabel: string;
}

export const BUSINESS_EXPERIENCES: Record<
  ExperienceSectionId,
  BusinessExperienceContent
> = {
  'global-export': {
    id: 'global-export',
    title: 'Global Export',
    kicker: 'International Trade & Logistics',
    headline: 'Engineered for Seamless Cross-Border Supply',
    summary:
      'ORBIT Natural Foods partners with importers, specialty distributors, and retail chains across North America, Europe, the Middle East, and Asia-Pacific with export-ready documentation and reliable port dispatch.',
    image: '/src/assets/images/global_export_logistics_1796249333504.jpg',
    imageAlt: 'International maritime container port at twilight',
    highlights: [
      {
        label: 'Multi-Port Dispatch',
        detail:
          'Consolidated FCL and LCL shipments dispatched from Mundra, Nhava Sheva (JNPT), and Chennai ports with full phytosanitary clearance.',
      },
      {
        label: 'Export Compliance Pack',
        detail:
          'Every shipment includes Certificate of Origin, Batch COA, Non-GMO declaration, Phytosanitary Certificate, and HS-classified commercial invoices.',
      },
      {
        label: 'Flexible Incoterms',
        detail:
          'Supported across FOB, CIF, CFR, and DDP terms tailored to your customs brokerage and bonded warehouse schedules.',
      },
    ],
    metrics: [
      { value: '28+', label: 'Destination Markets' },
      { value: '14 Days', label: 'Standard Port Dispatch' },
      { value: 'FCL / LCL', label: 'Container Flexibility' },
      { value: '100%', label: 'Lot Traceability' },
    ],
    ctaLabel: 'Request Export Quotation',
  },
  'b2b-ingredients': {
    id: 'b2b-ingredients',
    title: 'B2B Ingredients',
    kicker: 'Industrial & Wholesale Supply',
    headline: 'Consistent Specifications for Food Manufacturers',
    summary:
      'From bakery premixes and plant-based beverages to savory snack seasonings, our B2B division delivers standardized mesh sizes, calibrated moisture tolerances, and uninterrupted annual contracts.',
    image: '/src/assets/images/ingredient_jaggery_macro_1796249333244.jpg',
    imageAlt: 'Raw golden jaggery cubes and crystalline powder on dark basalt',
    highlights: [
      {
        label: 'Custom Mesh & Granulation',
        detail:
          'Dehydrated powders, native starches, and sweeteners milled to exact 30–120 mesh specifications for automated dosing lines.',
      },
      {
        label: 'Bulk Industrial Formats',
        detail:
          'Available in 20–25 kg multi-wall kraft bags, foil-lined fiber drums, 850 kg FIBC jumbo totes, and lacquered export drums.',
      },
      {
        label: 'Contract Crop Allocation',
        detail:
          'Direct seasonal agreements with regional farming clusters lock in pricing stability and consistent sensory profiles year-round.',
      },
    ],
    metrics: [
      { value: '8', label: 'Core Ingredient Lines' },
      { value: '15', label: 'Standardized Variants' },
      { value: '500 kg', label: 'Sample & Trial MOQ' },
      { value: '24 Mo', label: 'Max Barrier Shelf Life' },
    ],
    ctaLabel: 'Request B2B Spec Sheet & Quote',
  },
  'retail-products': {
    id: 'retail-products',
    title: 'Retail Products',
    kicker: 'Consumer Packaging & Private Label',
    headline: 'Matte Black & Champagne Gold Shelf Presence',
    summary:
      'Designed for specialty grocers, gourmet department stores, and premium e-commerce channels. Each consumer SKU pairs UV-protective matte-black packaging and faceted glass jars with refined gold typography.',
    image: '/src/assets/images/retail_packaging_showcase_1796249332320.jpg',
    imageAlt: 'ORBIT matte black pouches and tinted glass retail packaging',
    highlights: [
      {
        label: 'High-Barrier Matte Pouches',
        detail:
          'Nitrogen-flushed resealable stand-up pouches with matte soft-touch laminate and gold foil accents protect aroma and crispness.',
      },
      {
        label: 'Faceted Glass Jar Collection',
        detail:
          'Recyclable flint and amber glass vessels with brushed gold closures crafted for Desi Cow Ghee, Jaggery Cubes, and culinary spices.',
      },
      {
        label: 'Turnkey Private Label (OEM)',
        detail:
          'Localized multilingual back-panel nutrition formatting (FDA, EU 1169/2011, GCC GSO) ready for distributor house brands.',
      },
    ],
    metrics: [
      { value: '100g–500g', label: 'Retail Pack Sizes' },
      { value: 'OEM / ODM', label: 'Private Label Ready' },
      { value: 'UV-Lock', label: 'Barrier Protection' },
      { value: 'GS1', label: 'Retail Barcoded' },
    ],
    ctaLabel: 'Inquire for Retail Distribution',
  },
  'clean-natural': {
    id: 'clean-natural',
    title: 'Clean & Natural',
    kicker: 'Responsible Sourcing & Processing',
    headline: 'Minimal Processing, Respecting Origin Terroir',
    summary:
      'We partner directly with regional agricultural clusters across India to preserve the authentic flavor, color, and culinary character of each harvest—using mechanical cleaning, solar or controlled-air dehydration, and zero synthetic colors.',
    image: '/src/assets/images/origin_indian_farmland_1796249331676.jpg',
    imageAlt: 'Indian organic farmland fields at golden hour sunrise',
    highlights: [
      {
        label: 'Single-Origin Regional Clusters',
        detail:
          'Each ingredient originates in its traditional Indian heartland: Kolhapur for cane jaggery, Mahuva for dehydrated alliums, and Mithila wetlands for fox nuts.',
      },
      {
        label: 'Gentle Dehydration & Milling',
        detail:
          'Low-temperature shade drying for moringa and multi-stage warm air kilns for onion and garlic preserve natural botanical aroma without harsh solvents.',
      },
      {
        label: 'Transparent Ingredient Declarations',
        detail:
          'Every product carries a single-ingredient or clearly itemized specification sheet with documented harvest lot origin.',
      },
    ],
    metrics: [
      { value: '6 States', label: 'Indian Sourcing Belts' },
      { value: '100%', label: 'Batch Origin Logged' },
      { value: '0', label: 'Synthetic Dyes Added' },
      { value: 'Direct', label: 'Cluster Partnerships' },
    ],
    ctaLabel: 'Explore Origin Specifications',
  },
  'quality-assurance': {
    id: 'quality-assurance',
    title: 'Quality Assurance',
    kicker: 'Verified Standards & Analytical Testing',
    headline: 'Laboratory-Verified Compliance on Every Lot',
    summary:
      'International buyers rely on verifiable data. Every ORBIT production batch undergoes third-party NABL/ISO-17025 accredited analytical screening prior to export clearance.',
    image: '/src/assets/images/quality_assurance_lab_1796249332924.jpg',
    imageAlt: 'Food quality control and analytical testing laboratory',
    highlights: [
      {
        label: 'Mandatory Indian Export Baseline',
        detail:
          'Every shipment aligns with DGFT Importer-Exporter Code (IEC), FSSAI Central Export Licensing, APEDA RCMC (grains, jaggery, makhana, dairy & veg), and Spices Board RCMC where spice grades apply.',
      },
      {
        label: 'Phytosanitary, Origin & NABL Lab COA',
        detail:
          'Provided per buyer destination: PQMS Plant Quarantine Phytosanitary Certificate, DGFT e-Certificate of Origin (FTA/CEPA tariff access), plus NABL/ISO-17025 microbiological, heavy metal, aflatoxin & moisture COA.',
      },
      {
        label: 'Global Destination Standards (US FDA / EU / GCC)',
        detail:
          'Supports US FDA Prior Notice & FSMA documentation, EU (EC) 396/2005 pesticide MRL and Ethylene Oxide (ETO)-free verification, ISO 22000/HACCP food safety protocols, and Halal/Kosher compliance as required.',
      },
    ],
    metrics: [
      { value: 'IEC + FSSAI', label: 'Indian Export Baseline' },
      { value: 'APEDA / Spices', label: 'Board Compliance' },
      { value: 'US FDA / EU', label: 'ETO & MRL Ready' },
      { value: 'ISO / HACCP', label: 'FSMS Aligned' },
    ],
    ctaLabel: 'Request Sample & Compliance Pack',
  },
  'our-products': {
    id: 'our-products',
    title: 'Our Products',
    kicker: 'Complete Eight-Planet Portfolio',
    headline: 'Eight Ingredient Categories, Fifteen Export Variants',
    summary:
      'Browse the complete ORBIT Natural Foods portfolio or select any category to fly directly to its interactive 3D planet in the universe.',
    image: '/src/assets/images/retail_packaging_showcase_1796249332320.jpg',
    imageAlt: 'ORBIT Natural Foods product portfolio',
    highlights: [],
    metrics: [],
    ctaLabel: 'Request Full Catalogue Quote',
  },
  'our-story': {
    id: 'our-story',
    title: 'Our Story',
    kicker: 'From Indian Farms to Global Markets',
    headline: 'Bridging Heritage Indian Agriculture with Global Standards',
    summary:
      'ORBIT Natural Foods was founded to elevate Indian agricultural staples into world-class, traceable ingredients. By pairing village-level harvest partnerships with precision milling, optical sorting, and luxury presentation, we serve both discerning consumers and global food manufacturers.',
    image: '/src/assets/images/origin_indian_farmland_1796249331676.jpg',
    imageAlt: 'Indian agricultural landscape at sunrise',
    highlights: [
      {
        label: 'Farm-Gate Traceability',
        detail:
          'We work closely with grower cooperatives across Maharashtra, Gujarat, Tamil Nadu, Bihar, Madhya Pradesh, and Rajasthan.',
      },
      {
        label: 'Dual-Channel Excellence',
        detail:
          'Whether supplying container loads of 100-mesh garlic powder to European condiment makers or faceted ghee jars to specialty grocers, quality remains identical.',
      },
      {
        label: 'Modern Export Infrastructure',
        detail:
          'Climate-monitored warehousing, metal detection, x-ray inspection, and nitrogen-flushed packing preserve freshness across ocean transit.',
      },
    ],
    metrics: [
      { value: '8', label: 'Signature Categories' },
      { value: '28+', label: 'Export Destinations' },
      { value: 'ISO 22000', label: 'Quality Standard' },
      { value: 'B2B + Retail', label: 'Dual Channel Supply' },
    ],
    ctaLabel: 'Connect With Our Team',
  },
  contact: {
    id: 'contact',
    title: 'Contact',
    kicker: 'Global Trade Desk & Headquarters',
    headline: 'Connect With ORBIT Natural Foods',
    summary:
      'Reach our international export desk, wholesale ingredient specialists, or retail distribution team for samples, technical specifications, and container pricing.',
    image: '/src/assets/images/global_export_logistics_1796249333504.jpg',
    imageAlt: 'Global export trade hub',
    highlights: [
      {
        label: 'Ballia Office · Jira Basti, Uttar Pradesh',
        detail:
          'ARTO Office, Jira Basti, Ballia, Uttar Pradesh 277001, India · View on Google Maps (maps.app.goo.gl/ryxFqtfTJVzRX9MP8)',
      },
      {
        label: 'Direct Messaging · WhatsApp & Telegram',
        detail:
          '+91 87951 85507 · Instant sample requests, HS-code confirmation & container quotes',
      },
      {
        label: 'Export Trade Desk & Port Coordination',
        detail:
          'exports@orbitnaturalfoods.com · Dispatch via JNPT (Mumbai), Mundra (Gujarat), and Chennai ports',
      },
    ],
    metrics: [
      { value: '< 24 hrs', label: 'Trade Desk Response' },
      { value: 'UP 277001', label: 'Ballia Head Office' },
      { value: '+91 87951 85507', label: 'WhatsApp & Telegram' },
      { value: 'FOB / CIF', label: 'Global Port Terms' },
    ],
    ctaLabel: 'Open Quotation Form',
  },
};
