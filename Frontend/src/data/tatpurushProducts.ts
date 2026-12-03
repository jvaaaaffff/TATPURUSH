export type ProductFormat = 'Tablets' | 'Capsules' | 'Herbal Tea';

export type WellnessGoal =
  | 'Immunity & Respiratory'
  | 'Liver & Detox'
  | 'Brain & Stress'
  | 'Joint & Bone'
  | 'Skin, Hair & Beauty'
  | 'Heart & Metabolism'
  | 'Daily Nutrition & Eye'
  | "Women's Wellness";

export interface ProductIngredient {
  name: string;
  latinOrSpec: string;
  role: string;
}

export interface TatpurushProduct {
  id: string;
  sku: string;
  name: string;
  shortName: string;
  cartName: string;
  tagline: string;
  format: ProductFormat;
  labelType: 'Nutraceutical' | 'Health Supplements' | 'Herbal Tea';
  wellnessGoal: WellnessGoal;
  packSize: string;
  packVariantLabel: string;
  alternatePackId?: string;
  imageUrl: string;
  imageAlt: string;
  moq: string;
  hsCode: string;
  shelfLife: string;
  botanicalName: string;
  standardization: string;
  packaging: string;
  certifications: string[];
  featured?: boolean;
  overview: string;
  keyBenefits: string[];
  ingredients: ProductIngredient[];
  howItIsMade: string[];
  whoCanTake: string[];
  dosageGuide: string;
  whoShouldAvoid: string[];
  pros: string[];
  cons: string[];
  exportSpecs: {
    leadTimeStock: string;
    leadTimeOem: string;
    paymentTerms: string;
    incoterms: string;
    privateLabelReady: boolean;
  };
}

const STANDARD_EXPORT_SPECS = {
  leadTimeStock: '12–15 Business Days',
  leadTimeOem: '21–28 Business Days',
  paymentTerms: 'Irrevocable L/C at Sight · Bank T/T (30% / 70%)',
  incoterms: 'FOB Nhava Sheva / Mundra · CIF · EXW',
  privateLabelReady: true,
};

