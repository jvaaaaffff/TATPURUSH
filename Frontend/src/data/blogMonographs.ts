export type MonographCategory =
  | 'All'
  | 'Tablets'
  | 'Capsules'
  | 'Herbal Syrups'
  | 'Powders & Extracts'
  | 'Wellness & Oils';

export interface MonographIngredient {
  name: string;
  latinOrSpec: string;
  role: string;
}

export interface MedicineMonograph {
  id: string;
  name: string;
  cartName: string;
  moq: string;
  hsCode: string;
  category: Exclude<MonographCategory, 'All'>;
  benefitFocus: string;
  readTime: string;
  description: string;
  ingredients: MonographIngredient[];
  howItIsMade: string[];
  whoCanTake: string[];
  dosageGuide: string;
  whoShouldAvoid: string[];
  pros: string[];
  cons: string[];
}

export const MEDICINE_MONOGRAPHS: MedicineMonograph[] = [
  {
    id: 'tab-ashwagandha',
    name: 'Ashwagandha 500mg Tablets',
    cartName: 'Ashwagandha 500mg Tablets',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    category: 'Tablets',
    benefitFocus: 'Stress Resilience · Sleep · Vitality',
    readTime: '4 min guide',
    description:
      'A standardized adaptogenic Ayurvedic tablet formulated from mature Withania somnifera roots to help regulate cortisol response, support restful sleep architecture, and restore everyday physical stamina without stimulants.',
    ingredients: [
      {
        name: 'Standardized Ashwagandha Root Extract',
        latinOrSpec: 'Withania somnifera (≥ 5% Withanolides)',
        role: 'Primary adaptogen supporting stress modulation and endurance',
      },
      {
        name: 'Fine Ashwagandha Root Churna',
        latinOrSpec: 'Withania somnifera (Whole Root Base)',
        role: 'Provides full-spectrum synergistic alkaloids and phytosterols',
      },
      {
        name: 'Natural Plant Binders (Acacia Gum & MCC)',
        latinOrSpec: 'Pharmaceutical-grade excipients',
        role: 'Ensures uniform tablet compression and clean disintegration',
      },
    ],
    howItIsMade: [
      'Mature sun-dried roots harvested in Madhya Pradesh and Rajasthan are authenticated via HPTLC and washed to remove soil.',
      'Roots undergo aqueous-hydroalcoholic extraction at controlled low temperatures to preserve withanolide glycosides.',
      'Spray-dried extract is standardized to ≥ 5% withanolides, blended with natural binders, and granulated in a WHO-GMP fluid-bed processor.',
      'Granules are compressed into 500mg film-coated tablets, tested for disintegration (< 30 min) and heavy metals, and sealed in 60-count HDPE bottles.',
    ],
    whoCanTake: [
      'Working adults experiencing chronic daily stress, mental fatigue, or restlessness',
      'Athletes and active individuals seeking recovery, strength, and stamina support',
      'Adults looking for a non-habit-forming evening calm and sleep-quality tonic',
    ],
    dosageGuide:
      '1 tablet (500mg) once or twice daily after meals with warm water or warm milk, or as directed by a healthcare practitioner.',
    whoShouldAvoid: [
      'Pregnant or breastfeeding women (traditionally contraindicated during pregnancy)',
      'Individuals with hyperthyroidism or taking thyroid hormone replacement without physician oversight',
      'People with active autoimmune conditions or taking immunosuppressants or sedative medications',
    ],
    pros: [
      'Standardized 5% withanolide potency ensures consistent results across every bottle',
      'Non-stimulant adaptogen that supports calm daytime focus and deeper nighttime rest',
      'Clean film coating masks the naturally bitter earthy taste of raw ashwagandha root',
      'Backed by extensive human clinical research for stress and cortisol balance',
    ],
    cons: [
      'Adaptogenic benefits build gradually and typically require 3–6 weeks of steady use',
      'May cause mild drowsiness if taken in high doses during early morning hours',
      'Can cause mild stomach upset in sensitive users if taken on an empty stomach',
    ],
  },
  {
    id: 'tab-triphala',
    name: 'Triphala 750mg Tablets',
    cartName: 'Triphala 750mg Tablets',
    moq: '1,000 Packs',
    hsCode: '3004.9011',
    category: 'Tablets',
    benefitFocus: 'Digestive Regularity · Gentle Detox',
    readTime: '4 min guide',
    description:
      'The classical three-fruit Ayurvedic rasayana combining Amla, Bibhitaki, and Haritaki in equal proportions to promote smooth bowel motility, gut microbiome balance, and antioxidant cellular protection.',
    ingredients: [
      {
        name: 'Amla (Indian Gooseberry)',
        latinOrSpec: 'Emblica officinalis (Fruit Pericarp)',
        role: 'Rich in natural tannins and vitamin C; soothes the digestive tract lining',
      },
      {
        name: 'Haritaki',
        latinOrSpec: 'Terminalia chebula (Fruit Pericarp)',
        role: 'Supports healthy peristalsis and gentle overnight cleansing',
      },
      {
        name: 'Bibhitaki',
        latinOrSpec: 'Terminalia bellirica (Fruit Pericarp)',
        role: 'Aids metabolic balance and clears excess digestive mucus (Kapha)',
      },
    ],
    howItIsMade: [
      'Deseeded dried fruit pericarps of Amla, Haritaki, and Bibhitaki are inspected and tested for moisture and aflatoxins.',
      'Equal 1:1:1 ratios are micro-pulverized and partially extracted to achieve ≥ 40% natural tannin standardization.',
      'Wet granulation is performed using purified water without harsh synthetic laxatives or preservatives.',
      'Compressed into 750mg tablets and blister-packed into 10×10 moisture-barrier alu-alu export strips.',
    ],
    whoCanTake: [
      'Adults experiencing occasional constipation, sluggish digestion, or bloating',
      'Frequent travelers whose meal schedules disrupt bowel regularity',
      'Individuals seeking a gentle, non-habit-forming daily digestive antioxidant',
    ],
    dosageGuide:
      '1 to 2 tablets (750mg–1,500mg) at bedtime with lukewarm water, 2 hours after dinner.',
    whoShouldAvoid: [
      'Individuals with active diarrhea, acute IBS flare-ups, or severe dehydration',
      'Pregnant women (due to mild downward-moving aperient action)',
      'Children under 12 unless specifically recommended by a pediatrician',
    ],
    pros: [
      'Non-habit-forming gentle bowel regulator unlike harsh stimulant laxatives',
      'Alu-alu blister packaging protects moisture-sensitive fruit tannins during humid transit',
      'Provides prebiotic polyphenols alongside mild colon-cleansing action',
    ],
    cons: [
      'Higher doses may trigger loose stools or mild abdominal cramping in sensitive guts',
      '750mg tablet size is slightly larger than standard 500mg pills for swallowing',
      'Should be spaced 2 hours away from prescription oral medications to avoid absorption interference',
    ],
  },
  {
    id: 'tab-giloy-tulsi',
    name: 'Giloy & Tulsi Immunity Tablets',
    cartName: 'Giloy & Tulsi Tablets',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    category: 'Tablets',
    benefitFocus: 'Immune Defense · Seasonal Respiratory Care',
    readTime: '3 min guide',
    description:
      'A synergistic seasonal defense tablet pairing Tinospora cordifolia (Guduchi) stem extract with Holy Basil (Tulsi) leaf extract to support innate immune surveillance, respiratory comfort, and recovery.',
    ingredients: [
      {
        name: 'Giloy Stem Extract',
        latinOrSpec: 'Tinospora cordifolia (Bitters ≥ 3%)',
        role: 'Immunomodulator supporting macrophage activity and fever recovery',
      },
      {
        name: 'Rama & Krishna Tulsi Leaf Extract',
        latinOrSpec: 'Ocimum tenuiflorum (Ursolic Acid ≥ 2.5%)',
        role: 'Supports clear airways, respiratory resilience, and antioxidant defense',
      },
      {
        name: 'Black Pepper Bio-Enhancer (Trace)',
        latinOrSpec: 'Piper nigrum',
        role: 'Improves gastrointestinal bioavailability of herbal bitters',
      },
    ],
    howItIsMade: [
      'Fresh mature Giloy vines (specifically authenticated as Tinospora cordifolia, never T. crispa) and shade-dried Tulsi leaves are botanically verified.',
      'Stems and leaves undergo separate aqueous extractions to retain bitter glycosides and ursolic acid.',
      'Extracts are spray-dried, blended in cleanroom mixing vessels, and compressed into uncoated fast-release tablets.',
      'Every batch undergoes NABL heavy metal, microbial, and species-authentication COA testing.',
    ],
    whoCanTake: [
      'Adults looking for year-round seasonal immunity and upper-respiratory wellness',
      'Individuals exposed to urban air pollution, seasonal weather shifts, or frequent travel',
      'People recovering from seasonal fatigue who want gentle botanical replenishment',
    ],
    dosageGuide:
      '1 tablet twice daily after breakfast and dinner with warm water.',
    whoShouldAvoid: [
      'Individuals with autoimmune disorders (lupus, rheumatoid arthritis, MS) due to immune-stimulating properties',
      'People with pre-existing severe liver disease without hepatologist consultation',
      'Patients on blood-sugar lowering medications (monitor glucose, as Giloy may mildly lower blood sugar)',
    ],
    pros: [
      'Strictly species-verified Tinospora cordifolia eliminates safety risks of misidentified vines',
      'Combines systemic immunity (Giloy) with respiratory airway soothing (Tulsi)',
      'Free from artificial colors, sugar, and synthetic preservatives',
    ],
    cons: [
      'Uncoated herbal tablets have a noticeable bitter aroma upon opening the bottle',
      'Not suited for continuous high-dose use beyond 8–12 weeks without a short break',
      'May mildly lower blood glucose in diabetic patients taking insulin or sulfonylureas',
    ],
  },
  {
    id: 'tab-arjuna',
    name: 'Arjuna Bark 500mg Tablets',
    cartName: 'Arjuna Bark 500mg Tablets',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    category: 'Tablets',
    benefitFocus: 'Cardiovascular Wellness · Circulation',
    readTime: '4 min guide',
    description:
      'A classic Ayurvedic cardio-tonic formulated from sustainably harvested Terminalia arjuna stem bark standardized for polyphenols and arjunolic acid to support healthy vascular tone and myocardial endurance.',
    ingredients: [
      {
        name: 'Arjuna Stem Bark Extract',
        latinOrSpec: 'Terminalia arjuna (Polyphenols ≥ 25%)',
        role: 'Supports endothelial function, healthy lipid balance, and cardiac muscle tone',
      },
      {
        name: 'Whole Arjuna Bark Powder',
        latinOrSpec: 'Terminalia arjuna (Fine Mesh)',
        role: 'Preserves natural coenzyme-like saponins and trace minerals (calcium, magnesium)',
      },
    ],
    howItIsMade: [
      'Outer stem bark is sustainably harvested without harming the host tree and sun-cured in dust-free drying sheds.',
      'Hydro-aqueous extraction concentrates arjunolic acid, tannins, and flavonoids.',
      'Standardized extract is blended, compressed into 500mg film-coated tablets, and checked for dissolution and heavy metals.',
    ],
    whoCanTake: [
      'Adults over 35 seeking proactive cardiovascular and circulatory nourishment',
      'Individuals with high-stress lifestyles wanting antioxidant vascular protection',
      'People looking for traditional herbal heart-wellness support alongside diet and exercise',
    ],
    dosageGuide:
      '1 tablet twice daily after meals with lukewarm water.',
    whoShouldAvoid: [
      'Patients on prescription blood thinners (warfarin, clopidogrel) or anti-hypertensive drugs without doctor approval',
      'Individuals scheduled for surgery within 2 weeks',
      'Pregnant or nursing mothers',
    ],
    pros: [
      'Rich natural source of cardioprotective tannins, flavonoids, and triterpenoids',
      'Gentle daily wellness tonic with centuries of classical Ayurvedic documentation',
      'Sustainably sourced bark with verified polyphenol assay per export batch',
    ],
    cons: [
      'Must never replace prescribed cardiac or blood-pressure medications',
      'Can cause mild constipation or dry mouth in sensitive individuals due to high astringent tannins',
      'Requires monitoring if combined with anticoagulant or hypotensive therapies',
    ],
  },
  {
    id: 'cap-curcumin',
    name: 'Curcumin 95% + Piperine Capsules',
    cartName: 'Curcumin 95% + Piperine Capsules',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    category: 'Capsules',
    benefitFocus: 'Joint Comfort · Inflammation Response',
    readTime: '4 min guide',
    description:
      'High-potency vegan HPMC capsules combining 95% pure turmeric curcuminoids with standardized black pepper piperine to maximize absorption for joint mobility, post-exercise recovery, and cellular antioxidant protection.',
    ingredients: [
      {
        name: 'Turmeric Rhizome Extract (95% Curcuminoids)',
        latinOrSpec: 'Curcuma longa (HPLC Verified)',
        role: 'Primary anti-inflammatory and free-radical neutralizing botanical complex',
      },
      {
        name: 'Black Pepper Fruit Extract (95% Piperine)',
        latinOrSpec: 'Piper nigrum (5mg per capsule)',
        role: 'Enhances curcumin bioavailability by up to 20× via metabolic synergy',
      },
      {
        name: '100% Plant Cellulose Shell (HPMC)',
        latinOrSpec: 'Vegan, BSE/TSE-Free, Halal/Kosher',
        role: 'Fast-dissolving vegetarian capsule shell with zero animal gelatin',
      },
    ],
    howItIsMade: [
      'High-curcumin Alleppey and Erode turmeric rhizomes are cleaned, sliced, and solvent-extracted using food-grade ethyl acetate.',
      'Curcuminoids are crystallized and purified to ≥ 95% assay, with residual solvents verified strictly below ICH Q3C limits.',
      'Uniformly blended with 5mg Bio-Piperine per dose and encapsulated into size-0 vegetarian HPMC shells in humidity-controlled rooms.',
      'Packed in UV-protective matte amber bottles with food-grade desiccant canisters.',
    ],
    whoCanTake: [
      'Adults experiencing joint stiffness, age-related mobility discomfort, or exercise soreness',
      'Active professionals and athletes seeking antioxidant cellular defense',
      'Vegan and Halal/Kosher consumers requiring gelatin-free capsules',
    ],
    dosageGuide:
      '1 capsule twice daily with meals containing a small amount of healthy dietary fat for optimal absorption.',
    whoShouldAvoid: [
      'People with gallstones, bile duct obstruction, or active stomach ulcers',
      'Individuals taking blood thinners (anticoagulants/antiplatelets) without medical clearance',
      'Patients with iron deficiency anemia taking iron supplements (high curcumin can reduce iron uptake)',
    ],
    pros: [
      '95% curcuminoid standardization delivers ~30× the active potency of ordinary culinary turmeric powder',
      'Added piperine overcomes curcumin’s naturally poor intestinal absorption',
      '100% vegan HPMC capsules eliminate gelatin sourcing concerns across global markets',
    ],
    cons: [
      'Piperine can increase absorption of certain prescription drugs—check with a physician if on daily medications',
      'May cause mild heartburn or warmth if taken without food',
      'Deep yellow pigment easily stains fabrics if a capsule is opened',
    ],
  },
  {
    id: 'cap-brahmi',
    name: 'Brahmi & Bacopa Capsules',
    cartName: 'Brahmi & Bacopa Capsules',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    category: 'Capsules',
    benefitFocus: 'Memory · Focus · Cognitive Calm',
    readTime: '4 min guide',
    description:
      'A classic Ayurvedic Medhya Rasayana (nootropic) encapsulated in plant HPMC shells using Bacopa monnieri standardized to ≥ 20% bacosides to nourish memory retention, processing speed, and calm mental clarity.',
    ingredients: [
      {
        name: 'Standardized Bacopa Whole-Herb Extract',
        latinOrSpec: 'Bacopa monnieri (≥ 20% Bacosides by HPLC)',
        role: 'Supports synaptic communication, memory consolidation, and neuroprotection',
      },
      {
        name: 'Gotu Kola Leaf Extract (Synergistic)',
        latinOrSpec: 'Centella asiatica (Asiaticosides)',
        role: 'Complements cerebral microcirculation and calm alertness',
      },
      {
        name: 'Vegetarian HPMC Shell',
        latinOrSpec: 'Plant Cellulose Capsule',
        role: 'Clean, odor-masking vegan delivery',
      },
    ],
    howItIsMade: [
      'Because Bacopa grows in wetland soil, raw herb batches undergo mandatory pre-extraction heavy-metal screening (lead, arsenic, mercury, cadmium).',
      'Clean raw herb is extracted in purified hydro-alcoholic solvent and standardized to ≥ 20% bacosides A & B.',
      'Spray-dried powder is encapsulated into HPMC shells and verified for microbial and heavy-metal compliance.',
    ],
    whoCanTake: [
      'University students, researchers, and knowledge workers seeking sustained study focus',
      'Older adults aiming to support memory recall and healthy cognitive aging',
      'Individuals who want caffeine-free mental clarity without jitters',
    ],
    dosageGuide:
      '1 capsule twice daily after meals with water or warm milk.',
    whoShouldAvoid: [
      'Individuals with bradycardia (slow heart rate) or taking cholinergic/anticholinergic medications',
      'People with active thyroid hormone imbalance or stomach ulcers',
      'Pregnant or nursing women',
    ],
    pros: [
      'Caffeine-free cognitive support that promotes calm concentration without afternoon crashes',
      'Strict heavy-metal screening ensures safety for wetland-grown botanicals',
      'Clinically studied bacoside standardization for memory retention',
    ],
    cons: [
      'Cognitive and memory gains are cumulative, typically noticeable after 4–8 weeks of daily intake',
      'May cause mild digestive nausea or increased bowel frequency if taken on an empty stomach',
      'Can feel mildly sedating for a small percentage of users',
    ],
  },
  {
    id: 'cap-livcare',
    name: 'LivCare Kutki Detox Capsules',
    cartName: 'LivCare Kutki Detox Capsules',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    category: 'Capsules',
    benefitFocus: 'Liver Detox · Bile Flow · Metabolic Health',
    readTime: '4 min guide',
    description:
      'A targeted hepatoprotective formulation combining sustainably cultivated Himalayan Kutki with Bhumi Amla (Phyllanthus niruri) to support healthy liver enzyme balance, natural bile flow, and metabolic detoxification.',
    ingredients: [
      {
        name: 'Cultivated Kutki Rhizome Extract',
        latinOrSpec: 'Picrorhiza kurroa (Kutkin ≥ 4% · CITES Compliant)',
        role: 'Potent hepatoprotective bitter supporting liver cell regeneration and bile secretion',
      },
      {
        name: 'Bhumi Amla Whole Plant Extract',
        latinOrSpec: 'Phyllanthus niruri (Phyllanthin ≥ 2%)',
        role: 'Supports hepatic antioxidant defense and healthy liver enzyme markers',
      },
      {
        name: 'Kalmegh Extract',
        latinOrSpec: 'Andrographis paniculata (Andrographolides)',
        role: 'Reinforces liver detoxification pathways and digestive metabolism',
      },
    ],
    howItIsMade: [
      'Kutki rhizomes are sourced strictly from legal, NMPB-documented Himalayan cultivation sites (with LPC/CITES compliance for export).',
      'Individual extracts of Kutki, Bhumi Amla, and Kalmegh are standardized for active bitter glycosides.',
      'Blended in precise clinical ratios and filled into vegan HPMC capsules to bypass the intense bitterness of Kutki.',
    ],
    whoCanTake: [
      'Adults seeking dietary liver wellness support after rich diets or lifestyle stress',
      'Individuals looking to support healthy fat metabolism and natural bile digestion',
      'Health-conscious consumers doing seasonal gentle hepatic maintenance',
    ],
    dosageGuide:
      '1 capsule twice daily 20–30 minutes after meals with lukewarm water.',
    whoShouldAvoid: [
      'Patients with severe liver cirrhosis, acute hepatitis, or gallstone obstruction (seek specialist medical care)',
      'Individuals with autoimmune disorders or pregnant/breastfeeding women',
      'People with chronic diarrhea (bitter choleretics can loosen stools)',
    ],
    pros: [
      'Encapsulated format completely masks Kutki’s famously intense bitterness',
      'Uses legally cultivated, export-traceable Kutki rather than unsustainable wild stock',
      'Multi-herb synergy supports both liver cell defense and healthy bile flow',
    ],
    cons: [
      'Not a substitute for medical diagnosis or treatment of clinical liver disease',
      'May cause loose stools or mild cramping during the first few days of use',
      'Requires CITES/Legal Procurement documentation when exported as raw herb (finished export capsules are streamlined)',
    ],
  },
  {
    id: 'cap-shilajit',
    name: 'Pure Shilajit 500mg Capsules',
    cartName: 'Pure Shilajit 500mg Capsules',
    moq: '500 Bottles',
    hsCode: '3004.9011',
    category: 'Capsules',
    benefitFocus: 'Cellular Energy · Mitochondrial Stamina · Trace Minerals',
    readTime: '5 min guide',
    description:
      'Purified Himalayan Asphaltum punjabianum standardized to ≥ 20% fulvic acid and naturally occurring ionic trace minerals, delivered in convenient vegan capsules for daily vitality, altitude endurance, and cellular nutrient transport.',
    ingredients: [
      {
        name: 'Purified Himalayan Shilajit Extract',
        latinOrSpec: 'Asphaltum punjabianum (Fulvic Acid ≥ 20% · Humic Acid ≥ 5%)',
        role: 'Rich in dibenzo-alpha-pyrones and 80+ ionic trace minerals supporting ATP energy',
      },
      {
        name: 'Triphala Kwath (Purification Medium)',
        latinOrSpec: 'Classical Shodhana Process',
        role: 'Used during traditional purification to remove raw rock impurities',
      },
      {
        name: 'Vegan HPMC Shell',
        latinOrSpec: 'Moisture-Sealed Plant Cellulose',
        role: 'Mess-free alternative to sticky resin with precise 500mg dosing',
      },
    ],
    howItIsMade: [
      'Raw mineral-rich Shilajit exudate is collected from high-altitude Himalayan rock strata above 12,000 ft.',
      'Purified using multi-stage hot aqueous filtration and classical Triphala Shodhana to remove sand, rock debris, and heavy metals.',
      'Concentrated and vacuum-dried into a free-flowing extract standardized to ≥ 20% fulvic acid.',
      'Every lot undergoes mandatory ICP-MS heavy-metal verification (USP/EP compliant) before encapsulation into amber glass/HDPE bottles.',
    ],
    whoCanTake: [
      'Adult men and women seeking sustained natural energy, stamina, and recovery',
      'Active athletes and endurance enthusiasts looking for mineral replenishment',
      'Professionals wanting convenient daily Shilajit without measuring sticky resin',
    ],
    dosageGuide:
      '1 capsule (500mg) once or twice daily with warm water or warm milk after breakfast.',
    whoShouldAvoid: [
      'Individuals with hemochromatosis (excess iron storage) or active gout / elevated uric acid',
      'Patients with sickle cell anemia, thalassemia, or uncontrolled hypertension',
      'Pregnant or lactating women and children under 18',
    ],
    pros: [
      'Guaranteed ≥ 20% fulvic acid assay with strict ICP-MS heavy-metal safety reports',
      'No bitter smoky tar taste or sticky spoon cleanup compared to raw resin jars',
      'Precise 500mg standardized dosing ideal for international retail shelves',
    ],
    cons: [
      'Purists sometimes prefer dissolving raw resin directly in warm milk',
      'Naturally hygroscopic extract—bottle cap must be kept tightly sealed in humid climates',
      'Taking late at night may feel too energizing for light sleepers',
    ],
  },
  {
    id: 'liq-tulsi-syrup',
    name: 'Tulsi & Ginger Herbal Syrup',
    cartName: 'Tulsi & Ginger Herbal Syrup',
    moq: '1,000 Bottles',
    hsCode: '3004.9019',
    category: 'Herbal Syrups',
    benefitFocus: 'Throat Soothing · Respiratory Comfort · Sugar-Free',
    readTime: '3 min guide',
    description:
      'A soothing, non-drowsy, sugar-free Ayurvedic respiratory tonic crafted from concentrated Tulsi, Ginger, Vasaka, and Licorice decoctions in UV-safe amber PET bottles with graduated measuring caps.',
    ingredients: [
      {
        name: 'Holy Basil (Tulsi) Extract',
        latinOrSpec: 'Ocimum tenuiflorum',
        role: 'Soothes irritated throat mucosa and supports seasonal respiratory immunity',
      },
      {
        name: 'Dry Ginger (Sunthi) Extract',
        latinOrSpec: 'Zingiber officinale',
        role: 'Provides gentle warming action to help clear phlegm and congestion',
      },
      {
        name: 'Vasaka & Mulethi (Licorice) Decoction',
        latinOrSpec: 'Adhatoda vasica & Glycyrrhiza glabra',
        role: 'Classical Ayurvedic expectorant and demulcent throat-coating herbs',
      },
      {
        name: 'Sugar-Free Sorbitol / Stevia Base',
        latinOrSpec: 'Diabetic-friendly, Alcohol-free',
        role: 'Delivers pleasant palatability without refined sucrose',
      },
    ],
    howItIsMade: [
      'Authenticated dried herbs are steeped and simmered in stainless-steel jacketed extractors to prepare a 10:1 aqueous Kwath (decoction).',
      'Decoction is clarified through micron filters, blended into an alcohol-free, sugar-free base with natural mint menthol.',
      'Filled on automated WHO-GMP liquid bottling lines into 200ml amber PET bottles with tamper-evident induction seals and measuring caps.',
    ],
    whoCanTake: [
      'Adults and older children seeking non-drowsy throat and bronchial comfort',
      'Calorie-conscious or sugar-watching individuals needing a sucrose-free herbal tonic',
      'Singers, teachers, and travelers exposed to dry cabin air or seasonal pollutants',
    ],
    dosageGuide:
      '10ml (2 teaspoons) twice or thrice daily with lukewarm water. Shake well before use.',
    whoShouldAvoid: [
      'Individuals with uncontrolled severe hypertension (due to trace licorice content in large frequent doses)',
      'People allergic to Lamiaceae herbs or mint menthol',
      'Children under 5 without pediatric guidance',
    ],
    pros: [
      '100% sugar-free and alcohol-free—compliant with GCC Halal and diabetic-friendly standards',
      'Non-drowsy botanical formula safe for daytime work and driving',
      'Fast throat-coating relief compared to solid tablets',
    ],
    cons: [
      'Shorter shelf life (24 months) and higher air-freight weight compared to capsules',
      'Warm spicy ginger-mint flavor may feel strong to very young children',
      'Must be consumed within 45–60 days once seal is opened',
    ],
  },
  {
    id: 'liq-moringa-churna',
    name: 'Moringa & Triphala Churna',
    cartName: 'Moringa & Triphala Churna',
    moq: '250 kg',
    hsCode: '1211.9099',
    category: 'Powders & Extracts',
    benefitFocus: 'Daily Greens · Gut & Micronutrient Nourishment',
    readTime: '3 min guide',
    description:
      'A vibrant 100-mesh micro-pulverized botanical powder uniting nutrient-dense shade-dried Moringa oleifera leaf with digestive Triphala fruits in foil-lined barrier pouches for smoothies, teas, or warm-water infusions.',
    ingredients: [
      {
        name: 'Organic Moringa Leaf Powder',
        latinOrSpec: 'Moringa oleifera (Shade-Dried, 100 Mesh)',
        role: 'Plant protein, iron, calcium, chlorophyll, and antioxidant polyphenols',
      },
      {
        name: 'Triphala Fruit Blend',
        latinOrSpec: 'Amla, Haritaki & Bibhitaki',
        role: 'Enhances digestion, nutrient assimilation, and gentle gut regularity',
      },
    ],
    howItIsMade: [
      'Fresh organic Moringa leaves are harvested at dawn, washed in ozonated water, and shade-dried below 45°C to lock in bright green chlorophyll.',
      'Dried leaves and deseeded Triphala fruits are cryo-milled to ultra-fine 100-mesh powder with moisture strictly < 6%.',
      'Steam-sterilized (ETO-free) to meet EU/US microbial limits and nitrogen-flushed into barrier standup pouches.',
    ],
    whoCanTake: [
      'Vegetarians, vegans, and busy adults looking for daily plant-based micronutrients',
      'Smoothie and functional-beverage enthusiasts seeking clean botanical greens',
      'Adults wanting combined green nutrition and mild digestive balance',
    ],
    dosageGuide:
      '1 level teaspoon (3g–5g) mixed into warm water, lemon juice, or morning smoothies once daily.',
    whoShouldAvoid: [
      'Pregnant women (avoid Moringa root/bark; consult a physician regarding Triphala blends)',
      'Individuals with chronic loose stools or taking blood-thinning medications (high vitamin K in green leaves)',
    ],
    pros: [
      'ETO-free steam sterilization retains fresh green color and meets EU/US organic standards',
      'Versatile culinary format—blends cleanly into water, smoothies, or herbal infusions',
      'Zero fillers, binders, or capsule shells—100% pure whole-plant botanicals',
    ],
    cons: [
      'Earthy, slightly astringent herbal taste compared to swallowed capsules',
      'Must be resealed tightly after every scoop to prevent clumping from air humidity',
    ],
  },
  {
    id: 'liq-neem-amla',
    name: 'Neem & Amla Bulk Extracts',
    cartName: 'Neem & Amla Bulk Extracts',
    moq: '100 kg',
    hsCode: '1302.1990',
    category: 'Powders & Extracts',
    benefitFocus: 'Skin Clarity · Blood Purifying · Contract Manufacturing',
    readTime: '4 min guide',
    description:
      'Industrial spray-dried standardized extracts of Azadirachta indica leaf and Emblica officinalis fruit supplied in 25kg HDPE-lined fiber drums for global nutraceutical, cosmeceutical, and tablet/capsule formulators.',
    ingredients: [
      {
        name: 'Standardized Neem Leaf Extract',
        latinOrSpec: 'Azadirachta indica (Bitters ≥ 5%)',
        role: 'Traditional blood-purifying, antimicrobial, and skin-clarifying botanical',
      },
      {
        name: 'Standardized Amla Fruit Extract',
        latinOrSpec: 'Emblica officinalis (Tannins ≥ 30% & Natural Vitamin C)',
        role: 'Potent collagen-supporting antioxidant and skin-radiance rasayana',
      },
    ],
    howItIsMade: [
      'Authenticated Neem leaves and fresh Amla fruits undergo counter-current aqueous extraction in closed stainless reactors.',
      'Liquid extract is concentrated under vacuum evaporation and atomized in sanitary spray-dryers for uniform bulk density (0.45–0.65 g/ml).',
      'Double-bagged in food-grade LDPE liners inside 25kg export fiber drums with complete COA, MSDS, and Phytosanitary/Origin docs.',
    ],
    whoCanTake: [
      'Formulated for B2B nutraceutical brands manufacturing skin-health, detox, and immunity capsules/tablets',
      'Cosmeceutical manufacturers crafting herbal face masks, cleansers, and scalp serums',
      'End consumers (once formulated at 250–500mg/day) seeking blemish-free skin and antioxidant wellness',
    ],
    dosageGuide:
      'B2B Formulation Inclusion: Typically 250mg–500mg per finished capsule/tablet serving, or 0.5%–2% in topical cosmetic bases.',
    whoShouldAvoid: [
      'Raw bulk extracts are not intended for unmeasured direct spoon consumption by consumers',
      'Neem formulations should be avoided by couples actively trying to conceive, pregnant women, and infants',
    ],
    pros: [
      'High-concentration spray-dried powder flows smoothly on high-speed rotary tablet presses and capsule fillers',
      '36-month stability in sealed 25kg export fiber drums with full batch traceability',
      'Dual suitability for both ingestible supplements and botanical skincare lines',
    ],
    cons: [
      'High minimum order quantity (100 kg) designed for wholesale and contract manufacturers',
      'Neem extract carries an intensely bitter flavor requiring encapsulation or film coating for oral products',
    ],
  },
  {
    id: 'hw-arthro-him',
    name: 'Arthro Him Joint Care Syrup',
    cartName: 'Arthro Him Joint Care Syrup (Tatpurush Health & Wellness)',
    moq: '500 Bottles',
    hsCode: '3004.9019',
    category: 'Herbal Syrups',
    benefitFocus: 'Joint Mobility · Muscle & Cartilage Comfort',
    readTime: '4 min guide',
    description:
      'A signature Tatpurush Health & Wellness Ayurvedic liquid formulation designed to soothe stiff joints, support morning flexibility, and nourish musculoskeletal comfort using Shallaki, Nirgundi, and Guggulu extracts.',
    ingredients: [
      {
        name: 'Shallaki (Boswellia) Resin Extract',
        latinOrSpec: 'Boswellia serrata (Boswellic Acids)',
        role: 'Supports healthy joint inflammatory response and cartilage cushioning',
      },
      {
        name: 'Nirgundi & Rasna Leaf Decoction',
        latinOrSpec: 'Vitex negundo & Pluchea lanceolata',
        role: 'Classical Vata-pacifying herbs for joint aches and muscular stiffness',
      },
      {
        name: 'Shuddha Guggulu & Dry Ginger',
        latinOrSpec: 'Commiphora wightii & Zingiber officinale',
        role: 'Promotes peripheral circulation around joints and eases morning rigidity',
      },
    ],
    howItIsMade: [
      'Purified Guggulu resin (Shuddha Guggulu) is processed alongside freshly prepared decoctions of Nirgundi, Rasna, and Shallaki.',
      'Homogenized in WHO-GMP stainless-steel blending tanks to keep resinous extracts evenly suspended.',
      'Microbiologically tested and filled into 200ml amber bottles with dosage cups.',
    ],
    whoCanTake: [
      'Older adults experiencing age-related knee, hip, shoulder, or finger stiffness',
      'Physically active workers and athletes recovering from repetitive joint strain',
      'Individuals who prefer liquid joint tonics over swallowing multiple large tablets',
    ],
    dosageGuide:
      '10ml to 15ml twice daily after meals with equal quantity of lukewarm water.',
    whoShouldAvoid: [
      'Pregnant or lactating women (Guggulu is contraindicated during pregnancy)',
      'Individuals with severe gastric acidity or taking prescription anticoagulants without physician advice',
    ],
    pros: [
      'Liquid decoction allows faster absorption than compressed tablets for elderly users',
      'Combines Boswellia, Nirgundi, and Guggulu for multi-pathway joint support',
      'Gentle on the stomach lining compared to frequent synthetic NSAID painkillers',
    ],
    cons: [
      'Herbal resinous notes give a distinct traditional Ayurvedic taste',
      'Consistent 4–6 week regimen is recommended for chronic joint comfort',
      'Must be shaken thoroughly before every pour due to natural botanical extracts',
    ],
  },
  {
    id: 'hw-digesto-him',
    name: 'Digesto Him Digestive Syrup',
    cartName: 'Digesto Him Digestive Syrup (Tatpurush Health & Wellness)',
    moq: '500 Bottles',
    hsCode: '3004.9019',
    category: 'Herbal Syrups',
    benefitFocus: 'Appetite · Bloating Relief · Digestive Fire (Agni)',
    readTime: '3 min guide',
    description:
      'A gentle Tatpurush Health & Wellness carminative syrup crafted with Ajwain, Jeera, Saunf, and Hing to relieve post-meal heaviness, gas, indigestion, and sluggish appetite naturally.',
    ingredients: [
      {
        name: 'Ajwain (Carom Seed) & Jeera (Cumin)',
        latinOrSpec: 'Trachyspermum ammi & Cuminum cyminum',
        role: 'Stimulates natural digestive enzymes and rapidly eases trapped gas',
      },
      {
        name: 'Saunf (Fennel) & Pudina (Mint)',
        latinOrSpec: 'Foeniculum vulgare & Mentha arvensis',
        role: 'Relaxes intestinal spasms and cools post-meal gastric discomfort',
      },
      {
        name: 'Chitrak & Pippali',
        latinOrSpec: 'Plumbago zeylanica & Piper longum',
        role: 'Kindles healthy digestive metabolism (Agni) and nutrient uptake',
      },
    ],
    howItIsMade: [
      'Aromatic carminative seeds are crushed immediately before hydro-distillation and aqueous extraction to retain volatile essential oils (thymol, anethole).',
      'Combined with purified herbal decoctions in closed vessels to prevent aroma loss.',
      'Filtered, quality-verified, and bottled in 200ml hygienic export packaging.',
    ],
    whoCanTake: [
      'Adults experiencing post-meal bloating, flatulence, or heavy fullness',
      'Convalescing individuals or elderly adults with reduced natural appetite',
      'People with irregular dining schedules or travel-related indigestion',
    ],
    dosageGuide:
      '10ml (2 teaspoons) twice daily immediately after lunch and dinner.',
    whoShouldAvoid: [
      'Individuals with active peptic/duodenal ulcers or severe GERD acid reflux (warming spices may aggravate ulcers)',
      'Infants and children under 6 without medical dosing guidance',
    ],
    pros: [
      'Rapid carminative comfort within 20–30 minutes after heavy meals',
      'Pleasant fennel-mint herbal flavor that is easy to take daily',
      'Supports natural enzyme secretion instead of suppressing stomach acid',
    ],
    cons: [
      'Not intended for acute acid reflux or ulcer pain',
      'Liquid bottle format is less portable than pocket blister tablets',
    ],
  },
  {
    id: 'hw-livhim',
    name: 'Livhim Hepatic Care Syrup',
    cartName: 'Livhim Hepatic Care Syrup (Tatpurush Health & Wellness)',
    moq: '500 Bottles',
    hsCode: '3004.9019',
    category: 'Herbal Syrups',
    benefitFocus: 'Liver Wellness · Appetite · Metabolic Recovery',
    readTime: '4 min guide',
    description:
      'A balanced Tatpurush Health & Wellness botanical liver tonic formulated with Bhumi Amla, Punarnava, Kasni, and Bhringraj to nourish liver function, support healthy digestion, and assist metabolic balance.',
    ingredients: [
      {
        name: 'Bhumi Amla & Bhringraj',
        latinOrSpec: 'Phyllanthus niruri & Eclipta alba',
        role: 'Classical Ayurvedic hepatic protectants supporting liver tissue vitality',
      },
      {
        name: 'Kasni (Chicory) & Punarnava',
        latinOrSpec: 'Cichorium intybus & Boerhavia diffusa',
        role: 'Aids fluid balance, mild hepatic detoxification, and healthy bile flow',
      },
      {
        name: 'Kalmegh & Rohitaka',
        latinOrSpec: 'Andrographis paniculata & Tecomella undulata',
        role: 'Supports optimal liver enzyme profiles and fat digestion',
      },
    ],
    howItIsMade: [
      'Whole-herb aerial parts and roots are authenticated, cleaned, and extracted via controlled multi-stage boiling (Kwath Vidhi).',
      'Filtered and standardized for soluble extractive value and pH stability.',
      'Filled in tamper-evident amber bottles with batch microbial and heavy-metal COA clearance.',
    ],
    whoCanTake: [
      'Adults wanting gentle daily liver nourishment alongside a balanced diet',
      'Individuals experiencing sluggish fat digestion or mild appetite loss',
      'People preferring a mild liquid hepatic tonic over concentrated Kutki capsules',
    ],
    dosageGuide:
      '10ml twice daily after meals with water for 4–8 weeks, or as advised by a healthcare professional.',
    whoShouldAvoid: [
      'Patients with diagnosed acute viral hepatitis, jaundice, or cirrhosis without physician supervision',
      'Pregnant or nursing women',
    ],
    pros: [
      'Gentle multi-herb liquid synergy suitable for broader adult wellness use',
      'Supports both liver detoxification and healthy everyday appetite',
      'Free from synthetic dyes and harsh chemical preservatives',
    ],
    cons: [
      'Must be paired with clean diet and reduced alcohol intake for meaningful liver benefits',
      'Mildly bitter-sweet herbal aftertaste typical of liver tonics',
    ],
  },
  {
    id: 'hw-irrohim',
    name: 'Irrohim Herbal Iron & Vitality Tonic',
    cartName: 'Irrohim Herbal Iron & Vitality Tonic (Tatpurush Health & Wellness)',
    moq: '500 Bottles',
    hsCode: '3004.9019',
    category: 'Herbal Syrups',
    benefitFocus: 'Hemoglobin Support · Energy · Gentle Iron Assimilation',
    readTime: '3 min guide',
    description:
      'A gentle Tatpurush Health & Wellness hematinic tonic blending Punarnava, Draksha (black grapes), Amla, and bio-available herbal iron cofactors to help combat tiredness without the constipation common to synthetic iron salts.',
    ingredients: [
      {
        name: 'Amla (Natural Vitamin C Matrix)',
        latinOrSpec: 'Emblica officinalis',
        role: 'Enhances natural intestinal iron absorption',
      },
      {
        name: 'Draksha (Black Raisin) & Dates Extract',
        latinOrSpec: 'Vitis vinifera & Phoenix dactylifera',
        role: 'Nourishing botanicals supplying trace iron, folate cofactors, and energy',
      },
      {
        name: 'Punarnava & Ashwagandha',
        latinOrSpec: 'Boerhavia diffusa & Withania somnifera',
        role: 'Supports healthy blood-building vitality and reduces fatigue',
      },
    ],
    howItIsMade: [
      'Fruit extracts of Draksha and Amla are gently macerated and combined with Punarnava and Ashwagandha decoctions.',
      'Standardized for elemental iron compatibility, pH stability, and smooth palatability without metallic aftertaste.',
      'Bottled in light-shielded 200ml amber bottles under WHO-GMP hygiene protocols.',
    ],
    whoCanTake: [
      'Adult women and men experiencing low energy or mild nutritional iron deficiency',
      'Vegetarians seeking plant-supported iron assimilation with natural vitamin C',
      'Individuals recovering from seasonal weakness who struggle with harsh iron pills',
    ],
    dosageGuide:
      '10ml twice daily after meals; avoid taking simultaneously with tea, coffee, or high-calcium dairy.',
    whoShouldAvoid: [
      'Individuals with iron-overload conditions (hemochromatosis, hemosiderosis)',
      'Patients with severe clinical anemia requiring prescription hematologist care',
    ],
    pros: [
      'Far gentler on the stomach with lower risk of constipation than ferrous sulfate pills',
      'Natural Amla vitamin C boosts iron uptake seamlessly',
      'Pleasant fruity-herbal flavor profile without strong metallic aftertaste',
    ],
    cons: [
      'Severe clinical anemia still requires physician-monitored therapeutic dosing',
      'Can mildly darken stool color (harmless normal effect of iron tonics)',
    ],
  },
  {
    id: 'hw-prishipro',
    name: 'Prishipro Botanical Wellness Protein Powder',
    cartName: 'Prishipro Wellness Protein Powder (Tatpurush Health & Wellness)',
    moq: '250 Jars',
    hsCode: '2106.9099',
    category: 'Powders & Extracts',
    benefitFocus: 'Daily Protein · Muscle Recovery · Herbal Micronutrients',
    readTime: '4 min guide',
    description:
      'A Tatpurush Health & Wellness nutritional protein blend combining high-digestibility dairy/soy protein concentrates with Ashwagandha, Shatavari, and natural digestive enzymes for complete family and active-adult nourishment.',
    ingredients: [
      {
        name: 'Whey & Soy Protein Concentrate Blend',
        latinOrSpec: 'Complete Essential Amino Acid Profile',
        role: 'Supports lean muscle repair, satiety, and daily protein adequacy',
      },
      {
        name: 'Ashwagandha & Shatavari Extracts',
        latinOrSpec: 'Withania somnifera & Asparagus racemosus',
        role: 'Ayurvedic revitalizers supporting physical stamina and recovery',
      },
      {
        name: 'Cardamom & Natural Digestive Cofactors',
        latinOrSpec: 'Elettaria cardamomum & Papain',
        role: 'Prevents protein heaviness and supports smooth absorption',
      },
    ],
    howItIsMade: [
      'Certified food-grade protein concentrates are dry-blended with spray-dried Ayurvedic herbal extracts in stainless ribbon blenders.',
      'Tested under ISO 22000 / HACCP protocols for protein assay, microbial safety, and absence of banned adulterants.',
      'Filled into induction-sealed 500g / 1kg food-grade HDPE jars with measuring scoops.',
    ],
    whoCanTake: [
      'Adults with protein-light vegetarian diets needing convenient daily protein support',
      'Fitness enthusiasts, seniors maintaining muscle mass, and busy professionals',
      'Individuals recovering from physical exhaustion or nutritional gaps',
    ],
    dosageGuide:
      'Mix 1 level scoop (30g) into 200ml warm milk, almond milk, or water once daily after exercise or with breakfast.',
    whoShouldAvoid: [
      'Individuals with milk/whey or soy protein allergies (check allergen panel carefully)',
      'Patients with chronic kidney disease on medically restricted protein diets',
    ],
    pros: [
      'Bridges everyday protein gaps while delivering adaptogenic Ayurvedic vitality herbs',
      'Cardamom and digestive cofactors minimize bloating common in plain protein shakes',
      'Available for private-label retail jars under FSSAI & ISO 22000 certification',
    ],
    cons: [
      'Contains dairy (whey) and soy allergens—not suitable for strict vegan or dairy-allergic buyers',
      'Requires thorough shaking or blending in warm/room-temperature liquid to avoid clumps',
    ],
  },
  {
    id: 'hw-herbal-hair-oil',
    name: 'Bhringraj & Amla Herbal Hair Oil',
    cartName: 'Bhringraj & Amla Herbal Hair Oil (Tatpurush Health & Wellness)',
    moq: '500 Bottles',
    hsCode: '3305.9019',
    category: 'Wellness & Oils',
    benefitFocus: 'Scalp Nourishment · Root Strength · Lustrous Hair',
    readTime: '3 min guide',
    description:
      'A slow-infused Tatpurush Health & Wellness Ayurvedic Taila prepared via traditional Taila Paka Vidhi with Bhringraj, Amla, Brahmi, and Hibiscus in cold-pressed sesame and coconut oils for deep scalp conditioning.',
    ingredients: [
      {
        name: 'Bhringraj (King of Hair Herbs)',
        latinOrSpec: 'Eclipta alba',
        role: 'Nourishes hair follicles and supports thicker, resilient hair strands',
      },
      {
        name: 'Amla & Brahmi Leaf',
        latinOrSpec: 'Emblica officinalis & Bacopa monnieri',
        role: 'Cools the scalp, adds natural shine, and reduces dry breakage',
      },
      {
        name: 'Cold-Pressed Sesame & Coconut Oil Base',
        latinOrSpec: 'Sesamum indicum & Cocos nucifera (Mineral-Oil Free)',
        role: 'Penetrates hair shafts cleanly without silicone or liquid paraffin buildup',
      },
    ],
    howItIsMade: [
      'Fresh herbal paste (Kalka) and aqueous decoction (Kwath) of Bhringraj, Amla, and Brahmi are slowly simmered with cold-pressed sesame and coconut oils (Taila Paka Vidhi).',
      'Slow heating evaporates all water until lipid-soluble phytonutrients infuse completely into the oil.',
      'Cooled, fine-filtered through cloth and micron cartridges, and bottled in 200ml amber PET/glass bottles with flip-top applicators.',
    ],
    whoCanTake: [
      'Men and women with dry scalp, brittle strands, or seasonal hair thinning',
      'Consumers seeking 100% mineral-oil-free, paraben-free natural hair conditioning',
      'Anyone practicing relaxing weekly Ayurvedic Champi scalp massage',
    ],
    dosageGuide:
      'External use only. Warm 1–2 teaspoons between palms, massage gently into the scalp for 5 minutes, leave for 1–2 hours or overnight, and wash with a mild herbal shampoo.',
    whoShouldAvoid: [
      'For external topical application only—do not ingest',
      'Individuals with severe active seborrheic dermatitis or fungal scalp infections should avoid heavy oil occlusion until treated',
      'Perform a small patch test if sensitive to sesame or botanical essential oils',
    ],
    pros: [
      'Zero mineral oil, liquid paraffin, synthetic fragrance, or silicones',
      'Authentic slow-cooked Taila Paka extraction delivers true botanical potency',
      'Deeply conditions dry hair and promotes relaxing evening scalp circulation',
    ],
    cons: [
      'Natural coconut oil base may solidify slightly in cold winters (simply warm the bottle in lukewarm water)',
      'Rich herbal-earthy scent differs from perfumed cosmetic hair oils',
      'Requires thorough shampoo rinse for very fine hair types',
    ],
  },
];