export const TATPURUSH_WELLNESS_PRODUCTS: TatpurushProduct[] = [
  // =========================================================================
  // TABLETS (12 Official SKUs — 60N Bottles & 3x10 Retail Blister Cartons)
  // =========================================================================
  {
    id: 'tp-meshashrungi-tablets',
    sku: 'TP-TAB-001',
    name: 'TATPURUSH Meshashrungi Tablets (60N)',
    shortName: 'Meshashrungi Tablets',
    cartName: 'TATPURUSH Meshashrungi Tablets (60N)',
    tagline: 'Standardized Gymnema sylvestre extract for healthy blood glucose & sugar craving control',
    format: 'Tablets',
    labelType: 'Nutraceutical',
    wellnessGoal: 'Heart & Metabolism',
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/TATPURUSH_MESHASHRUNGI_TABLETS_1e793d90.webp',
    imageAlt: 'TATPURUSH Meshashrungi Tablets 60N Nutraceutical Bottle',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    shelfLife: '36 Months',
    botanicalName: 'Gymnema sylvestre (Gurmar Leaf Extract)',
    standardization: 'Gymnemic Acids ≥ 25% (Gravimetric / HPLC)',
    packaging: '60N Compressed Tablets · Tamper-Evident HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'AYUSH', 'NABL COA'],
    featured: true,
    overview:
      'Known classically in Ayurveda as Gudmar ("sugar destroyer"), TATPURUSH Meshashrungi Tablets deliver standardized Gymnema sylvestre leaf extract rich in gymnemic acids. Designed to support balanced post-meal blood glucose metabolism, pancreatic beta-cell wellness, and reduced sweet cravings as part of a balanced lifestyle.',
    keyBenefits: [
      'Supports healthy fasting and post-prandial glucose metabolism',
      'Helps curb sugar cravings and sweet-taste receptor response',
      'Assists balanced lipid profile and healthy weight management',
      'Standardized 25% gymnemic acids for reliable batch potency',
    ],
    ingredients: [
      {
        name: 'Meshashrungi (Gymnema) Leaf Extract',
        latinOrSpec: 'Gymnema sylvestre · 25% Gymnemic Acids',
        role: 'Primary metabolic botanical supporting glucose uptake and craving balance',
      },
      {
        name: 'Whole Meshashrungi Leaf Powder',
        latinOrSpec: 'Gymnema sylvestre · Shade-dried fine mesh',
        role: 'Provides full-spectrum synergistic triterpene saponins',
      },
      {
        name: 'Plant-Based Pharmaceutical Excipients',
        latinOrSpec: 'Microcrystalline Cellulose & Acacia Gum',
        role: 'Clean tablet binding and smooth disintegration without artificial dyes',
      },
    ],
    howItIsMade: [
      'Wildcrafted Gymnema sylvestre leaves are botanically authenticated via HPTLC and screened for heavy metals and pesticides.',
      'Leaves undergo hydro-alcoholic extraction at controlled temperatures to concentrate active gymnemic acids to ≥ 25%.',
      'Standardized dry extract is blended in a WHO-GMP cleanroom, compressed into uniform 500mg tablets, and QC-verified for hardness and dissolution.',
      'Tablets are packed in induction-sealed 60N food-grade HDPE bottles with moisture desiccant and batch COA.',
    ],
    whoCanTake: [
      'Adults seeking daily metabolic and healthy blood sugar wellness support',
      'Individuals looking to reduce frequent sugar cravings alongside a balanced diet',
      'Weight-conscious adults managing carbohydrate-heavy routines',
    ],
    dosageGuide:
      'Take 1 tablet twice daily 15–20 minutes before meals with lukewarm water, or as advised by a healthcare professional.',
    whoShouldAvoid: [
      'Pregnant or nursing women and children under 18 years',
      'Individuals on prescription insulin or oral hypoglycemic drugs without doctor monitoring (to prevent low blood sugar)',
      'Patients scheduled for surgery within 2 weeks',
    ],
    pros: [
      'Standardized ≥ 25% gymnemic acid potency across every export batch',
      'Easy-to-swallow tablet format avoids the intense bitterness of raw Gurmar powder',
      '100% plant-derived, non-GMO, and free from synthetic preservatives',
    ],
    cons: [
      'Requires consistent intake alongside dietary discipline for optimal results',
      'Must be monitored closely if combined with conventional blood-sugar medications',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-milk-thistle-dandelion-tablets',
    sku: 'TP-TAB-002',
    name: 'TATPURUSH Milk Thistle with Dandelion Tablets (60N)',
    shortName: 'Milk Thistle & Dandelion',
    cartName: 'TATPURUSH Milk Thistle with Dandelion Tablets (60N)',
    tagline: 'Dual hepatic detox formula pairing Silymarin 80% with Dandelion root for liver & bile vitality',
    format: 'Tablets',
    labelType: 'Nutraceutical',
    wellnessGoal: 'Liver & Detox',
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/TATPURUSH_MILK_THISTLE_WITH_DANDELION_TABLETS_064805ed.webp',
    imageAlt: 'TATPURUSH Milk Thistle with Dandelion Tablets 60N Nutraceutical Bottle',
    moq: '500 Bottles',
    hsCode: '2106.9099',
    shelfLife: '36 Months',
    botanicalName: 'Silybum marianum & Taraxacum officinale',
    standardization: 'Silymarin ≥ 80% UV · Dandelion Root 10:1 Extract',
    packaging: '60N Film-Coated Tablets · Induction-Sealed HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'FSSAI', 'NABL COA'],
    featured: true,
    overview:
      'TATPURUSH Milk Thistle with Dandelion Tablets unite high-potency Silybum marianum seed extract (standardized to 80% silymarin) with cleansing Taraxacum officinale (Dandelion) root extract. Formulated to protect liver cells against oxidative stress, stimulate gentle bile flow, and assist everyday metabolic detoxification.',
    keyBenefits: [
      'Protects hepatocytes with 80% standardized silymarin flavonolignans',
      'Dandelion root supports healthy bile secretion and lipid digestion',
      'Promotes glutathione replenishment and cellular liver regeneration',
      'Clean dual-action nutraceutical suited for modern urban diets',
    ],
    ingredients: [
      {
        name: 'Milk Thistle Seed Extract',
        latinOrSpec: 'Silybum marianum · Standardized to 80% Silymarin',
        role: 'Primary hepatoprotective antioxidant shielding liver membranes',
      },
      {
        name: 'Dandelion Root Extract',
        latinOrSpec: 'Taraxacum officinale · 10:1 Concentrated Extract',
        role: 'Natural choleretic herb supporting gentle bile clearance and digestion',
      },
      {
        name: 'Botanical Tablet Matrix',
        latinOrSpec: 'Food-grade plant cellulose & protective aqueous coat',
        role: 'Maintains stability and neutral taste without synthetic colors',
      },
    ],
    howItIsMade: [
      'Milk thistle seeds and dandelion roots are identity-tested via HPTLC and screened for aflatoxins and heavy metals.',
      'Cold-controlled solvent extraction concentrates silymarin to 80% while preserving heat-sensitive bioflavonoids.',
      'Extracts are uniformly granulated in a WHO-GMP fluid-bed unit and compressed into protective coated tablets.',
      'Every lot undergoes microbial, disintegration, and silymarin assay verification before sealing in 60N bottles.',
    ],
    whoCanTake: [
      'Adults seeking daily liver detox and antioxidant protection',
      'Individuals exposed to rich diets, pollution, or occasional social indulgence',
      'Wellness consumers looking for gentle digestive and bile-flow support',
    ],
    dosageGuide:
      'Take 1 tablet once or twice daily after meals with a glass of water, or as directed by your healthcare advisor.',
    whoShouldAvoid: [
      'People allergic to the Asteraceae/ragweed plant family (daisies, marigolds, chrysanthemums)',
      'Individuals with bile duct obstruction or acute gallstones without physician guidance',
      'Pregnant or lactating women unless cleared by a doctor',
    ],
    pros: [
      'Synergistic two-botanical blend outperforms single-herb liver supplements',
      'High 80% silymarin standardization ensures consistent therapeutic quality',
      'Gentle on the stomach with smooth film-coated swallowability',
    ],
    cons: [
      'Dandelion has mild natural diuretic activity, so adequate hydration is advised',
      'Benefits for sluggish liver metabolism typically appear over 4–8 weeks',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-neem-tablets',
    sku: 'TP-TAB-003',
    name: 'TATPURUSH Neem Tablets (60N)',
    shortName: 'Neem Tablets',
    cartName: 'TATPURUSH Neem Tablets (60N)',
    tagline: 'Pure Azadirachta indica leaf extract for clear skin, blood purification & immune defense',
    format: 'Tablets',
    labelType: 'Nutraceutical',
    wellnessGoal: 'Skin, Hair & Beauty',
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/TATPURUSH_NEEM_TABLETES_66128e32.webp',
    imageAlt: 'TATPURUSH Neem Tablets 60N Nutraceutical Bottle',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    shelfLife: '36 Months',
    botanicalName: 'Azadirachta indica (Neem Leaf)',
    standardization: 'Total Bitters ≥ 4% (Gravimetric)',
    packaging: '60N Compressed Tablets · Tamper-Evident HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'AYUSH', 'NABL COA'],
    overview:
      'Revered in Ayurveda as Sarva Roga Nivarini, TATPURUSH Neem Tablets concentrate the cleansing power of shade-dried Azadirachta indica leaves into a convenient, taste-masked tablet. Ideal for supporting clear blemish-free skin, internal blood purification, oral hygiene balance, and seasonal immune readiness.',
    keyBenefits: [
      'Promotes clear, radiant skin by supporting natural blood detoxification',
      'Rich in antioxidant nimbidin and quercetin polyphenols',
      'Supports healthy gut microbial balance and natural immunity',
      'Eliminates the sharp bitterness of raw neem leaf powder or juice',
    ],
    ingredients: [
      {
        name: 'Standardized Neem Leaf Extract',
        latinOrSpec: 'Azadirachta indica · ≥ 4% Total Bitters',
        role: 'Delivers concentrated skin-clearing and antimicrobial phytochemicals',
      },
      {
        name: 'Organic Neem Leaf Powder',
        latinOrSpec: 'Azadirachta indica · Shade-Dried Fine Mesh',
        role: 'Retains natural chlorophyll and whole-leaf cofactor synergy',
      },
    ],
    howItIsMade: [
      'Fresh Indian neem leaves are harvested from pesticide-free groves, triple-washed, and shade-dried to preserve chlorophyll.',
      'Aqueous extraction concentrates bitter limonoids without harsh chemical residues.',
      'Granulated blend is compressed into dense 500mg tablets inside a humidity-controlled WHO-GMP suite.',
      'Finished 60N bottles are induction-sealed and verified against USP/IP microbial limits.',
    ],
    whoCanTake: [
      'Teens (18+) and adults managing oily, blemish-prone, or dull skin',
      'Individuals seeking gentle internal seasonal detoxification',
      'Health-conscious consumers wanting plant-based immune and blood-cleansing support',
    ],
    dosageGuide:
      'Take 1 tablet twice daily after meals with lukewarm water for 6–8 weeks, or as recommended by an Ayurvedic practitioner.',
    whoShouldAvoid: [
      'Pregnant women, nursing mothers, and couples actively trying to conceive',
      'Children under 12 years and individuals with known autoimmune disorders without medical guidance',
      'People with low blood sugar unless monitored',
    ],
    pros: [
      'Zero bitter aftertaste compared to neem churna or fresh leaf decoctions',
      'Clean single-herb Ayurvedic purity suitable for vegan consumers',
      'Dual benefit for both clearer skin complexion and gut-immune defense',
    ],
    cons: [
      'Cooling bitter nature may feel drying if taken long-term without breaks (cycle 8 weeks on, 2 weeks off)',
      'Not intended for pregnancy or fertility-planning periods',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-tulsi-tablets',
    sku: 'TP-TAB-004',
    name: 'TATPURUSH Tulsi Tablets (60N)',
    shortName: 'Tulsi Tablets',
    cartName: 'TATPURUSH Tulsi Tablets (60N)',
    tagline: 'Holy Basil extract standardized for ursolic acid to fortify respiratory health & daily immunity',
    format: 'Tablets',
    labelType: 'Nutraceutical',
    wellnessGoal: 'Immunity & Respiratory',
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/TATPURUSH_TULSI_TABLETS_9654f23b.webp',
    imageAlt: 'TATPURUSH Tulsi Tablets 60N Nutraceutical Bottle',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    shelfLife: '36 Months',
    botanicalName: 'Ocimum tenuiflorum (Rama & Krishna Tulsi)',
    standardization: 'Ursolic Acid ≥ 2.5% · Tannins ≥ 10%',
    packaging: '60N Tablets · Moisture-Locked HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'AYUSH', 'NABL COA'],
    overview:
      'TATPURUSH Tulsi Tablets harness standardized Rama and Krishna Holy Basil (Ocimum tenuiflorum) leaves rich in ursolic acid and eugenol. Engineered as a daily respiratory shield and gentle adaptogen that supports clear airways, robust seasonal immunity, and calm emotional resilience.',
    keyBenefits: [
      'Supports clear upper respiratory pathways and seasonal weather defense',
      'Adaptogenic botanical helping buffer everyday environmental and mental stress',
      'Rich in natural eugenol, rosmarinic acid, and ursolic acid antioxidants',
      'Gentle year-round immune tonic for busy urban lifestyles',
    ],
    ingredients: [
      {
        name: 'Standardized Tulsi Leaf Extract',
        latinOrSpec: 'Ocimum tenuiflorum · ≥ 2.5% Ursolic Acid',
        role: 'Primary respiratory-clearing and immunomodulating phytocomplex',
      },
      {
        name: 'Whole Tulsi Leaf Powder',
        latinOrSpec: 'Ocimum sanctum · Aromatic dried leaf',
        role: 'Preserves natural essential oils for broad adaptogenic support',
      },
    ],
    howItIsMade: [
      'Aromatic Rama and Krishna Tulsi leaves are harvested at peak essential-oil bloom and gently low-heat dried.',
      'Controlled hydro-aqueous extraction preserves ursolic acid and volatile polyphenols.',
      'Tablets are compressed under WHO-GMP norms without artificial colors or preservatives.',
      'Packed in 60N induction-sealed bottles with complete heavy-metal and microbial COA.',
    ],
    whoCanTake: [
      'Adults exposed to urban air pollution, seasonal shifts, or frequent travel',
      'Individuals seeking gentle non-drowsy respiratory and throat comfort',
      'Working professionals wanting daily stress-adaptive immune nourishment',
    ],
    dosageGuide:
      'Take 1 tablet twice daily after meals with warm water, or as advised by a healthcare professional.',
    whoShouldAvoid: [
      'Individuals taking blood-thinning medications (anticoagulants) without physician approval',
      'Pregnant or breastfeeding women and patients scheduled for surgery within 2 weeks',
    ],
    pros: [
      'Safe, mild adaptogenic herb suitable for everyday preventive wellness',
      'Standardized ursolic acid content guarantees consistent batch strength',
      'Non-sedating respiratory support ideal for daytime office or travel use',
    ],
    cons: [
      'Subtle preventive action — not an instant substitute for acute medical treatment',
      'May mildly lower blood sugar or thin blood when combined with prescription drugs',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-shatavari-tablets',
    sku: 'TP-TAB-005',
    name: 'TATPURUSH Shatavari Tablets (60N)',
    shortName: 'Shatavari Tablets',
    cartName: 'TATPURUSH Shatavari Tablets (60N)',
    tagline: 'Classical women’s Rasayana root extract supporting hormonal harmony, vitality & lactation wellness',
    format: 'Tablets',
    labelType: 'Nutraceutical',
    wellnessGoal: "Women's Wellness",
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/TATPURUSH_SHATAVARI_TABLETS_8d372a58.webp',
    imageAlt: 'TATPURUSH Shatavari Tablets 60N Nutraceutical Bottle',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    shelfLife: '36 Months',
    botanicalName: 'Asparagus racemosus (Shatavari Tuberous Root)',
    standardization: 'Saponins (Shatavarins) ≥ 20% (Gravimetric)',
    packaging: '60N Tablets · Tamper-Evident HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'AYUSH', 'NABL COA'],
    overview:
      'Honored across centuries of Ayurveda as the premier female rejuvenative ("Queen of Herbs"), TATPURUSH Shatavari Tablets deliver standardized Asparagus racemosus root extract rich in steroidal saponins (shatavarins). Formulated to nourish women’s hormonal equilibrium across every life stage, soothe digestive heat, and restore calm vitality.',
    keyBenefits: [
      'Supports natural female hormonal balance and monthly cycle comfort',
      'Traditionally valued for postpartum replenishment and healthy lactation wellness',
      'Cooling demulcent root soothes occasional gastric acidity and promotes immunity',
      'Standardized ≥ 20% saponins for dependable clinical consistency',
    ],
    ingredients: [
      {
        name: 'Standardized Shatavari Root Extract',
        latinOrSpec: 'Asparagus racemosus · ≥ 20% Saponins',
        role: 'Bioactive phyto-saponin complex nourishing endocrine and reproductive vitality',
      },
      {
        name: 'Pure Shatavari Root Powder',
        latinOrSpec: 'Asparagus racemosus · Peeled dried root',
        role: 'Provides soothing mucilage and whole-root nutritional synergy',
      },
    ],
    howItIsMade: [
      'Mature tuberous Asparagus racemosus roots are peeled, washed, sun-cured, and authenticated by pharmacognosy lab tests.',
      'Gentle aqueous extraction isolates steroidal saponins without harsh solvents.',
      'Spray-dried extract is blended, compressed into 500mg tablets in WHO-GMP suites, and tested for moisture and purity.',
      'Sealed in 60N export HDPE bottles with batch-traceable COA.',
    ],
    whoCanTake: [
      'Adult women seeking gentle monthly hormonal balance and mood steadiness',
      'Women navigating perimenopause or menopause looking for cooling plant-based support',
      'Postpartum mothers seeking traditional Ayurvedic vitality (with doctor guidance)',
    ],
    dosageGuide:
      'Take 1 tablet twice daily after meals with lukewarm milk or warm water, or as directed by your healthcare practitioner.',
    whoShouldAvoid: [
      'Individuals with known asparagus allergies',
      'People with estrogen-sensitive medical conditions unless specifically approved by an oncologist/physician',
      'Individuals taking diuretic medications or lithium without medical review',
    ],
    pros: [
      'Nourishing, non-hormonal botanical Rasayana trusted for generations',
      'Dual benefits for women’s vitality and gentle cooling digestive comfort',
      'Vegan, gluten-free, and standardized to 20% saponins',
    ],
    cons: [
      'Gentle nourishing herb that builds steady benefits over 4–6 weeks',
      'Those with hormone-sensitive conditions should consult a physician first',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-haritaki-tablets',
    sku: 'TP-TAB-006',
    name: 'TATPURUSH Haritaki Tablets (60N)',
    shortName: 'Haritaki Tablets',
    cartName: 'TATPURUSH Haritaki Tablets (60N)',
    tagline: 'King of Ayurvedic Herbs (Terminalia chebula) for smooth digestive motility & gentle daily cleanse',
    format: 'Tablets',
    labelType: 'Nutraceutical',
    wellnessGoal: 'Liver & Detox',
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/TATPURUSH_HARITAKI_TABLETS_ef52b1ff.webp',
    imageAlt: 'TATPURUSH Haritaki Tablets 60N Nutraceutical Bottle',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    shelfLife: '36 Months',
    botanicalName: 'Terminalia chebula (Harad Fruit Pericarp)',
    standardization: 'Tannins ≥ 40% (Chebulinic & Chebulagic Acids)',
    packaging: '60N Compressed Tablets · Tamper-Evident HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'AYUSH', 'NABL COA'],
    overview:
      'Celebrated in Charaka Samhita as a premier Rasayana, TATPURUSH Haritaki Tablets utilize seedless Terminalia chebula fruit pericarp standardized to ≥ 40% natural tannins. Gently promotes regular morning bowel clearance, reduces post-meal bloating, and supports healthy nutrient assimilation without harsh stimulant laxatives.',
    keyBenefits: [
      'Encourages smooth, non-habit-forming digestive motility and regularity',
      'Helps relieve occasional gas, sluggishness, and post-meal heaviness',
      'Rich in chebulinic acid and polyphenol antioxidants for gut lining health',
      'Convenient tablet form bypasses Haritaki’s naturally astringent taste',
    ],
    ingredients: [
      {
        name: 'Standardized Haritaki Fruit Extract',
        latinOrSpec: 'Terminalia chebula · ≥ 40% Tannins',
        role: 'Primary digestive-toning and antioxidant polyphenol concentrate',
      },
      {
        name: 'Whole Haritaki Pericarp Powder',
        latinOrSpec: 'Terminalia chebula · Seed-free fine mesh',
        role: 'Adds natural prebiotic dietary fiber to support gut flora',
      },
    ],
    howItIsMade: [
      'Mature sun-ripened Haritaki fruits are deseeded, inspected, and tested for tannin potency and purity.',
      'Aqueous extraction concentrates chebulinic and ellagic tannins under hygienic WHO-GMP conditions.',
      'Blended with micro-pulverized pericarp and compressed into easy-to-swallow tablets.',
      'Batch-tested for disintegration, moisture, and heavy metals before packing into 60N HDPE bottles.',
    ],
    whoCanTake: [
      'Adults experiencing occasional sluggish digestion, irregular motility, or bloating',
      'Frequent travelers seeking a gentle non-cramping bowel regularity aid',
      'Wellness seekers incorporating classic Ayurvedic gut-cleansing Rasayana',
    ],
    dosageGuide:
      'Take 1–2 tablets at bedtime with warm water, or 1 tablet after dinner as advised by a practitioner.',
    whoShouldAvoid: [
      'Pregnant women and individuals experiencing acute diarrhea or severe dehydration',
      'Very underweight or severely fatigued individuals (traditionally advised caution in Ayurveda)',
      'People on blood-sugar lowering drugs without doctor consultation',
    ],
    pros: [
      'Non-habit-forming natural gut toner without synthetic stimulant laxatives',
      'Astringent taste completely masked in smooth tablet form',
      'High 40% tannin standardization with full antioxidant benefits',
    ],
    cons: [
      'Taking more than the suggested dose may cause overly loose stools',
      'Best paired with adequate daily water intake for comfortable action',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-biotin-amino-acids-60n',
    sku: 'TP-TAB-007',
    name: 'TATPURUSH Biotin with Amino Acids Tablets (60N)',
    shortName: 'Biotin + Amino Acids (60N)',
    cartName: 'TATPURUSH Biotin with Amino Acids Tablets (60N Bottle)',
    tagline: 'High-strength Biotin paired with keratin-building Amino Acids for thicker hair, glowing skin & strong nails',
    format: 'Tablets',
    labelType: 'Nutraceutical',
    wellnessGoal: 'Skin, Hair & Beauty',
    packSize: '60N Bottle',
    packVariantLabel: '60N Value Bottle',
    alternatePackId: 'tp-biotin-amino-acids-30n',
    imageUrl: '/assets/products/TATPURUSH_BIOTIN_WITH_AMINO_ACIDS_TABLETS_8fe684f7.webp',
    imageAlt: 'TATPURUSH Biotin with Amino Acids Tablets 60N Nutraceutical Bottle',
    moq: '500 Bottles',
    hsCode: '2106.9099',
    shelfLife: '24 Months',
    botanicalName: 'D-Biotin (Vitamin B7) + L-Cysteine, L-Methionine & Amino Complex',
    standardization: 'Biotin + Sulfur Amino Acids & Trace Hair Micronutrients',
    packaging: '60N Film-Coated Tablets · White HDPE Bottle (2-Month Supply)',
    certifications: ['WHO-GMP', 'ISO 22000', 'FSSAI', 'NABL COA'],
    featured: true,
    overview:
      'TATPURUSH Biotin with Amino Acids Tablets (60N) go beyond ordinary standalone biotin by combining Vitamin B7 with sulfur-rich keratin-building amino acids (L-Cysteine, L-Methionine, L-Lysine) and essential hair-follicle cofactors. Designed to nourish roots from within, strengthen brittle nails, and promote resilient, lustrous hair.',
    keyBenefits: [
      'Supports natural keratin protein synthesis for thicker, fuller-looking hair',
      'L-Cysteine & L-Methionine reinforce hair shaft disulfide bonds against breakage',
      'Helps strengthen peeling or brittle fingernails and supports healthy skin barrier',
      '60N bottle provides a full 60-day clinical nutrition cycle',
    ],
    ingredients: [
      {
        name: 'D-Biotin (Vitamin B7)',
        latinOrSpec: 'USP / IP Pharmaceutical Grade',
        role: 'Essential coenzyme for keratin production and cellular skin/hair renewal',
      },
      {
        name: 'L-Cysteine & L-Methionine',
        latinOrSpec: 'Free-form Sulfur Amino Acids',
        role: 'Direct structural building blocks of strong hair keratin and nail plates',
      },
      {
        name: 'L-Lysine & Hair Cofactor Blend',
        latinOrSpec: 'Amino Acid + Zinc / B-Complex Synergy',
        role: 'Supports collagen matrix, iron utilization, and healthy follicle anchoring',
      },
    ],
    howItIsMade: [
      'Pharmaceutical-grade D-Biotin and free-form amino acids are assay-verified for purity and heavy-metal safety.',
      'Precision geometric dilution blending guarantees uniform microgram biotin distribution in every single tablet.',
      'Compressed and film-coated in a climate-controlled WHO-GMP facility to mask natural sulfur amino acid odor.',
      'Induction-sealed in 60N moisture-protected HDPE bottles (also available in 3×10 retail blister cartons).',
    ],
    whoCanTake: [
      'Men and women noticing hair thinning, breakage, or dullness from stress or styling',
      'Adults with brittle, splitting nails seeking structural keratin nutrition',
      'Consumers looking for a comprehensive 2-month beauty-from-within nutraceutical',
    ],
    dosageGuide:
      'Take 1 tablet once daily after breakfast or lunch with water, or as directed by a nutritionist or dermatologist.',
    whoShouldAvoid: [
      'Inform your doctor before blood lab tests (high-dose biotin can interfere with certain thyroid or cardiac immunoassays — pause 48–72 hours prior if advised)',
      'Pregnant or lactating women and minors under 18 without physician approval',
    ],
    pros: [
      'Pairs Biotin with actual keratin amino acids rather than biotin alone',
      'Coated tablets neutralize the odor typical of sulfur amino acids',
      'Available in both 60N Value Bottle and 3×10 Blister Carton for diverse export markets',
    ],
    cons: [
      'Visible hair-growth changes follow natural follicle cycles (allow 8–12 weeks)',
      'Must be disclosed before specific clinical lab blood panels',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-biotin-amino-acids-30n',
    sku: 'TP-TAB-008',
    name: 'TATPURUSH Biotin with Amino Acids Tablets (3×10 Blister Box)',
    shortName: 'Biotin + Amino Acids (3×10)',
    cartName: 'TATPURUSH Biotin with Amino Acids Tablets (3x10 Blister Box)',
    tagline: 'Pharmacy-ready 3×10 blister pack of Biotin + Keratin Amino Acids for hair, skin & nail strength',
    format: 'Tablets',
    labelType: 'Nutraceutical',
    wellnessGoal: 'Skin, Hair & Beauty',
    packSize: '3×10 Blister Box',
    packVariantLabel: '3×10 Blister Carton (30N)',
    alternatePackId: 'tp-biotin-amino-acids-60n',
    imageUrl: '/assets/products/TATPURUSH_BIOTIN_WITH_AMINO_ACIDS_TABLETS_SMALL_17139b3c.webp',
    imageAlt: 'TATPURUSH Biotin with Amino Acids Tablets 3x10 Blister Carton Box',
    moq: '1,000 Boxes',
    hsCode: '2106.9099',
    shelfLife: '24 Months',
    botanicalName: 'D-Biotin (Vitamin B7) + L-Cysteine, L-Methionine & Amino Complex',
    standardization: 'Biotin + Essential Keratin Amino Acids · Individual Blister Sealed',
    packaging: '3 × 10 Tablets Alu-PVC Blister Strips in Printed Retail Carton',
    certifications: ['WHO-GMP', 'ISO 22000', 'FSSAI', 'NABL COA'],
    overview:
      'The travel-friendly and pharmacy-preferred 3×10 blister box edition of TATPURUSH Biotin with Amino Acids Tablets. Each tablet is individually sealed against humidity and oxidation—ideal for tropical export climates, pharmacy counters, and 30-day starter hair-and-nail wellness programs.',
    keyBenefits: [
      'Individual blister cavities shield sensitive amino acids & biotin from humidity',
      'Supports keratin structure for stronger hair roots and resilient nails',
      'High-visibility retail carton engineered for pharmacy & OTC shelf impact',
      'Convenient 30-day supply ideal for first-time buyers and travelers',
    ],
    ingredients: [
      {
        name: 'D-Biotin (Vitamin B7)',
        latinOrSpec: 'USP / IP Pharmaceutical Grade',
        role: 'Supports keratin biosynthesis and scalp vitality',
      },
      {
        name: 'L-Cysteine & L-Methionine',
        latinOrSpec: 'Keratin-Building Sulfur Amino Acids',
        role: 'Strengthens hair shaft tensile elasticity and nail hardness',
      },
      {
        name: 'Essential Amino Acid Cofactors',
        latinOrSpec: 'Balanced Hair & Skin Micronutrients',
        role: 'Nourishes dermal collagen and follicular energy metabolism',
      },
    ],
    howItIsMade: [
      'Formulated using the identical WHO-GMP verified Biotin + Amino Acid blend as our 60N bottle.',
      'Film-coated tablets undergo strict friability, uniformity, and dissolution QA checks.',
      'Individually sealed into 3 strips of 10 tablets using high-barrier pharmaceutical blister lines.',
      'Packed in tamper-evident outer retail cartons with lot number, MFG/EXP dates, and export barcode readiness.',
    ],
    whoCanTake: [
      'Pharmacy & OTC shoppers starting a 30-day hair and nail strengthening regimen',
      'Frequent travelers who prefer lightweight tear-off blister strips',
      'Export distributors serving humid/tropical markets needing blister moisture protection',
    ],
    dosageGuide:
      'Take 1 tablet daily after a main meal with water, or as advised by a healthcare professional.',
    whoShouldAvoid: [
      'Disclose biotin supplementation before diagnostic lab blood work',
      'Pregnant or nursing women and children under 18 without doctor guidance',
    ],
    pros: [
      'Superior tropical humidity protection via individually sealed blister cavities',
      'Easy daily dose tracking — never forget whether you took today’s tablet',
      'Also offered in a 60N value bottle for 2-month refills',
    ],
    cons: [
      '30-day starter box requires reorder after one month for full 90-day hair cycles',
      'Higher per-tablet packaging cost compared to the 60N HDPE bottle',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-calcium-vitd-60n',
    sku: 'TP-TAB-009',
    name: 'TATPURUSH Calcium with Vitamin D and Mineral Tablets (60N)',
    shortName: 'Calcium + Vit D & Minerals (60N)',
    cartName: 'TATPURUSH Calcium with Vitamin D and Mineral Tablets (60N Bottle)',
    tagline: 'Bioavailable Calcium fortified with Vitamin D3, Magnesium & Zinc for dense bones and strong joints',
    format: 'Tablets',
    labelType: 'Health Supplements',
    wellnessGoal: 'Joint & Bone',
    packSize: '60N Bottle',
    packVariantLabel: '60N Value Bottle',
    alternatePackId: 'tp-calcium-vitd-30n',
    imageUrl: '/assets/products/TATPURUSH_CALCIUM_BIG__1f2f93f2.webp',
    imageAlt: 'TATPURUSH Calcium with Vitamin D and Mineral Tablets 60N Bottle',
    moq: '500 Bottles',
    hsCode: '2106.9099',
    shelfLife: '24 Months',
    botanicalName: 'Elemental Calcium + Vitamin D3 (Cholecalciferol) + Magnesium & Zinc',
    standardization: 'Synergistic Bone-Mineral Absorption Matrix',
    packaging: '60N Film-Coated Tablets · White HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'FSSAI', 'NABL COA'],
    overview:
      'TATPURUSH Calcium with Vitamin D and Mineral Tablets (60N) provide complete skeletal nourishment by pairing elemental calcium with Vitamin D3 for active intestinal absorption alongside bone-matrix cofactors Magnesium and Zinc. Crafted for lifelong bone density, muscle contraction support, and joint resilience.',
    keyBenefits: [
      'Supports optimal bone mineral density and structural skeletal strength',
      'Vitamin D3 markedly improves calcium uptake and utilization in bones',
      'Added Magnesium & Zinc assist bone mineralization and healthy muscle function',
      'Gentle film-coated tablets for smooth swallowing and daily compliance',
    ],
    ingredients: [
      {
        name: 'Elemental Calcium Complex',
        latinOrSpec: 'High-Purity Calcium Carbonate / Citrate Matrix',
        role: 'Core structural mineral building and maintaining bone & tooth density',
      },
      {
        name: 'Vitamin D3 (Cholecalciferol)',
        latinOrSpec: 'Stabilized Beadlet Grade',
        role: 'Unlocks intestinal calcium absorption and supports immune balance',
      },
      {
        name: 'Magnesium, Zinc & Trace Bone Minerals',
        latinOrSpec: 'Chelated / Pharmaceutical Mineral Salts',
        role: 'Essential cofactors directing calcium into the collagen bone matrix',
      },
    ],
    howItIsMade: [
      'Pharmaceutical-grade calcium, stabilized Vitamin D3 beadlets, magnesium, and zinc are assay-checked for heavy metals (lead-free certified).',
      'Granulated via wet/dry compaction for clean tablet density and rapid stomach disintegration.',
      'Coated with an ultra-smooth film layer to prevent chalky taste or esophageal sticking.',
      'Sealed in 60N export HDPE bottles with stability-tested shelf life and batch COA.',
    ],
    whoCanTake: [
      'Adult men and women seeking everyday bone density and dental health support',
      'Women 35+ and seniors focusing on long-term skeletal strength and mobility',
      'Active individuals and indoor office workers with low sunlight exposure',
    ],
    dosageGuide:
      'Take 1 tablet once or twice daily with a meal and a full glass of water, or as advised by your physician.',
    whoShouldAvoid: [
      'Individuals with hypercalcemia, hyperparathyroidism, or a history of calcium kidney stones without medical advice',
      'Separate intake by at least 2 hours from iron supplements, thyroid medication, or certain antibiotics',
    ],
    pros: [
      'Complete bone matrix (Calcium + Vitamin D3 + Magnesium + Zinc) in one tablet',
      'Smooth protective coating eliminates chalky texture',
      'Offered in both 60N Bottle and 3×10 Blister Box for retail & wholesale flexibility',
    ],
    cons: [
      'Best taken with food and ample water to prevent occasional mild bloating',
      'Must be spaced apart from iron or thyroid prescriptions',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-calcium-vitd-30n',
    sku: 'TP-TAB-010',
    name: 'TATPURUSH Calcium with Vitamin D and Mineral Tablets (3×10 Blister Box)',
    shortName: 'Calcium + Vit D & Minerals (3×10)',
    cartName: 'TATPURUSH Calcium with Vitamin D and Mineral Tablets (3x10 Blister Box)',
    tagline: 'Convenient 3×10 blister box of Calcium, Vitamin D3 & Bone Minerals for pharmacy & travel readiness',
    format: 'Tablets',
    labelType: 'Health Supplements',
    wellnessGoal: 'Joint & Bone',
    packSize: '3×10 Blister Box',
    packVariantLabel: '3×10 Blister Carton (30N)',
    alternatePackId: 'tp-calcium-vitd-60n',
    imageUrl: '/assets/products/TATPURUSH_CALCIUM_SMALL__b34a535c.webp',
    imageAlt: 'TATPURUSH Calcium with Vitamin D and Mineral Tablets 3x10 Blister Carton Box',
    moq: '1,000 Boxes',
    hsCode: '2106.9099',
    shelfLife: '24 Months',
    botanicalName: 'Elemental Calcium + Vitamin D3 + Magnesium & Zinc',
    standardization: 'Moisture-Sealed 3×10 Blister Bone Support Formula',
    packaging: '3 × 10 Tablets Blister Strips in Printed Retail Box',
    certifications: ['WHO-GMP', 'ISO 22000', 'FSSAI', 'NABL COA'],
    overview:
      'The 3×10 retail blister carton edition of TATPURUSH Calcium with Vitamin D and Mineral Tablets. Individually sealed strips protect Vitamin D3 stability against light and moisture, making it ideal for pharmacies, clinics, and everyday portability.',
    keyBenefits: [
      'Promotes strong bones, teeth, and balanced muscle contraction',
      'Vitamin D3 + Magnesium + Zinc maximize skeletal mineral assimilation',
      'Hygienic 3×10 blister strips protect Vitamin D3 from humidity and light',
      'Compact retail carton suited for OTC pharmacy shelves and international export',
    ],
    ingredients: [
      {
        name: 'Elemental Calcium Complex',
        latinOrSpec: 'Pharmaceutical Mineral Grade',
        role: 'Primary structural mineral for bone strength',
      },
      {
        name: 'Vitamin D3 (Cholecalciferol)',
        latinOrSpec: 'Stabilized Grade',
        role: 'Facilitates active calcium transport and bone remodeling',
      },
      {
        name: 'Magnesium & Zinc Cofactors',
        latinOrSpec: 'Balanced Bone Minerals',
        role: 'Supports cartilage structure and neuromuscular balance',
      },
    ],
    howItIsMade: [
      'Produced on WHO-GMP validated lines using purified, lead-screened mineral salts and stabilized Vitamin D3.',
      'Film-coated tablets pass dissolution and weight-uniformity tests.',
      'Blister-sealed into 3×10 strips and cartoned with full batch traceability.',
    ],
    whoCanTake: [
      'Adults looking for a convenient 30-tablet starter or clinic-dispensed bone supplement',
      'Travelers and working adults who prefer portable blister strips',
    ],
    dosageGuide:
      'Take 1 tablet once or twice daily with meals and water, or as recommended by a healthcare practitioner.',
    whoShouldAvoid: [
      'Individuals with elevated blood calcium or calcium-oxalate kidney stone history without medical review',
      'Keep a 2-hour gap from iron tablets or thyroid medication',
    ],
    pros: [
      'Superior blister moisture barrier extends Vitamin D3 stability in humid climates',
      'Easy-to-carry strips for office or travel adherence',
      'Available alongside our 60N value bottle',
    ],
    cons: [
      'Requires monthly replenishment for twice-daily users',
      'Take with food for optimal absorption and digestive comfort',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-daily-vitamin-60n',
    sku: 'TP-TAB-011',
    name: 'TATPURUSH Daily Vita-Min Tablets (60N)',
    shortName: 'Daily Vita-Min (60N)',
    cartName: 'TATPURUSH Daily Vita-Min Tablets (60N Bottle)',
    tagline: 'Complete daily Multivitamin, Multimineral & Phytonutrient antioxidant blend for energy and immunity',
    format: 'Tablets',
    labelType: 'Nutraceutical',
    wellnessGoal: 'Daily Nutrition & Eye',
    packSize: '60N Bottle',
    packVariantLabel: '60N Value Bottle',
    alternatePackId: 'tp-daily-vitamin-30n',
    imageUrl: '/assets/products/TATPURUSH_DAILY_VITAMIN_BIG_9f788d74.webp',
    imageAlt: 'TATPURUSH Daily Vita-Min Multivitamin Tablets 60N Nutraceutical Bottle',
    moq: '500 Bottles',
    hsCode: '2106.9099',
    shelfLife: '24 Months',
    botanicalName: 'Essential Vitamins (A, C, D3, E, B-Complex) + Minerals & Botanical Antioxidants',
    standardization: 'RDA-Balanced 25+ Micronutrient Daily Nutraceutical',
    packaging: '60N Coated Tablets · White HDPE Bottle (2-Month Supply)',
    certifications: ['WHO-GMP', 'ISO 22000', 'FSSAI', 'NABL COA'],
    featured: true,
    overview:
      'TATPURUSH Daily Vita-Min Tablets (60N) bridge everyday nutritional gaps with a balanced spectrum of essential vitamins (A, C, D3, E, B1–B12, Folic Acid, Biotin), vital trace minerals (Zinc, Selenium, Iron, Magnesium, Manganese), and plant-derived fruit & botanical antioxidants for sustained energy, immune defense, and vitality.',
    keyBenefits: [
      'Fills daily micronutrient gaps to combat fatigue and midday sluggishness',
      'B-Complex vitamins fuel clean cellular energy metabolism without caffeine',
      'Vitamins C, D3, E, Zinc & Selenium fortify year-round immune defense',
      '60N bottle provides two full months of once-daily nutritional insurance',
    ],
    ingredients: [
      {
        name: 'Complete Vitamin Spectrum (A, C, D3, E, B1–B12, Biotin, Folate)',
        latinOrSpec: 'RDA-Aligned Pharmaceutical Vitamins',
        role: 'Supports energy release, vision, skin health, and immune signaling',
      },
      {
        name: 'Essential Trace Mineral Matrix',
        latinOrSpec: 'Zinc, Selenium, Magnesium, Copper, Manganese, Iron',
        role: 'Cofactors for enzymatic defense, blood oxygenation, and muscle function',
      },
      {
        name: 'Botanical Fruit & Phytonutrient Blend',
        latinOrSpec: 'Natural Polyphenol & Antioxidant Extracts',
        role: 'Protects cells against daily oxidative stress',
      },
    ],
    howItIsMade: [
      'Water-soluble and fat-soluble vitamins are micro-encapsulated to prevent cross-interaction and potency loss.',
      'Blended with trace minerals in low-humidity WHO-GMP rooms to ensure tablet stability.',
      'Compressed and coated with a clean neutral-taste film layer.',
      'Verified for vitamin assay, disintegration, and microbial purity before packing in 60N HDPE bottles.',
    ],
    whoCanTake: [
      'Busy professionals, students, and active adults with irregular meal schedules',
      'Men and women seeking reliable once-daily energy, stamina, and immune nourishment',
      'Adults looking for a well-rounded baseline nutraceutical alongside balanced meals',
    ],
    dosageGuide:
      'Take 1 tablet daily after breakfast or lunch with water, or as advised by a nutritionist or physician.',
    whoShouldAvoid: [
      'Children under 12 years (formulated for adult RDA levels)',
      'Individuals already taking high-dose prescription vitamin/iron therapies without doctor review',
    ],
    pros: [
      'Comprehensive all-in-one formula reduces the need for multiple separate bottles',
      'Gentle on the stomach when taken after breakfast',
      'Available in both 60N Value Bottle and 3×10 Retail Blister Carton',
    ],
    cons: [
      'Riboflavin (Vitamin B2) naturally turns urine bright yellow — completely harmless',
      'Not intended to replace whole fresh vegetables and fruits',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-daily-vitamin-30n',
    sku: 'TP-TAB-012',
    name: 'TATPURUSH Daily Vita-Min Tablets (3×10 Blister Box)',
    shortName: 'Daily Vita-Min (3×10)',
    cartName: 'TATPURUSH Daily Vita-Min Tablets (3x10 Blister Box)',
    tagline: 'Individually sealed 3×10 blister box of Daily Multivitamins & Multiminerals for energy & immunity',
    format: 'Tablets',
    labelType: 'Nutraceutical',
    wellnessGoal: 'Daily Nutrition & Eye',
    packSize: '3×10 Blister Box',
    packVariantLabel: '3×10 Blister Carton (30N)',
    alternatePackId: 'tp-daily-vitamin-60n',
    imageUrl: '/assets/products/TATPURUSH_DAILY_VITAMIN_SMALL_bbf7c238.webp',
    imageAlt: 'TATPURUSH Daily Vita-Min Multivitamin Tablets 3x10 Blister Carton Box',
    moq: '1,000 Boxes',
    hsCode: '2106.9099',
    shelfLife: '24 Months',
    botanicalName: 'Essential Multivitamins + Multiminerals + Botanical Antioxidants',
    standardization: '30-Day Blister-Sealed Daily Nutraceutical',
    packaging: '3 × 10 Tablets Blister Strips in Printed Retail Carton',
    certifications: ['WHO-GMP', 'ISO 22000', 'FSSAI', 'NABL COA'],
    overview:
      'The 3×10 blister carton presentation of TATPURUSH Daily Vita-Min Tablets. Each coated tablet is individually sealed to lock in moisture-sensitive B-vitamins and Vitamin C—making it a top seller across retail pharmacies, corporate wellness kits, and travel bags.',
    keyBenefits: [
      'Delivers complete daily vitamin & mineral coverage in one easy tablet',
      'Blister strips protect water-soluble vitamins from humidity degradation',
      'Ideal 30-day starter format for retail pharmacies and travel convenience',
      'Supports sustained energy, mental alertness, and daily immunity',
    ],
    ingredients: [
      {
        name: 'Complete Vitamin Spectrum (A, C, D3, E, B-Complex)',
        latinOrSpec: 'RDA-Balanced Grades',
        role: 'Supports daily vitality, immune strength, and metabolic conversion',
      },
      {
        name: 'Trace Mineral & Antioxidant Complex',
        latinOrSpec: 'Zinc, Selenium, Magnesium & Botanical Phytonutrients',
        role: 'Reinforces cellular defense and recovery',
      },
    ],
    howItIsMade: [
      'Manufactured from the same WHO-GMP verified Daily Vita-Min blend as our 60N bottle.',
      'Individually blister-packed into 3×10 strips to guarantee shelf stability in humid export zones.',
      'Cartoned with full export batch traceability and COA documentation.',
    ],
    whoCanTake: [
      'Retail shoppers and travelers seeking a 1-month complete multivitamin supply',
      'Adults looking for portable daily nutritional support at the office or on the road',
    ],
    dosageGuide:
      'Take 1 tablet daily after breakfast with water, or as advised by a healthcare professional.',
    whoShouldAvoid: [
      'Children under 12 and adults taking overlapping high-dose vitamin prescriptions without medical guidance',
    ],
    pros: [
      'High moisture protection keeps every tablet fresh until the last dose',
      'Convenient strip tracking supports consistent daily habits',
      'Seamless upgrade path to our 60N value bottle',
    ],
    cons: [
      '30-day pack requires monthly restock compared to the 60N bottle',
      'Natural B2 color change in urine is normal and benign',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },

  // =========================================================================
  // CAPSULES (12 Official SKUs — 60N Bottles)
  // =========================================================================
  {
    id: 'tp-omega3-lutein-bilberry',
    sku: 'TP-CAP-001',
    name: 'TATPURUSH Omega-3 with Lutein and Bilberry Extract Capsule (60N)',
    shortName: 'Omega-3 + Lutein & Bilberry',
    cartName: 'TATPURUSH Omega-3 with Lutein and Bilberry Extract Capsules (60N)',
    tagline: 'Triple-action digital eye-care & macular nutrition combining Omega-3, Lutein & Bilberry extract',
    format: 'Capsules',
    labelType: 'Nutraceutical',
    wellnessGoal: 'Daily Nutrition & Eye',
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/TATPURUSH_OMEGA-3_WITH_LUEIN_AND_BILBERY_EXTRACT_CAPSUL_7dff6aa3.webp',
    imageAlt: 'TATPURUSH Omega-3 with Lutein and Bilberry Extract Capsule 60N Nutraceutical Bottle',
    moq: '500 Bottles',
    hsCode: '2106.9099',
    shelfLife: '24 Months',
    botanicalName: 'Omega-3 (EPA/DHA) + Tagetes erecta Lutein + Vaccinium myrtillus Bilberry',
    standardization: 'Standardized Lutein + Anthocyanoside-Rich Bilberry + Purified Omega-3',
    packaging: '60N Sealed Capsules · Tamper-Evident HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'FSSAI', 'NABL COA'],
    featured: true,
    overview:
      'Engineered specifically for screen-intensive modern life and healthy visual aging, TATPURUSH Omega-3 with Lutein and Bilberry Extract Capsules unite tear-film nourishing Omega-3 fatty acids, blue-light filtering marigold Lutein, and microcirculation-supporting European Bilberry extract in one targeted daily ocular nutraceutical.',
    keyBenefits: [
      'Lutein acts as an internal macular filter against high-energy digital blue light',
      'Omega-3 fatty acids nourish retinal photoreceptors and soothe dry, strained eyes',
      'Bilberry anthocyanins support ocular microcirculation and low-light visual comfort',
      'All-in-one visual wellness formula for heavy laptop, mobile, and night-driving users',
    ],
    ingredients: [
      {
        name: 'Purified Omega-3 Fatty Acids (EPA & DHA)',
        latinOrSpec: 'Molecularly Distilled · Heavy-Metal Screened',
        role: 'Supports retinal lipid integrity, tear-film hydration, and brain-eye wellness',
      },
      {
        name: 'Natural Lutein Extract',
        latinOrSpec: 'Tagetes erecta (Marigold Flower Carotenoid)',
        role: 'Concentrates in the macula to filter blue light and fight photo-oxidative stress',
      },
      {
        name: 'Bilberry Fruit Extract',
        latinOrSpec: 'Vaccinium myrtillus · Standardized Anthocyanins',
        role: 'Promotes capillary blood flow to eye tissues and eases visual fatigue',
      },
    ],
    howItIsMade: [
      'Omega-3 concentrate is molecularly purified and peroxide-tested for freshness; Lutein and Bilberry are assay-verified via HPLC.',
      'Encapsulated in low-oxygen WHO-GMP suites to prevent oxidation of delicate carotenoids and omega lipids.',
      'Finished capsules undergo leak, weight, and microbial testing before induction-sealing in 60N bottles.',
    ],
    whoCanTake: [
      'Software professionals, students, gamers, and anyone spending 6+ hours daily on digital screens',
      'Adults aged 40+ proactively supporting macular pigment density and crisp night vision',
      'Individuals experiencing dry, tired eyes from air-conditioned offices or contact lenses',
    ],
    dosageGuide:
      'Take 1 capsule twice daily with meals (preferably containing healthy fats for optimal lutein absorption), or as directed by an eye specialist.',
    whoShouldAvoid: [
      'Individuals on prescription blood thinners (warfarin/aspirin) without doctor approval',
      'People with fish/seafood allergies (verify capsule source specification before ordering; vegan algal Omega-3 OEM option available)',
      'Pregnant or nursing women unless cleared by a physician',
    ],
    pros: [
      'Combines the top three clinically researched eye nutrients in one convenient bottle',
      'Directly addresses digital screen eye strain as well as long-term macular nutrition',
      'High global B2B export demand across pharmacies and optical wellness brands',
    ],
    cons: [
      'Macular carotenoid levels build gradually over 4–8 weeks of daily intake',
      'Take with food to maximize carotenoid absorption and avoid mild aftertaste',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-shankhpushpi-brahmi-capsules',
    sku: 'TP-CAP-002',
    name: 'TATPURUSH Shankhpushpi with Brahmi Capsules (60N)',
    shortName: 'Shankhpushpi + Brahmi',
    cartName: 'TATPURUSH Shankhpushpi with Brahmi Capsules (60N)',
    tagline: 'Dual Ayurvedic Medhya Rasayana nootropic for sharp memory, academic focus & tranquil mental clarity',
    format: 'Capsules',
    labelType: 'Health Supplements',
    wellnessGoal: 'Brain & Stress',
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/TATPURUSH_SHANKHPUSHPI_WITH_BRAHMI_CAPSULES_d1fbff3c.webp',
    imageAlt: 'TATPURUSH Shankhpushpi with Brahmi Capsules 60N Health Supplements Bottle',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    shelfLife: '36 Months',
    botanicalName: 'Convolvulus pluricaulis & Bacopa monnieri',
    standardization: 'Bacosides ≥ 20% + Standardized Shankhpushpi Extract',
    packaging: '60N Plant HPMC Capsules · Tamper-Evident HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'AYUSH', 'Vegan HPMC'],
    overview:
      'Uniting two legendary Ayurvedic brain tonics (Medhya Rasayanas), TATPURUSH Shankhpushpi with Brahmi Capsules deliver standardized Convolvulus pluricaulis and Bacopa monnieri extracts. Crafted to support information recall, sustained study or work focus, and calm mental composure without caffeine jitters.',
    keyBenefits: [
      'Enhances memory consolidation, learning clarity, and cognitive endurance',
      'Shankhpushpi calms racing thoughts and eases exam or workplace tension',
      'Bacopa bacosides protect neural pathways against oxidative fatigue',
      '100% caffeine-free, non-habit-forming botanical brain nourishment',
    ],
    ingredients: [
      {
        name: 'Shankhpushpi Whole-Herb Extract',
        latinOrSpec: 'Convolvulus pluricaulis · Concentrated Extract',
        role: 'Traditional Ayurvedic nervine supporting mental peace and focus',
      },
      {
        name: 'Brahmi Standardized Extract',
        latinOrSpec: 'Bacopa monnieri · ≥ 20% Bacosides',
        role: 'Clinically studied nootropic supporting memory recall and processing speed',
      },
    ],
    howItIsMade: [
      'Botanically authenticated Shankhpushpi and Brahmi herbs are screened for moisture, microbes, and heavy metals.',
      'Controlled extraction preserves heat-sensitive bacosides and alkaloids.',
      'Filled into 100% vegan HPMC capsules on WHO-GMP automatic encapsulation lines and sealed in 60N bottles.',
    ],
    whoCanTake: [
      'University students, researchers, and knowledge workers preparing for demanding cognitive tasks',
      'Professionals seeking calm focus without energy-drink crashes',
      'Older adults supporting healthy everyday memory recall',
    ],
    dosageGuide:
      'Take 1 capsule twice daily after meals with lukewarm milk or water, or as advised by a healthcare practitioner.',
    whoShouldAvoid: [
      'Pregnant or lactating women and children under 12 without pediatric guidance',
      'Individuals taking prescription sedatives, anti-anxiety drugs, or thyroid medications without doctor oversight',
    ],
    pros: [
      'Synergistic classical pairing works on both mental calmness and memory retention',
      'Zero stimulants — will not disrupt nighttime sleep quality',
      'Vegan HPMC shells suit clean-label international supplement markets',
    ],
    cons: [
      'Nootropic memory gains are cumulative and peak after 6–10 weeks of steady use',
      'Always take after food to avoid mild stomach sensitivity from bacosides',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-spirulina-capsules',
    sku: 'TP-CAP-003',
    name: 'TATPURUSH Spirulina Capsules (60N)',
    shortName: 'Spirulina Capsules',
    cartName: 'TATPURUSH Spirulina Capsules (60N)',
    tagline: 'Nutrient-dense blue-green microalgae superfood packed with plant protein, phycocyanin & natural iron',
    format: 'Capsules',
    labelType: 'Nutraceutical',
    wellnessGoal: 'Daily Nutrition & Eye',
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/TATPURUSH_SPIRULINA_CAPSULES_cea34bd8.webp',
    imageAlt: 'TATPURUSH Spirulina Capsules 60N Nutraceuticals Bottle',
    moq: '500 Bottles',
    hsCode: '2102.2000',
    shelfLife: '24 Months',
    botanicalName: 'Arthrospira platensis (Pure Cultivated Microalgae)',
    standardization: 'Protein ≥ 60% · Phycocyanin ≥ 12% · Heavy-Metal Free',
    packaging: '60N Plant HPMC Capsules · Moisture-Locked HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'FSSAI', 'NABL COA'],
    overview:
      'TATPURUSH Spirulina Capsules deliver pure, closed-pond cultivated Arthrospira platensis microalgae—one of nature’s richest whole-food sources of complete vegan protein, blue phycocyanin antioxidants, bioavailable iron, and chlorophyll—conveniently encapsulated to bypass the marine taste of loose spirulina powder.',
    keyBenefits: [
      'Provides ~60% complete plant protein with all essential amino acids',
      'Natural phycocyanin and beta-carotene deliver potent antioxidant immune support',
      'Bioavailable plant iron and B-vitamins combat everyday fatigue and boost stamina',
      'Zero messy green powder or strong algae taste thanks to clean capsules',
    ],
    ingredients: [
      {
        name: 'Pure Spirulina Microalgae Powder',
        latinOrSpec: 'Arthrospira platensis · ≥ 60% Protein · Microcystin-Free',
        role: 'Whole-food green superfood nourishing energy, immunity, and blood vitality',
      },
      {
        name: 'Vegetarian HPMC Capsule Shell',
        latinOrSpec: 'Plant Cellulose · Additive-Free',
        role: 'Masks marine flavor while ensuring rapid nutrient release',
      },
    ],
    howItIsMade: [
      'Cultivated in sunlit, controlled mineral-rich clean water ponds shielded from industrial runoff.',
      'Harvested, triple-rinsed, and gently spray-dried to protect heat-sensitive phycocyanin pigments.',
      'Batch-screened by NABL laboratories for zero microcystins, heavy metals, and pathogens before encapsulation.',
    ],
    whoCanTake: [
      'Vegetarians, vegans, and athletes seeking clean micronutrient and plant-protein density',
      'Busy adults wanting natural daily stamina and antioxidant nourishment',
      'Individuals looking to supplement dietary iron and green chlorophyll naturally',
    ],
    dosageGuide:
      'Take 1–2 capsules twice daily after meals with a full glass of water, or as advised by a nutritionist.',
    whoShouldAvoid: [
      'Individuals with Phenylketonuria (PKU) because spirulina naturally contains phenylalanine',
      'People with active autoimmune conditions or taking immunosuppressants without medical guidance',
    ],
    pros: [
      'Completely eliminates the strong oceanic taste and staining of loose spirulina powder',
      'Strictly lab-tested for heavy metals and microcystin purity',
      '100% plant-based, clean single-ingredient superfood',
    ],
    cons: [
      'Not suitable for PKU patients due to natural phenylalanine content',
      'Start with 1 capsule daily for 3 days if new to green microalgae',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-amla-capsules',
    sku: 'TP-CAP-004',
    name: 'TATPURUSH Amla Capsules (60N)',
    shortName: 'Amla Capsules',
    cartName: 'TATPURUSH Amla Capsules (60N)',
    tagline: 'Indian Gooseberry extract rich in bioavailable natural Vitamin C for immunity, skin glow & hair strength',
    format: 'Capsules',
    labelType: 'Health Supplements',
    wellnessGoal: 'Immunity & Respiratory',
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/AMLA_CAPSUL_TATPURUSH_34521543.webp',
    imageAlt: 'TATPURUSH Amla Capsules 60N Health Supplements Bottle',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    shelfLife: '36 Months',
    botanicalName: 'Emblica officinalis (Indian Gooseberry Fruit)',
    standardization: 'Tannins ≥ 30% · Natural Whole-Fruit Vitamin C Complex',
    packaging: '60N Plant HPMC Capsules · Tamper-Evident HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'AYUSH', 'Vegan HPMC'],
    overview:
      'TATPURUSH Amla Capsules concentrate fresh-harvested Indian Gooseberry (Emblica officinalis) into a standardized extract brimming with natural tannins and bioflavonoid-bound Vitamin C. Unlike synthetic ascorbic acid, whole-fruit Amla supports gentle daily immunity, youthful skin collagen synthesis, hair luster, and balanced digestion.',
    keyBenefits: [
      'Delivers natural whole-fruit Vitamin C & polyphenols for year-round immunity',
      'Supports dermal collagen synthesis for radiant skin and strong hair roots',
      'Cooling Pitta-balancing fruit aids gentle digestive comfort and iron uptake',
      'No sharp sourness or tooth-enamel acidity compared to liquid amla shots',
    ],
    ingredients: [
      {
        name: 'Standardized Amla Fruit Extract',
        latinOrSpec: 'Emblica officinalis · ≥ 30% Hydrolysable Tannins',
        role: 'Bioavailable antioxidant complex supporting immunity and cellular rejuvenation',
      },
      {
        name: 'Whole Dried Amla Fruit Pulp',
        latinOrSpec: 'Emblica officinalis · Seedless Fine Mesh',
        role: 'Supplies natural bioflavonoids that enhance Vitamin C stability',
      },
    ],
    howItIsMade: [
      'Orchard-fresh winter Amla fruits are deseeded, low-temperature dried, and HPTLC authenticated.',
      'Gentle aqueous extraction preserves heat-stable emblicanin tannins and natural Vitamin C.',
      'Encapsulated in vegan HPMC shells under WHO-GMP norms and sealed in 60N export bottles.',
    ],
    whoCanTake: [
      'Adults seeking daily natural Vitamin C and immune resilience',
      'Individuals focusing on glowing skin, healthy hair pigmentation, and antioxidant aging defense',
      'Consumers who find synthetic Vitamin C tablets too acidic for their stomach',
    ],
    dosageGuide:
      'Take 1 capsule twice daily after meals with lukewarm water, or as advised by a healthcare professional.',
    whoShouldAvoid: [
      'Individuals on blood-thinning medications or scheduled for surgery within 2 weeks without physician guidance',
      'People with very low blood sugar should monitor closely',
    ],
    pros: [
      'Gentle, whole-fruit antioxidant complex with superior tolerability over synthetic acid',
      'Multi-system Rasayana supporting immunity, skin, hair, and digestion simultaneously',
      'Zero enamel erosion or intensely sour taste',
    ],
    cons: [
      'Milder per-dose Vitamin C milligram count than synthetic megadoses, though higher in co-factor polyphenols',
      'Consistent daily use yields best skin and hair results',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-ashwagandha-capsules',
    sku: 'TP-CAP-005',
    name: 'TATPURUSH Ashwagandha Capsules (60N)',
    shortName: 'Ashwagandha Capsules',
    cartName: 'TATPURUSH Ashwagandha Capsules (60N)',
    tagline: 'Standardized Withania somnifera root extract for stress relief, stamina, cortisol balance & restful sleep',
    format: 'Capsules',
    labelType: 'Health Supplements',
    wellnessGoal: 'Brain & Stress',
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/TATPURUSH_ASHWAGANDHA_CAPSULES_6e35656d.webp',
    imageAlt: 'TATPURUSH Ashwagandha Capsules 60N Health Supplements Bottle',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    shelfLife: '36 Months',
    botanicalName: 'Withania somnifera (Root Extract)',
    standardization: 'Withanolides ≥ 5% (HPLC Verified)',
    packaging: '60N Plant HPMC Capsules · Tamper-Evident HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'AYUSH', 'Vegan HPMC'],
    featured: true,
    overview:
      'Our flagship global export adaptogen, TATPURUSH Ashwagandha Capsules feature pure root-only Withania somnifera extract standardized to ≥ 5% withanolides. Clinically revered for modulating everyday stress cortisol, elevating physical stamina and workout recovery, and supporting deep, restorative sleep without next-day grogginess.',
    keyBenefits: [
      'Helps calm everyday stress and promotes healthy cortisol balance',
      'Enhances physical endurance, vitality, and post-exercise muscle recovery',
      'Supports deeper, more restorative evening sleep architecture',
      '100% root-only standardized extract (zero cheap leaf fillers)',
    ],
    ingredients: [
      {
        name: 'Standardized Ashwagandha Root Extract',
        latinOrSpec: 'Withania somnifera · ≥ 5% Withanolides (HPLC)',
        role: 'Primary adaptogenic active balancing stress response and energy',
      },
      {
        name: 'Pure Ashwagandha Root Powder',
        latinOrSpec: 'Withania somnifera · Shade-dried root base',
        role: 'Delivers traditional full-spectrum root alkaloid synergy',
      },
    ],
    howItIsMade: [
      'Mature sun-cured roots from Madhya Pradesh & Rajasthan are HPTLC authenticated and washed free of impurities.',
      'Controlled extraction yields ≥ 5% withanolides with full heavy-metal and pesticide clearance.',
      'Filled into 100% plant-derived HPMC capsules inside WHO-GMP certified cleanrooms.',
      'Induction-sealed in 60N bottles with batch-specific NABL Certificate of Analysis.',
    ],
    whoCanTake: [
      'Working professionals navigating high-pressure schedules, stress, or burnout',
      'Fitness enthusiasts and athletes targeting endurance and recovery support',
      'Adults looking for calm mood and non-habit-forming sleep quality support',
    ],
    dosageGuide:
      'Take 1 capsule once or twice daily after meals with warm water or warm milk, or as directed by a healthcare advisor.',
    whoShouldAvoid: [
      'Pregnant or nursing women',
      'Individuals with hyperthyroidism or taking thyroid hormone replacement without doctor supervision',
      'Patients with active autoimmune conditions or taking prescription sedatives',
    ],
    pros: [
      'Root-only extract standardized to ≥ 5% withanolides for guaranteed potency',
      'Non-stimulant vitality — supports daytime stamina and nighttime calm',
      'Top-selling Ayurvedic export SKU across US, EU, UK, and Middle East markets',
    ],
    cons: [
      'Adaptogenic effects build steadily over 3–6 weeks rather than instantaneously',
      'High daytime doses may feel mildly relaxing for sensitive individuals',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-bhumyamalaki-makoy-giloy',
    sku: 'TP-CAP-006',
    name: 'TATPURUSH Bhumyamalaki with Makoy and Giloy Capsules (60N)',
    shortName: 'Bhumyamalaki, Makoy & Giloy',
    cartName: 'TATPURUSH Bhumyamalaki with Makoy and Giloy Capsules (60N)',
    tagline: 'Triple Ayurvedic hepatic shield combining Bhumyamalaki, Makoy & Giloy for deep liver detox & enzyme health',
    format: 'Capsules',
    labelType: 'Health Supplements',
    wellnessGoal: 'Liver & Detox',
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/TATPURUSH_BHUMYAMALAKI__d4cfffde.webp',
    imageAlt: 'TATPURUSH Bhumyamalaki with Makoy and Giloy Capsules 60N Bottle',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    shelfLife: '36 Months',
    botanicalName: 'Phyllanthus niruri, Solanum nigrum & Tinospora cordifolia',
    standardization: 'Phyllanthin Bitters ≥ 2.5% + Standardized Makoy & Giloy Extracts',
    packaging: '60N Plant HPMC Capsules · Tamper-Evident HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'AYUSH', 'Vegan HPMC'],
    overview:
      'A classic Ayurvedic hepatoprotective triad, TATPURUSH Bhumyamalaki with Makoy and Giloy Capsules unite Phyllanthus niruri (Bhumi Amla), Solanum nigrum (Makoy), and Tinospora cordifolia (Giloy). Formulated to cool excess Pitta heat, nourish healthy liver enzyme balance, and strengthen digestive-immune resilience.',
    keyBenefits: [
      'Bhumyamalaki supports hepatic cellular defense and healthy bile metabolism',
      'Makoy helps soothe inflammatory stress in liver and digestive tissues',
      'Giloy fortifies innate immunity and metabolic detoxification pathways',
      'Comprehensive Ayurvedic three-herb synergy in vegan HPMC capsules',
    ],
    ingredients: [
      {
        name: 'Bhumyamalaki (Bhumi Amla) Extract',
        latinOrSpec: 'Phyllanthus niruri · Standardized Bitters',
        role: 'Premier Ayurvedic liver-protecting and Pitta-cooling botanical',
      },
      {
        name: 'Makoy (Kakamachi) Extract',
        latinOrSpec: 'Solanum nigrum · Whole-Herb Extract',
        role: 'Supports hepatic regeneration and soothing antioxidant action',
      },
      {
        name: 'Giloy (Guduchi) Stem Extract',
        latinOrSpec: 'Tinospora cordifolia · Standardized Bitters',
        role: 'Immune-modulating Rasayana assisting systemic toxin clearance',
      },
    ],
    howItIsMade: [
      'All three herbs are individually identity-tested via HPTLC and screened for zero heavy-metal or microbial contamination.',
      'Separate aqueous extractions optimize yield for each plant before homogenous WHO-GMP blending.',
      'Encapsulated into vegan HPMC shells and packed into 60N moisture-sealed export bottles.',
    ],
    whoCanTake: [
      'Adults seeking comprehensive Ayurvedic liver care and seasonal internal cleansing',
      'Individuals with sluggish digestion, irregular diet habits, or sluggish metabolism',
      'Consumers preferring traditional Indian hepatoprotective botanicals',
    ],
    dosageGuide:
      'Take 1 capsule twice daily after meals with lukewarm water, or as advised by an Ayurvedic physician.',
    whoShouldAvoid: [
      'Pregnant or nursing women and children under 12 years',
      'Patients with severe hepatic disease, active viral hepatitis, or taking hepatically cleared prescriptions without doctor supervision',
    ],
    pros: [
      'Authentic three-herb classical synergy targeting liver protection, inflammation, and immunity',
      'Completely masks the strong bitter flavor of Bhumyamalaki and Giloy',
      '100% plant-derived, non-GMO, and free from artificial additives',
    ],
    cons: [
      'Supportive wellness supplement — not a replacement for medical liver treatment',
      'Best combined with low-oil meals and good daily hydration',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-boswellia-rosehip-capsules',
    sku: 'TP-CAP-007',
    name: 'TATPURUSH Boswellia & Rosehip Capsules (60N)',
    shortName: 'Boswellia & Rosehip',
    cartName: 'TATPURUSH Boswellia & Rosehip Capsules (60N)',
    tagline: '65% Boswellic Acids + Rosehip galactolipids for smooth joint mobility, cartilage comfort & flexibility',
    format: 'Capsules',
    labelType: 'Nutraceutical',
    wellnessGoal: 'Joint & Bone',
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/TATPURUSH_BOSWELLIA___ROSEIP_CAPSULES_35b618ba.webp',
    imageAlt: 'TATPURUSH Boswellia and Rosehip Capsules 60N Nutraceutical Bottle',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    shelfLife: '36 Months',
    botanicalName: 'Boswellia serrata (Shallaki Resin) & Rosa canina (Rosehip)',
    standardization: 'Boswellic Acids ≥ 65% + Standardized Rosehip Fruit Extract',
    packaging: '60N Plant HPMC Capsules · Tamper-Evident HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'FSSAI', 'Vegan HPMC'],
    overview:
      'TATPURUSH Boswellia & Rosehip Capsules marry Indian Shallaki oleo-gum resin (standardized to ≥ 65% boswellic acids) with European Rosa canina Rosehip extract rich in natural Vitamin C and polyphenols. Engineered to soothe everyday joint stiffness, cushion cartilage health, and promote fluid, comfortable movement.',
    keyBenefits: [
      '65% boswellic acids support healthy 5-LOX inflammatory balance in joints',
      'Rosehip provides natural Vitamin C & polyphenols to nourish joint cartilage',
      'Helps ease morning stiffness in knees, hips, and hands without stomach irritation',
      'Clean vegan alternative to shellfish-derived glucosamine supplements',
    ],
    ingredients: [
      {
        name: 'Boswellia Serrata Gum Resin Extract',
        latinOrSpec: 'Boswellia serrata · ≥ 65% Boswellic Acids',
        role: 'Clinically researched Ayurvedic joint-comfort and mobility botanical',
      },
      {
        name: 'Rosehip Fruit Extract',
        latinOrSpec: 'Rosa canina · Rich in Galactolipids & Natural Vitamin C',
        role: 'Supports collagen matrix integrity and antioxidant cartilage protection',
      },
    ],
    howItIsMade: [
      'Sustainably tapped Shallaki resin and wild Rosehip berries undergo botanical authentication and heavy-metal screening.',
      'Resin is purified and standardized to ≥ 65% boswellic acids; rosehip is gently extracted to preserve Vitamin C.',
      'Blended and encapsulated in vegan HPMC shells inside WHO-GMP suites and verified with batch COA.',
    ],
    whoCanTake: [
      'Active adults, runners, and seniors seeking comfortable daily knee and joint flexibility',
      'Individuals with shellfish allergies looking for a 100% plant-based joint formula',
      'People experiencing occasional joint stiffness after exercise or long desk hours',
    ],
    dosageGuide:
      'Take 1 capsule twice daily after meals with water, or as advised by a healthcare professional.',
    whoShouldAvoid: [
      'Pregnant or lactating women',
      'Individuals taking prescription NSAIDs or anticoagulants without doctor guidance',
    ],
    pros: [
      'Dual-pathway joint comfort combining Ayurvedic Boswellia with European Rosehip',
      'Gentle on the stomach lining compared to frequent synthetic painkillers',
      '100% shellfish-free, vegan HPMC capsule format',
    ],
    cons: [
      'Progressive joint comfort builds over 2–4 weeks of consistent intake',
      'Not intended for acute severe joint injury without medical evaluation',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-brahmi-capsules',
    sku: 'TP-CAP-008',
    name: 'TATPURUSH Brahmi Capsules (60N)',
    shortName: 'Brahmi Capsules',
    cartName: 'TATPURUSH Brahmi Capsules (60N)',
    tagline: 'Pure Bacopa monnieri standardized to 20% Bacosides for memory retention, focus & calm cognition',
    format: 'Capsules',
    labelType: 'Health Supplements',
    wellnessGoal: 'Brain & Stress',
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/TATPURUSH_BRAHMI_CAPSULES_5c04f9e2.webp',
    imageAlt: 'TATPURUSH Brahmi Capsules 60N Health Supplements Bottle',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    shelfLife: '36 Months',
    botanicalName: 'Bacopa monnieri (Whole Herb Extract)',
    standardization: 'Bacosides ≥ 20% (HPLC Assay)',
    packaging: '60N Plant HPMC Capsules · Tamper-Evident HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'AYUSH', 'Vegan HPMC'],
    overview:
      'TATPURUSH Brahmi Capsules deliver focused single-herb Bacopa monnieri extract standardized to ≥ 20% active bacosides. Revered across Ayurveda and modern cognitive research for supporting synaptic communication, long-term memory recall, clear concentration, and calm nervous system resilience.',
    keyBenefits: [
      'Standardized ≥ 20% bacosides support memory recall and learning speed',
      'Helps calm anxious restlessness while keeping daytime cognition sharp',
      'Antioxidant neuroprotection against age-related mental fatigue',
      'Pure single-herb formula in 100% vegan HPMC capsules',
    ],
    ingredients: [
      {
        name: 'Standardized Brahmi Herb Extract',
        latinOrSpec: 'Bacopa monnieri · ≥ 20% Bacosides (HPLC)',
        role: 'Primary cognitive active supporting memory consolidation and focus',
      },
      {
        name: 'Whole Brahmi Herb Powder',
        latinOrSpec: 'Bacopa monnieri · Shade-dried fine herb',
        role: 'Retains full-spectrum natural phytonutrients',
      },
    ],
    howItIsMade: [
      'Clean-water cultivated Bacopa monnieri is rigorously tested for heavy metals (crucial for wetland herbs) prior to processing.',
      'Controlled extraction standardizes bacosides to ≥ 20% via HPLC assay.',
      'Encapsulated in vegan HPMC shells under WHO-GMP conditions and sealed in 60N bottles.',
    ],
    whoCanTake: [
      'Students, executives, and creatives wanting sustained caffeine-free mental focus',
      'Older adults supporting healthy everyday memory and cognitive sharpness',
      'Meditators and wellness practitioners valuing pure single-herb Brahmi',
    ],
    dosageGuide:
      'Take 1 capsule twice daily after meals with warm water or milk, or as recommended by a practitioner.',
    whoShouldAvoid: [
      'Pregnant or nursing women and children under 12 without medical advice',
      'Individuals with bradycardia (slow heart rate), thyroid conditions, or taking sedatives without physician review',
    ],
    pros: [
      'Strict heavy-metal screening ensures clean wetland-grown Bacopa safety',
      'Clinically backed ≥ 20% bacoside standardization',
      'Zero caffeine jitters or afternoon crashes',
    ],
    cons: [
      'Memory recall benefits typically require 6–12 weeks of steady daily supplementation',
      'Take after meals to prevent mild stomach discomfort',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-coq10-selenium-capsules',
    sku: 'TP-CAP-009',
    name: 'TATPURUSH Co-Enzyme Q10 with Selenium Capsules (60N)',
    shortName: 'CoQ10 + Selenium',
    cartName: 'TATPURUSH Co-Enzyme Q10 with Selenium Capsules (60N)',
    tagline: 'Bio-fermented CoQ10 paired with Selenium for heart muscle energy, cellular ATP & antioxidant vitality',
    format: 'Capsules',
    labelType: 'Nutraceutical',
    wellnessGoal: 'Heart & Metabolism',
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/TATPURUSH_CO-ENZYME_Q10_WITH_SELENIMUM_6cf7fef0.webp',
    imageAlt: 'TATPURUSH Co-Enzyme Q10 with Selenium Capsules 60N Nutraceutical Bottle',
    moq: '500 Bottles',
    hsCode: '2106.9099',
    shelfLife: '24 Months',
    botanicalName: 'Coenzyme Q10 (Ubiquinone) + Organic Selenium',
    standardization: 'Bio-Fermented Trans-Form CoQ10 + Elemental Selenium',
    packaging: '60N Sealed Capsules · Tamper-Evident HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'FSSAI', 'NABL COA'],
    overview:
      'Natural CoQ10 production declines steadily after age 30. TATPURUSH Co-Enzyme Q10 with Selenium Capsules pair bio-fermented CoQ10 with synergistic Selenium to fuel mitochondrial ATP energy inside high-demand heart muscles, protect cardiovascular lipids from oxidation, and revitalize everyday cellular stamina.',
    keyBenefits: [
      'Fuels cellular ATP energy production in heart muscle and active tissues',
      'Selenium activates glutathione peroxidase to amplify CoQ10 antioxidant defense',
      'Supports cardiovascular resilience, healthy aging, and daily stamina',
      'Ideal cofactor nutrition for adults over 35 seeking energetic vitality',
    ],
    ingredients: [
      {
        name: 'Co-Enzyme Q10 (Ubiquinone)',
        latinOrSpec: 'Natural Yeast-Fermented Trans-Isomer · USP Grade',
        role: 'Essential mitochondrial electron-carrier driving cellular energy and heart health',
      },
      {
        name: 'Selenium',
        latinOrSpec: 'Bioavailable L-Selenomethionine / Sodium Selenite',
        role: 'Key antioxidant trace mineral supporting thyroid, immunity, and CoQ10 recycling',
      },
    ],
    howItIsMade: [
      'Pure bio-fermented trans-isomer CoQ10 (identical to the body’s natural form) is assay-verified by HPLC.',
      'Uniformly micro-blended with exact microgram Selenium in light-protected WHO-GMP rooms.',
      'Encapsulated and sealed in opaque 60N HDPE bottles to prevent UV degradation.',
    ],
    whoCanTake: [
      'Adults aged 35+ supporting cardiovascular vigor and mitochondrial energy',
      'Active individuals and endurance athletes seeking faster cellular recovery',
      'Adults discussing CoQ10 replenishment alongside routine wellness checkups',
    ],
    dosageGuide:
      'Take 1 capsule once or twice daily with a fat-containing meal (breakfast or lunch) for maximum CoQ10 absorption.',
    whoShouldAvoid: [
      'Individuals taking prescription anticoagulants (e.g., warfarin) or blood-pressure drugs without physician oversight',
      'Pregnant or breastfeeding women unless advised by a doctor',
    ],
    pros: [
      'Clinically recognized CoQ10 + Selenium synergy outperforms standalone CoQ10',
      'Supports sustained cellular energy without caffeine or nervous stimulation',
      'High-value nutraceutical SKU for international pharmacy and wellness distributors',
    ],
    cons: [
      'Fat-soluble nutrient — must be taken with a meal for best bioavailability',
      'Avoid taking late at night as elevated cellular energy may keep light sleepers alert',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-curcumin-piperine-capsules',
    sku: 'TP-CAP-010',
    name: 'TATPURUSH Curcumin with Piperine Capsules (60N)',
    shortName: 'Curcumin + Piperine',
    cartName: 'TATPURUSH Curcumin with Piperine Capsules (60N)',
    tagline: '95% Curcuminoids activated with Black Pepper Piperine for maximum joint, inflammation & immune support',
    format: 'Capsules',
    labelType: 'Nutraceutical',
    wellnessGoal: 'Joint & Bone',
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/TATPURUSH_CURCUMIN_6a22d991.webp',
    imageAlt: 'TATPURUSH Curcumin with Piperine Capsules 60N Nutraceutical Bottle',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    shelfLife: '36 Months',
    botanicalName: 'Curcuma longa (95% Curcuminoids) & Piper nigrum (95% Piperine)',
    standardization: 'Curcuminoids ≥ 95% HPLC + Bio-Enhancing Piperine',
    packaging: '60N Plant HPMC Capsules · Tamper-Evident HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'AYUSH', 'Vegan HPMC'],
    featured: true,
    overview:
      'Standard turmeric powder contains only ~2–3% curcumin and absorbs poorly on its own. TATPURUSH Curcumin with Piperine Capsules deliver concentrated 95% standardized Curcuminoids paired with black pepper Piperine—boosting cellular bioavailability up to 20× for powerful joint comfort, healthy inflammatory balance, and antioxidant immunity.',
    keyBenefits: [
      '95% standardized Curcuminoids deliver potent daily anti-inflammatory support',
      'Black pepper Piperine dramatically unlocks gut absorption and bioavailability',
      'Supports flexible joints, post-workout recovery, and radiant skin wellness',
      '100% vegan HPMC capsules — zero yellow kitchen staining',
    ],
    ingredients: [
      {
        name: 'Curcumin 95% Extract',
        latinOrSpec: 'Curcuma longa · ≥ 95% Total Curcuminoids (HPLC)',
        role: 'Concentrated golden polyphenol supporting joint mobility and cellular defense',
      },
      {
        name: 'Black Pepper Extract (Piperine)',
        latinOrSpec: 'Piper nigrum · ≥ 95% Piperine',
        role: 'Natural thermogenic bio-enhancer multiplying curcumin absorption',
      },
    ],
    howItIsMade: [
      'High-curcumin Indian turmeric rhizomes are authenticated, extracted, and crystallized to ≥ 95% total curcuminoids.',
      'Screened for zero synthetic dyes (Metanil Yellow-free) and zero heavy metals by NABL labs.',
      'Precision-blended with 95% Piperine and filled into plant HPMC capsules in WHO-GMP suites.',
    ],
    whoCanTake: [
      'Adults seeking daily joint flexibility, athletic recovery, and healthy inflammation balance',
      'Wellness consumers desiring high-potency antioxidant and immune defense',
      'Export buyers targeting one of the fastest-growing global nutraceutical categories',
    ],
    dosageGuide:
      'Take 1 capsule twice daily immediately after meals with water, or as directed by a healthcare advisor.',
    whoShouldAvoid: [
      'Individuals with gallstones, bile duct obstruction, or taking blood-thinning medications without physician advice',
      'Pause intake 2 weeks before scheduled surgery; pregnant women should consult their doctor',
    ],
    pros: [
      '~30× more concentrated than culinary turmeric powder plus Piperine absorption boost',
      'HPLC-verified 95% purity with zero synthetic yellow adulterants',
      'Clean vegan HPMC capsule format accepted across global supplement markets',
    ],
    cons: [
      'May cause mild warming or stomach sensitivity if taken on an empty stomach',
      'Piperine can affect absorption of certain prescription medications — consult a doctor if medicated',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-glutathione-ala-capsules',
    sku: 'TP-CAP-011',
    name: 'TATPURUSH Glutathione with Alpha Lipoic Acid Capsules (60N)',
    shortName: 'Glutathione + ALA',
    cartName: 'TATPURUSH Glutathione with Alpha Lipoic Acid Capsules (60N)',
    tagline: 'Master antioxidant L-Glutathione regenerated by Alpha Lipoic Acid for radiant skin tone & cellular detox',
    format: 'Capsules',
    labelType: 'Nutraceutical',
    wellnessGoal: 'Skin, Hair & Beauty',
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/TATPURUSH_GLUTATHIONE_WITH_ALPHA_LIPOIC_ACID_CAPSULES_0b9b9d35.webp',
    imageAlt: 'TATPURUSH Glutathione with Alpha Lipoic Acid Capsules 60N Nutraceutical Bottle',
    moq: '500 Bottles',
    hsCode: '2106.9099',
    shelfLife: '24 Months',
    botanicalName: 'Reduced L-Glutathione + Alpha Lipoic Acid (ALA)',
    standardization: 'Bio-Fermented Reduced L-Glutathione + Universal Antioxidant ALA',
    packaging: '60N Sealed Plant Capsules · Tamper-Evident HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'FSSAI', 'NABL COA'],
    featured: true,
    overview:
      'Known as the body’s "Master Antioxidant," Reduced L-Glutathione defends cells from UV oxidative stress, supports even-toned luminous skin clarity, and powers hepatic detoxification. TATPURUSH pairs bio-fermented L-Glutathione with Alpha Lipoic Acid (ALA)—the universal water- and fat-soluble antioxidant that actively recycles glutathione back to its potent reduced state.',
    keyBenefits: [
      'Promotes even, luminous skin clarity and defends against photo-aging free radicals',
      'Alpha Lipoic Acid actively recycles oxidized glutathione and Vitamins C & E',
      'Supports Phase II liver detoxification and cellular antioxidant reserves',
      'Premium beauty-from-within nutraceutical with strong international retail demand',
    ],
    ingredients: [
      {
        name: 'Reduced L-Glutathione',
        latinOrSpec: 'Bio-Fermented Tripeptide (Glutamic Acid, Cysteine, Glycine)',
        role: 'Master intracellular antioxidant for luminous skin and cellular detoxification',
      },
      {
        name: 'Alpha Lipoic Acid (ALA)',
        latinOrSpec: 'Pharmaceutical Grade · Dual Water/Lipid-Soluble Antioxidant',
        role: 'Regenerates active glutathione levels and supports metabolic energy',
      },
    ],
    howItIsMade: [
      'High-purity fermented Reduced L-Glutathione and USP-grade ALA are verified for optical purity and assay potency.',
      'Processed in low-humidity, temperature-controlled WHO-GMP zones to protect glutathione in its active reduced form.',
      'Sealed in opaque 60N HDPE bottles with oxygen/moisture protection and full NABL COA.',
    ],
    whoCanTake: [
      'Adults seeking luminous, even-toned skin radiance and antioxidant aging support',
      'Urban residents exposed to high UV, smog, and oxidative lifestyle stress',
      'Wellness consumers supporting liver detox and intracellular glutathione levels',
    ],
    dosageGuide:
      'Take 1 capsule once or twice daily after a meal with water (pairing with Vitamin C further enhances results), or as advised by a dermatologist.',
    whoShouldAvoid: [
      'Pregnant or breastfeeding women and individuals under 18 years',
      'People undergoing chemotherapy or taking blood-sugar lowering drugs without physician clearance (ALA can mildly lower glucose)',
    ],
    pros: [
      'ALA synergy dramatically improves glutathione recycling compared to plain glutathione',
      'Dual benefit for both luminous skin aesthetics and internal hepatic detox',
      'High-margin, fast-moving beauty nutraceutical across Middle East, APAC, and EU markets',
    ],
    cons: [
      'Skin-luminosity benefits build gradually over 8–12 weeks alongside daily sunscreen use',
      'Always store tightly closed in a cool, dry place to preserve reduced glutathione potency',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
  {
    id: 'tp-giloy-capsules',
    sku: 'TP-CAP-012',
    name: 'TATPURUSH Giloy Capsules (60N)',
    shortName: 'Giloy Capsules',
    cartName: 'TATPURUSH Giloy Capsules (60N)',
    tagline: 'Ayurvedic Amrita (Tinospora cordifolia) stem extract for innate immunity, seasonal recovery & vitality',
    format: 'Capsules',
    labelType: 'Health Supplements',
    wellnessGoal: 'Immunity & Respiratory',
    packSize: '60N Bottle',
    packVariantLabel: '60N HDPE Bottle',
    imageUrl: '/assets/products/TATPURUSH_GILOY_CAPSULES_a711fe11.webp',
    imageAlt: 'TATPURUSH Giloy Capsules 60N Health Supplements Bottle',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    shelfLife: '36 Months',
    botanicalName: 'Tinospora cordifolia (Guduchi Stem Extract)',
    standardization: 'Bitters ≥ 3% (Gravimetric Assay)',
    packaging: '60N Plant HPMC Capsules · Tamper-Evident HDPE Bottle',
    certifications: ['WHO-GMP', 'ISO 22000', 'AYUSH', 'Vegan HPMC'],
    overview:
      'Celebrated in classical Ayurveda as Amrita ("root of immortality"), TATPURUSH Giloy Capsules deliver authenticated Tinospora cordifolia stem extract standardized to ≥ 3% natural bitters. Formulated to fortify innate immune vigilance, support comfortable seasonal transitions, and promote balanced metabolic and joint wellness.',
    keyBenefits: [
      'Strengthens innate immune cell responsiveness across seasonal weather changes',
      'Supports comfortable post-fatigue recovery and metabolic cleansing',
      'Helps maintain healthy inflammatory balance in joints and airways',
      'Botanically authenticated stem-only Tinospora cordifolia (strict species verification)',
    ],
    ingredients: [
      {
        name: 'Standardized Giloy Stem Extract',
        latinOrSpec: 'Tinospora cordifolia · ≥ 3% Natural Bitters',
        role: 'Primary immunomodulatory and adaptogenic Ayurvedic botanical',
      },
      {
        name: 'Pure Giloy Stem Powder',
        latinOrSpec: 'Tinospora cordifolia · Peeled Mature Stem',
        role: 'Retains natural starch (Giloy Satva) and synergistic alkaloids',
      },
    ],
    howItIsMade: [
      'Mature Tinospora cordifolia stems are strictly species-verified via HPTLC to guarantee authentic Guduchi.',
      'Aqueous extraction concentrates bitter tinosporosides cleanly without harsh solvents.',
      'Encapsulated in 100% plant HPMC shells under WHO-GMP norms and batch-verified for heavy-metal safety.',
    ],
    whoCanTake: [
      'Adults looking for reliable year-round immune reinforcement and seasonal protection',
      'Frequent travelers and professionals wanting gentle botanical vitality',
      'Individuals seeking bitter-free access to traditional Guduchi wellness',
    ],
    dosageGuide:
      'Take 1 capsule twice daily after meals with lukewarm water, or as advised by an Ayurvedic practitioner.',
    whoShouldAvoid: [
      'Individuals with autoimmune conditions (e.g., lupus, rheumatoid arthritis) or on immunosuppressant therapy without doctor approval',
      'Pregnant or nursing women and patients on blood-sugar lowering medications without monitoring',
    ],
    pros: [
      'Strict HPTLC species authentication guarantees genuine Tinospora cordifolia',
      'Zero bitter taste compared to Giloy juice or decoction',
      'Clean vegan HPMC capsule format ready for global private-label export',
    ],
    cons: [
      'Immune-stimulating herbs should be avoided or supervised in autoimmune conditions',
      'Recommended to cycle 8–10 weeks on with a short break for routine preventive use',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },

  // =========================================================================
  // HERBAL WELLNESS TEA (1 Official SKU — 25N Tea Bags Retail Box)
  // =========================================================================
  {
    id: 'tp-slimming-tea',
    sku: 'TP-TEA-001',
    name: 'TATPURUSH Slimming Tea (25N Tea Bags)',
    shortName: 'Slimming Tea (25N)',
    cartName: 'TATPURUSH Slimming Tea (25N Herbal Green Tea Box)',
    tagline: '100% organic Green Tea blended with metabolism-boosting natural herbs for gentle daily weight wellness',
    format: 'Herbal Tea',
    labelType: 'Herbal Tea',
    wellnessGoal: 'Heart & Metabolism',
    packSize: '25N Tea Bags',
    packVariantLabel: '25N Tea Bag Retail Box',
    imageUrl: '/assets/products/TATPURSH_SLIMMING_TEA_dbc726af.webp',
    imageAlt: 'TATPURUSH Slimming Tea 25N Organic Herbal Green Tea Retail Box',
    moq: '1,000 Boxes',
    hsCode: '0902.1020',
    shelfLife: '24 Months',
    botanicalName: 'Camellia sinensis (Organic Green Tea) + Ayurvedic Metabolic Herbs',
    standardization: 'EGCG Catechin-Rich Organic Green Tea + Thermogenic Herbal Blend',
    packaging: '25 Individually Wrapped Staple-Free Tea Bags · Foil-Sealed Retail Box',
    certifications: ['WHO-GMP', 'ISO 22000', 'FSSAI', 'Organic Leaf Base'],
    featured: true,
    overview:
      'TATPURUSH Slimming Tea is a tried-and-tested combination of selected natural Ayurvedic herbs blended with 100% organic green tea leaves. Thoughtfully crafted to stimulate healthy daily metabolism, support light post-meal digestion, and complement balanced calorie management and active weight-wellness goals—with a crisp, refreshing herbal aroma.',
    keyBenefits: [
      '100% organic green tea catechins (EGCG) support natural thermogenic metabolism',
      'Curated Ayurvedic botanicals aid light post-meal digestion and reduce bloating',
      'Refreshing zero-calorie hydration swap for sugary afternoon beverages',
      '25 convenient infusion bags sealed fresh in an export-ready retail carton',
    ],
    ingredients: [
      {
        name: '100% Organic Green Tea Leaves',
        latinOrSpec: 'Camellia sinensis · High-EGCG Whole-Cut Leaf',
        role: 'Delivers gentle natural catechins and antioxidants supporting metabolic rate',
      },
      {
        name: 'Garcinia & Digestive Spice Blend',
        latinOrSpec: 'Garcinia cambogia, Ginger, Cinnamon & Fennel Botanicals',
        role: 'Supports healthy lipid metabolism, post-meal comfort, and aromatic warmth',
      },
      {
        name: 'Cleansing Herbal Infusion Notes',
        latinOrSpec: 'Tulsi & Lemongrass Leaf Cut',
        role: 'Provides crisp, soothing flavor without artificial sweeteners or flavors',
      },
    ],
    howItIsMade: [
      'Organic green tea leaves and whole-cut Ayurvedic herbs are moisture-tested and screened for pesticide compliance.',
      'Gentle dry-cut blending preserves natural essential oils and crisp green-tea catechins without dust fines.',
      'Packed into food-grade unbleached filter tea bags inside an ISO 22000 hygienic facility.',
      'Sealed in 25N export-ready cartons with freshness overwrap and batch traceability.',
    ],
    whoCanTake: [
      'Adults seeking a gentle, natural daily tea ritual to support healthy weight and metabolism',
      'Office workers looking to replace sugary sodas or milky teas with crisp herbal hydration',
      'Fitness-minded consumers pairing thermogenic green tea with balanced meals and exercise',
    ],
    dosageGuide:
      'Steep 1 tea bag in 150–200ml freshly boiled hot water (85–90°C) for 3–5 minutes. Enjoy warm once or twice daily, preferably 30 minutes after breakfast or lunch.',
    whoShouldAvoid: [
      'Pregnant or nursing women and children under 16 years',
      'Individuals highly sensitive to natural green-tea caffeine (avoid drinking right before bedtime)',
      'People with active gastric ulcers should avoid drinking strong green tea on an empty stomach',
    ],
    pros: [
      'Crisp, enjoyable herbal taste with zero synthetic laxatives or artificial sweeteners',
      'Effortless 3-minute brew fits seamlessly into home or office routines',
      'High repeat-purchase retail appeal for supermarkets, spas, and export distributors',
    ],
    cons: [
      'Contains mild natural caffeine from organic green tea leaves',
      'Works best alongside balanced nutrition and regular physical activity',
    ],
    exportSpecs: STANDARD_EXPORT_SPECS,
  },
];

export const ALL_WELLNESS_GOALS: WellnessGoal[] = [
  'Immunity & Respiratory',
  'Liver & Detox',
  'Brain & Stress',
  'Joint & Bone',
  'Skin, Hair & Beauty',
  'Heart & Metabolism',
  'Daily Nutrition & Eye',
  "Women's Wellness",
];

export function getTatpurushProductById(id: string): TatpurushProduct | undefined {
  return TATPURUSH_WELLNESS_PRODUCTS.find((p) => p.id === id);
}
