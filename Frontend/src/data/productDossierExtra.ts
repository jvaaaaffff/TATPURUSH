export interface ProductFaqItem {
  question: string;
  answer: string;
}

export interface ProductDossierDetail {
  ayurvedicOrClinicalClass: string;
  plantPartOrSource: string;
  activeMarkers: string;
  mechanismOfAction: string;
  typicalServingStrength: string;
  bestTimeToTake: string;
  expectedTimeline: string;
  storageAndStability: string;
  dietaryProfile: string[];
  masterCartonSpec: string;
  faqs: ProductFaqItem[];
}

export const NABL_LAB_STANDARDS = [
  {
    parameter: 'Heavy Metals (ICP-MS)',
    specification: 'Lead < 2.0 ppm · Cadmium < 0.3 ppm · Arsenic < 3.0 ppm · Mercury < 1.0 ppm',
    standard: 'USP <2232> / API / EU Reg.',
  },
  {
    parameter: 'Total Aerobic Plate Count (TAPC)',
    specification: '< 10⁵ cfu/g (Finished Tablets / Capsules < 10⁴ cfu/g)',
    standard: 'USP <2021> / IP',
  },
  {
    parameter: 'Yeast & Mould Count',
    specification: '< 10⁴ cfu/g (Finished Units < 10³ cfu/g)',
    standard: 'USP <2021> / WHO',
  },
  {
    parameter: 'Pathogens Screening',
    specification: 'E. coli, Salmonella, S. aureus & P. aeruginosa — Strictly Absent / 10g',
    standard: 'USP <2022> / ISO 22000',
  },
  {
    parameter: 'Pesticide Residues (200+ Screen)',
    specification: 'Below Maximum Residue Limits (GC-MS/MS & LC-MS/MS)',
    standard: 'USP <561> / EU MRL',
  },
  {
    parameter: 'Aflatoxins (B1, B2, G1, G2)',
    specification: 'Aflatoxin B1 < 2 ppb · Total Aflatoxins < 4 ppb',
    standard: 'EU / FDA / FSSAI',
  },
  {
    parameter: 'Loss on Drying (Moisture)',
    specification: 'Not More Than (NMT) 6% – 8% w/w for extended sea-freight stability',
    standard: 'API / IP Pharmacopoeia',
  },
  {
    parameter: 'Identity & Assay Verification',
    specification: 'HPTLC Botanical Fingerprinting + HPLC / UV Active Marker Assay',
    standard: 'NABL Accredited Lab COA',
  },
];

export const EXPORT_DOSSIER_DOCUMENTS = [
  'Batch-Specific Certificate of Analysis (NABL Lab COA)',
  'WHO-GMP Certificate & Certificate of Pharmaceutical Product (COPP)',
  'AYUSH / FSSAI Manufacturing & Free Sale Certificate (FSC)',
  'Material Safety Data Sheet (MSDS / SDS) & Technical Data Sheet (TDS)',
  'Non-GMO, Allergen-Free & BSE/TSE-Free Plant Shell Declarations',
  'Certificate of Origin (Chamber of Commerce / Preferential COO)',
  'Stability Study Summary & Export Packing List / Commercial Invoice',
];

const BOTTLE_60N_CARTON = '72 Bottles (60N HDPE) per 5-Ply Export Corrugated Master Carton · ISPM-15 Palletized';
const BLISTER_30N_CARTON = '120 Retail Cartons (3×10 Blisters) per 5-Ply Export Master Carton · Moisture-Barrier Wrapped';
const TEA_25N_CARTON = '60 Retail Boxes (25N Tea Bags) per 5-Ply Aroma-Locked Export Master Carton';

export const PRODUCT_DOSSIER_MAP: Record<string, ProductDossierDetail> = {
  'tp-meshashrungi-tablets': {
    ayurvedicOrClinicalClass: 'Pramehaghna · Metabolic & Glycemic Nutraceutical',
    plantPartOrSource: 'Wildcrafted Shade-Dried Gymnema sylvestre Leaves',
    activeMarkers: 'Gymnemic Acids ≥ 25% (Triterpenoid Saponins · Gravimetric / HPLC)',
    mechanismOfAction:
      'Gymnemic acids share structural similarity with glucose molecules, temporarily occupying intestinal sugar-transport sites and modulating sweet-taste signaling while supporting healthy pancreatic beta-cell function and balanced carbohydrate utilization.',
    typicalServingStrength: '500mg standardized extract & leaf complex per tablet (1,000mg daily)',
    bestTimeToTake: '15–20 minutes before lunch and dinner with lukewarm water',
    expectedTimeline: 'Craving balance noticed within 2–3 weeks; steady metabolic support over 6–8 weeks',
    storageAndStability: 'Store below 25°C in a dry place away from direct sunlight. Keep HDPE cap tightly sealed.',
    dietaryProfile: ['100% Plant-Derived', 'Non-GMO', 'Gluten-Free', 'No Artificial Colors', 'Sugar-Free'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'Can Meshashrungi Tablets be branded under our private label for export?',
        answer: 'Yes. TATPURUSH supplies Meshashrungi 60N tablets both under our official brand and for custom private-label OEM starting at 500 bottles, complete with NABL COA and multilingual export artwork.',
      },
      {
        question: 'Why are standardized 25% gymnemic acids important?',
        answer: 'Raw Gurmar leaf varies widely by harvest season. Standardizing to ≥ 25% gymnemic acids ensures consistent metabolic potency in every single bottle and satisfies international regulatory audits.',
      },
      {
        question: 'Can this be taken alongside prescription diabetes medication?',
        answer: 'Because Gymnema sylvestre actively supports blood glucose regulation, anyone using insulin or oral hypoglycemic prescriptions should consult their doctor and monitor blood sugar closely.',
      },
    ],
  },
  'tp-milk-thistle-dandelion-tablets': {
    ayurvedicOrClinicalClass: 'Hepatoprotective · Hepatic Detox & Choleretic Nutraceutical',
    plantPartOrSource: 'Silybum marianum Seeds + Taraxacum officinale Roots',
    activeMarkers: 'Silymarin ≥ 80% (Silybin / Silibinin Flavonolignans) + Chlorogenic Acid (3–5%)',
    mechanismOfAction:
      'Silymarin flavonolignans stabilize hepatocyte cell membranes against oxidative toxins and stimulate ribosomal RNA synthesis for liver tissue renewal, while Dandelion root sesquiterpene lactones act as a gentle cholagogue supporting healthy bile secretion and fluid balance.',
    typicalServingStrength: 'Standardized Milk Thistle 80% + Dandelion 10:1 Extract per coated tablet',
    bestTimeToTake: 'Immediately after breakfast and dinner with a full glass of water',
    expectedTimeline: 'Digestive lightness within 2–3 weeks; deep hepatic antioxidant support over 6–8 weeks',
    storageAndStability: 'Store in a cool, dry place below 25°C protected from humidity and direct light.',
    dietaryProfile: ['Vegetarian', 'Non-GMO', 'Gluten-Free', 'No Synthetic Preservatives', 'ICP-MS Tested'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'Why combine Dandelion Root with Milk Thistle?',
        answer: 'Milk Thistle shields and regenerates liver cells via 80% silymarin, while Dandelion complements it by encouraging smooth bile flow and mild potassium-sparing water-balance cleansing.',
      },
      {
        question: 'What export documents accompany Milk Thistle & Dandelion shipments?',
        answer: 'Every export batch ships with a NABL Certificate of Analysis (confirming 80% silymarin assay and USP heavy-metal compliance), MSDS, WHO-GMP certificate, and Free Sale Certificate.',
      },
      {
        question: 'Is this suitable for long-term daily liver wellness?',
        answer: 'Yes, for healthy adults seeking ongoing hepatic antioxidant protection, taking 1–2 tablets daily with meals is well tolerated; consult a physician if managing diagnosed liver or gallbladder conditions.',
      },
    ],
  },
  'tp-neem-tablets': {
    ayurvedicOrClinicalClass: 'Raktashodhaka & Kushthaghna · Dermal & Blood-Purifying Botanical',
    plantPartOrSource: 'Pesticide-Free Shade-Dried Azadirachta indica Leaves',
    activeMarkers: 'Total Bitters ≥ 4% (Nimbidin, Nimbin & Quercetin Polyphenols)',
    mechanismOfAction:
      'Bioactive limonoids (nimbidin, azadirachtin) and flavonoid antioxidants modulate dermal inflammatory mediators, support broad-spectrum microbial balance in the gut and skin, and assist natural Phase I/II blood-cleansing pathways.',
    typicalServingStrength: '500mg standardized Neem leaf complex per tablet',
    bestTimeToTake: 'After breakfast and dinner with lukewarm water',
    expectedTimeline: 'Skin clarity and internal freshness typically noticed over 4–6 weeks',
    storageAndStability: 'Keep bottle tightly closed below 25°C away from moisture.',
    dietaryProfile: ['100% Vegan', 'Non-GMO', 'Gluten-Free', 'Taste-Masked Tablet', 'Pesticide Screened'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'Do TATPURUSH Neem Tablets taste intensely bitter?',
        answer: 'No. Our compact compressed tablets allow quick swallowing with water, completely avoiding the sharp bitterness of raw neem churna or fresh leaf juice.',
      },
      {
        question: 'Is Neem safe to take continuously all year?',
        answer: 'In classical Ayurveda, cooling bitter herbs like Neem are best taken in 8-week wellness cycles followed by a 2-week pause unless directed otherwise by an Ayurvedic practitioner.',
      },
      {
        question: 'Are raw Neem leaves screened for heavy metals and pesticides?',
        answer: 'Yes. Every lot passes ICP-MS heavy-metal testing and GC-MS/MS pesticide residue screening under USP <561> / EU MRL limits before tablet compression.',
      },
    ],
  },
  'tp-tulsi-tablets': {
    ayurvedicOrClinicalClass: 'Kaphahara & Kasahara · Respiratory & Adaptogenic Botanical',
    plantPartOrSource: 'Aromatic Rama & Krishna Ocimum tenuiflorum Leaves',
    activeMarkers: 'Ursolic Acid ≥ 2.5% · Eugenol & Rosmarinic Acid · Tannins ≥ 10%',
    mechanismOfAction:
      'Ursolic acid, eugenol, and rosmarinic acid modulate upper-airway mucosal comfort, calm inflammatory cytokine pathways, and act as gentle adaptogens that support macrophage immune vigilance and daily stress resilience.',
    typicalServingStrength: '500mg dual Rama & Krishna Tulsi standardized extract per tablet',
    bestTimeToTake: 'Morning and evening after meals with warm water',
    expectedTimeline: 'Respiratory comfort within 1–2 weeks; resilient seasonal defense with daily use',
    storageAndStability: 'Store below 25°C in a dry, cool environment with cap sealed tightly.',
    dietaryProfile: ['100% Vegan', 'Non-GMO', 'Gluten-Free', 'Non-Drowsy', 'AYUSH Certified'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'Does Tulsi cause daytime drowsiness?',
        answer: 'No. Tulsi is a non-sedating respiratory adaptogen, making it ideal for daytime office work, air travel, and high-pollution urban environments.',
      },
      {
        question: 'Which varieties of Tulsi are used in TATPURUSH Tulsi Tablets?',
        answer: 'We blend authenticated Rama and Krishna Tulsi (Ocimum tenuiflorum) leaves to combine high ursolic acid with rich aromatic polyphenol synergy.',
      },
      {
        question: 'Can importers request EU/US compliant COA and pesticide reports?',
        answer: 'Yes. All Tulsi export batches include HPTLC identity confirmation, ursolic acid assay, and full microbial/heavy-metal/pesticide clearance reports.',
      },
    ],
  },
  'tp-shatavari-tablets': {
    ayurvedicOrClinicalClass: 'Stanyajanana & Rasayana · Women’s Endocrine Rejuvenative',
    plantPartOrSource: 'Peeled Mature Tuberous Asparagus racemosus Roots',
    activeMarkers: 'Steroidal Saponins (Shatavarins I–IV) ≥ 20% (API Vol. IV Compliant)',
    mechanismOfAction:
      'Shatavarin steroidal saponins provide gentle phyto-balancing endocrine nourishment across female reproductive stages, support gastric mucosal protection against excess Pitta acidity, and bolster innate immune vitality.',
    typicalServingStrength: '500mg standardized Shatavari root extract & whole root complex',
    bestTimeToTake: 'Morning and evening after meals with warm water or warm milk',
    expectedTimeline: 'Cooling digestive comfort in 2 weeks; hormonal & vitality balance over 4–8 weeks',
    storageAndStability: 'Store tightly sealed below 25°C in a dry place away from direct light.',
    dietaryProfile: ['100% Vegan', 'Non-GMO', 'Hormone-Free Botanical', 'Gluten-Free', 'AYUSH Certified'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'Is Shatavari suitable for both younger adult women and menopausal women?',
        answer: 'Yes. Ayurveda classically uses Shatavari across all adult female stages—from supporting monthly cycle comfort to providing cooling nourishment during perimenopause and menopause.',
      },
      {
        question: 'Does Shatavari contain synthetic hormones?',
        answer: 'No. It is 100% plant-derived Asparagus racemosus root standardized to natural steroidal saponins (shatavarins) with zero synthetic hormones.',
      },
      {
        question: 'What is the minimum export order quantity for private-label Shatavari?',
        answer: 'Standard MOQ is 500 bottles (60N) for both TATPURUSH stock export and custom private-label branding.',
      },
    ],
  },
  'tp-haritaki-tablets': {
    ayurvedicOrClinicalClass: 'Anulomana & Tridoshahar · Classical Gut Motility Rasayana',
    plantPartOrSource: 'Seedless Sun-Ripened Terminalia chebula Fruit Pericarp',
    activeMarkers: 'Hydrolysable Tannins ≥ 40% (Chebulinic & Chebulagic Acids · API Vol. I)',
    mechanismOfAction:
      'Chebulinic acid, chebulagic acid, and natural prebiotic pericarp fibers encourage gentle gastro-prokinetic motility (Anulomana), soothe oxidative stress along the intestinal lining, and promote clean morning elimination without harsh stimulant cramping.',
    typicalServingStrength: '500mg standardized Terminalia chebula extract & pericarp complex',
    bestTimeToTake: '1–2 tablets at bedtime with a cup of warm water',
    expectedTimeline: 'Gentle morning digestive regularity within 2–5 days; gut vitality over 4 weeks',
    storageAndStability: 'Store below 25°C in dry conditions; keep desiccant sachet inside bottle.',
    dietaryProfile: ['100% Vegan', 'Non-Habit Forming', 'No Stimulant Laxatives', 'Non-GMO', 'Gluten-Free'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'Is Haritaki habit-forming like chemical laxatives?',
        answer: 'No. Haritaki acts as a gentle classical Anulomana digestive toner rather than an aggressive chemical stimulant, supporting natural peristalsis without dependency.',
      },
      {
        question: 'Why choose Haritaki Tablets over loose Haritaki powder?',
        answer: 'Haritaki fruit naturally has a strongly astringent taste. Compressed tablets deliver the exact standardized 40% tannin dose with zero bitter/astringent palate fatigue.',
      },
      {
        question: 'Can Haritaki be ordered in bulk blister packs as well as 60N bottles?',
        answer: 'Yes. While our standard export format is the 60N HDPE bottle (MOQ 500 bottles), OEM alu-alu blister packs can be manufactured from 1,000 boxes.',
      },
    ],
  },
  'tp-biotin-amino-acids-60n': {
    ayurvedicOrClinicalClass: 'Trichology & Dermal Keratin Structural Nutraceutical',
    plantPartOrSource: 'USP/IP D-Biotin + Free-Form Sulfur Amino Acids (L-Cysteine, L-Methionine)',
    activeMarkers: 'D-Biotin (Vitamin B7) + Keratin Sulfur Amino Acid Complex + Trace Cofactors',
    mechanismOfAction:
      'D-Biotin acts as an essential carboxylase coenzyme driving keratin infrastructure synthesis, while sulfur-bearing L-Cysteine and L-Methionine provide direct disulfide cross-linking blocks that increase hair-shaft tensile strength and nail plate hardness.',
    typicalServingStrength: 'Once-daily clinical keratin & biotin matrix (60-day full bottle supply)',
    bestTimeToTake: '1 tablet daily after breakfast or lunch with water',
    expectedTimeline: 'Stronger nail resilience in 4–6 weeks; visibly fuller, stronger hair over 8–12 weeks',
    storageAndStability: 'Keep tightly closed below 25°C; protect from high bathroom humidity.',
    dietaryProfile: ['Vegetarian', 'Non-GMO', 'Odor-Masked Film Coat', 'Gluten-Free', 'WHO-GMP Verified'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'What is the difference between the 60N Bottle and the 3×10 Blister Box?',
        answer: 'Both contain the exact same WHO-GMP Biotin + Amino Acids tablet formulation. The 60N HDPE bottle offers a 2-month value supply, while the 3×10 blister box provides 30 days in humidity-sealed pharmacy blister strips.',
      },
      {
        question: 'Why add Amino Acids instead of plain Biotin?',
        answer: 'Hair strands are over 85% keratin protein. Providing sulfur amino acids (L-Cysteine & L-Methionine) alongside Biotin supplies both the enzymatic trigger and the literal protein building blocks.',
      },
      {
        question: 'Does Biotin interfere with laboratory blood tests?',
        answer: 'High-dose biotin can affect certain streptavidin-biotin lab immunoassays (such as thyroid or troponin panels). Consumers should inform their doctor and pause 48–72 hours before blood tests if advised.',
      },
    ],
  },
  'tp-biotin-amino-acids-30n': {
    ayurvedicOrClinicalClass: 'Pharmacy OTC Trichology & Nail Keratin Blister Nutraceutical',
    plantPartOrSource: 'USP/IP D-Biotin + Keratin Sulfur Amino Acids (L-Cysteine & L-Methionine)',
    activeMarkers: 'D-Biotin + Sulfur Amino Acids · Individual High-Barrier Blister Sealed',
    mechanismOfAction:
      'Delivers carboxylase-activating Vitamin B7 alongside keratin-building sulfur amino acids to strengthen hair follicles from within, minimize breakage, and fortify brittle nails—protected inside individual blister cavities against tropical humidity.',
    typicalServingStrength: '1 film-coated tablet daily (3×10 = 30-day retail blister box)',
    bestTimeToTake: '1 tablet daily after breakfast or lunch with water',
    expectedTimeline: 'Improved nail texture in 4–6 weeks; full hair cycle support over 2–3 boxes',
    storageAndStability: 'Store blister carton below 25°C in a dry place away from direct heat.',
    dietaryProfile: ['Vegetarian', 'Humidity-Sealed Blister', 'Non-GMO', 'Gluten-Free', 'Pharmacy Ready'],
    masterCartonSpec: BLISTER_30N_CARTON,
    faqs: [
      {
        question: 'Why do pharmacy distributors prefer the 3×10 Blister Carton?',
        answer: 'Each tablet remains hermetically sealed until the exact moment of consumption, preventing oxidation or moisture clumping in humid tropical and coastal export destinations.',
      },
      {
        question: 'What is the export MOQ for the 3×10 Blister Box?',
        answer: 'Export MOQ is 1,000 boxes (30,000 tablets), available in official TATPURUSH packaging or custom private-label multilingual cartons.',
      },
      {
        question: 'Can we order both 60N Bottles and 3×10 Boxes in a consolidated shipment?',
        answer: 'Yes. Importers frequently mix 60N bottles for health stores and 3×10 boxes for pharmacy chains within a single LCL/FCL export shipment.',
      },
    ],
  },
  'tp-calcium-vitd-60n': {
    ayurvedicOrClinicalClass: 'Skeletal & Osteo-Mineral Bioavailability Health Supplement',
    plantPartOrSource: 'Lead-Screened Pharmaceutical Calcium + Stabilized Vitamin D3 + Mg & Zn',
    activeMarkers: 'Elemental Calcium + Cholecalciferol (Vit D3) + Magnesium & Zinc Bone Cofactors',
    mechanismOfAction:
      'Vitamin D3 stimulates intestinal calbindin proteins to actively transport elemental calcium across the gut wall, while Magnesium and Zinc act as osteoblast enzymatic cofactors directing calcium into the collagen bone matrix.',
    typicalServingStrength: 'Balanced bone-mineral tablet matrix · 60N Value Bottle',
    bestTimeToTake: 'With lunch or dinner and a full glass of water for peak stomach-acid mineral dissolution',
    expectedTimeline: 'Ongoing daily structural support; bone density support assessed over 3–6+ months',
    storageAndStability: 'Store tightly sealed below 25°C away from moisture and direct sunlight.',
    dietaryProfile: ['Heavy-Metal & Lead Free', 'Smooth Film Coat', 'Non-GMO', 'Gluten-Free', 'WHO-GMP'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'Why is Vitamin D3 essential in a Calcium tablet?',
        answer: 'Without adequate Vitamin D3, the body absorbs only a small fraction of dietary calcium. Pairing stabilized Vitamin D3 with Magnesium and Zinc ensures efficient skeletal utilization.',
      },
      {
        question: 'Should Calcium tablets be taken on an empty stomach or with food?',
        answer: 'Always take with a meal and water. Natural digestive acids released during meals dissolve calcium salts thoroughly and minimize mild bloating.',
      },
      {
        question: 'Is this product tested to be completely free of lead?',
        answer: 'Yes. Every lot is tested via ICP-MS to guarantee ultra-low heavy metal compliance well below USP <2232> thresholds.',
      },
    ],
  },
  'tp-calcium-vitd-30n': {
    ayurvedicOrClinicalClass: 'OTC Pharmacy Bone Density & Mineral Blister Supplement',
    plantPartOrSource: 'Purified Calcium Complex + Stabilized Vitamin D3 + Magnesium & Zinc',
    activeMarkers: 'Calcium + Cholecalciferol (Vit D3) + Bone Cofactors · 3×10 Blister Sealed',
    mechanismOfAction:
      'Provides active Vitamin D3-assisted calcium absorption paired with magnesium and zinc cofactors to support dense bones, strong teeth, and balanced neuromuscular function in individual light- and moisture-shielded blister strips.',
    typicalServingStrength: '1–2 film-coated tablets daily with meals (3×10 = 30 tablets per box)',
    bestTimeToTake: 'With main meals and a glass of water (space 2 hours away from iron or thyroid meds)',
    expectedTimeline: 'Daily skeletal & neuromuscular support; steady nutritional replenishment',
    storageAndStability: 'Keep blister strips inside outer carton below 25°C away from humidity.',
    dietaryProfile: ['Blister Humidity Shield', 'Lead-Screened ICP-MS', 'Non-GMO', 'Gluten-Free'],
    masterCartonSpec: BLISTER_30N_CARTON,
    faqs: [
      {
        question: 'How does the 3×10 blister pack protect Vitamin D3?',
        answer: 'Vitamin D3 degrades when repeatedly exposed to warm humid air. Individual blister cavities lock out moisture and light until each tablet is popped out.',
      },
      {
        question: 'Can clinics and pharmacies request custom country-language cartons?',
        answer: 'Yes. We provide complete Arabic, French, Russian, Spanish, and English OEM export packaging from MOQ 1,000 boxes.',
      },
      {
        question: 'Is a larger bottle format also available?',
        answer: 'Yes — toggle to our 60N Value Bottle right at the top of this page for 2-month retail bottle supply.',
      },
    ],
  },
  'tp-daily-vitamin-60n': {
    ayurvedicOrClinicalClass: 'Comprehensive 25+ Micronutrient & Phytonutrient Daily Nutraceutical',
    plantPartOrSource: 'RDA-Balanced Vitamins (A, C, D3, E, B1–B12) + Minerals + Botanical Antioxidants',
    activeMarkers: 'Full B-Complex Energy Matrix + Immune C/D3/Zinc/Selenium + Plant Polyphenols',
    mechanismOfAction:
      'B-complex vitamins serve as mitochondrial coenzymes converting carbohydrates, fats, and proteins into clean ATP cellular energy, while Vitamins A, C, D3, E, Zinc, Selenium, and fruit phytonutrients fortify antioxidant and immune pathways.',
    typicalServingStrength: '1 comprehensive coated multivitamin tablet daily (60-day supply)',
    bestTimeToTake: 'Once daily immediately after breakfast with a glass of water',
    expectedTimeline: 'Energy & alertness support noticed within 1–2 weeks of steady daily intake',
    storageAndStability: 'Keep HDPE cap firmly closed below 25°C to protect moisture-sensitive B-vitamins.',
    dietaryProfile: ['Vegetarian', 'Zero Caffeine', 'Non-GMO', 'Gluten-Free', '2-Month Value Pack'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'Can both men and women take TATPURUSH Daily Vita-Min?',
        answer: 'Yes. The RDA-aligned formula is carefully balanced as an everyday adult nutritional foundation suitable for both working men and women.',
      },
      {
        question: 'Why does urine sometimes look brighter yellow after taking multivitamins?',
        answer: 'That is a completely harmless, normal effect of excess water-soluble Vitamin B2 (Riboflavin) naturally exiting the body.',
      },
      {
        question: 'Can export buyers customize the RDA panel to match local country regulations?',
        answer: 'Yes. Our regulatory team adjusts Vitamin D, Zinc, and B-vitamin RDA percentages for EU EFSA, US FDA, GCC, or ASEAN country compliance on OEM runs.',
      },
    ],
  },
  'tp-daily-vitamin-30n': {
    ayurvedicOrClinicalClass: 'Pharmacy-Ready 30-Day Multivitamin & Multimineral Blister Pack',
    plantPartOrSource: 'Essential Vitamins + Trace Minerals + Fruit & Botanical Antioxidants',
    activeMarkers: '25+ Daily Micronutrients · Individual Moisture-Protected 3×10 Blister Strips',
    mechanismOfAction:
      'Bridges everyday micronutrient gaps to support clean cellular energy metabolism, immune vigilance, and antioxidant cellular protection—sealed individually in 3×10 strips for travel and OTC retail freshness.',
    typicalServingStrength: '1 coated tablet daily after breakfast (30-day carton)',
    bestTimeToTake: 'After breakfast or lunch with water',
    expectedTimeline: 'Sustained daily energy and nutritional balance from week 1–2 onward',
    storageAndStability: 'Store below 25°C in a dry place protected from heat and sunlight.',
    dietaryProfile: ['Vegetarian', 'Blister Freshness Lock', 'Zero Stimulants', 'Non-GMO'],
    masterCartonSpec: BLISTER_30N_CARTON,
    faqs: [
      {
        question: 'Is the formulation identical to the 60N Daily Vita-Min bottle?',
        answer: 'Yes, identical WHO-GMP verified micronutrient formulation—packed in 3×10 blister strips for pharmacy distribution and travel convenience.',
      },
      {
        question: 'What is the shelf life of the 3×10 Daily Vita-Min box?',
        answer: '24 months from manufacturing date under stability-verified sealed storage below 25°C.',
      },
      {
        question: 'What is the minimum export order quantity?',
        answer: '1,000 retail cartons (3×10 blister boxes), with sample evaluation boxes available via DHL/FedEx.',
      },
    ],
  },
  'tp-omega3-lutein-bilberry': {
    ayurvedicOrClinicalClass: 'Ocular Macular Defense & Digital Eye-Care Nutraceutical',
    plantPartOrSource: 'Molecularly Distilled Omega-3 (EPA/DHA) + Marigold Lutein + European Bilberry',
    activeMarkers: 'EPA/DHA Omega-3 + Tagetes erecta Lutein + Vaccinium myrtillus Anthocyanins',
    mechanismOfAction:
      'Lutein selectively accumulates in the retinal macula to filter high-energy digital blue light; DHA/EPA Omega-3 fatty acids fortify photoreceptor cell membranes and tear-film lipid stability; Bilberry anthocyanins support ocular micro-capillary circulation.',
    typicalServingStrength: 'Synergistic triple ocular complex · 60N bottle (1–2 capsules daily)',
    bestTimeToTake: 'With lunch and dinner containing healthy dietary fats for optimal carotenoid uptake',
    expectedTimeline: 'Reduced digital eye dryness in 2–4 weeks; macular pigment support over 6–12 weeks',
    storageAndStability: 'Store below 25°C away from heat and light to preserve Omega-3 and carotenoid freshness.',
    dietaryProfile: ['Heavy-Metal Distilled', 'Non-GMO', 'Gluten-Free', 'Vegan Algal OEM Option Available'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'Who benefits most from Omega-3 with Lutein & Bilberry?',
        answer: 'Heavy laptop/smartphone users experiencing dry, fatigued eyes, night drivers, and adults aged 40+ proactively nourishing long-term macular health.',
      },
      {
        question: 'Can TATPURUSH produce a 100% vegan Algal Omega-3 version for EU/UK OEM buyers?',
        answer: 'Yes. For private-label orders (MOQ 1,000 bottles), we can substitute marine Omega-3 with pure microalgae-derived vegan DHA/EPA.',
      },
      {
        question: 'Why should this capsule be taken with meals?',
        answer: 'Both Lutein and Omega-3 fatty acids are lipid-soluble, meaning dietary fat in a meal significantly boosts intestinal absorption and prevents mild aftertaste.',
      },
    ],
  },
  'tp-shankhpushpi-brahmi-capsules': {
    ayurvedicOrClinicalClass: 'Medhya Rasayana · Dual Ayurvedic Nootropic & Calm-Mind Formula',
    plantPartOrSource: 'Convolvulus pluricaulis Whole Plant + Bacopa monnieri Whole Herb',
    activeMarkers: 'Bacosides A & B ≥ 20% + Scopoletin & Conophylline Phytocomplex',
    mechanismOfAction:
      'Bacopa bacosides enhance hippocampal synaptic plasticity and cholinergic memory signaling, while Shankhpushpi modulates GABAergic calmness to ease anxious restlessness and support deep, distraction-free concentration.',
    typicalServingStrength: 'Dual standardized herbal extract in 500mg vegan HPMC capsules',
    bestTimeToTake: '1 capsule after breakfast and 1 capsule after dinner with warm water or milk',
    expectedTimeline: 'Calm mental focus within 2–3 weeks; memory consolidation peaks at 6–10 weeks',
    storageAndStability: 'Keep tightly sealed below 25°C in dry conditions.',
    dietaryProfile: ['100% Vegan HPMC', 'Caffeine-Free', 'Non-GMO', 'Gluten-Free', 'AYUSH Certified'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'How is Shankhpushpi + Brahmi different from plain Brahmi?',
        answer: 'Plain Brahmi focuses primarily on memory retention and processing speed. Adding Shankhpushpi introduces gentle anxiolytic calmness—ideal for exam stress, racing thoughts, and high-pressure focus.',
      },
      {
        question: 'Will it cause caffeine jitters or affect sleep?',
        answer: 'No. Both herbs are 100% stimulant-free and actually support calm nervous system equilibrium and better evening mental wind-down.',
      },
      {
        question: 'Are the capsules suitable for vegan and Halal international buyers?',
        answer: 'Yes. We encapsulate strictly in 100% plant-derived HPMC cellulose shells (BSE/TSE-free).',
      },
    ],
  },
  'tp-spirulina-capsules': {
    ayurvedicOrClinicalClass: 'Whole-Food Blue-Green Microalgae Superfood Nutraceutical',
    plantPartOrSource: 'Closed-Pond Cultivated Pure Arthrospira platensis Microalgae',
    activeMarkers: 'Complete Plant Protein ≥ 60% · Phycocyanin ≥ 12% · Bioavailable Iron & Chlorophyll',
    mechanismOfAction:
      'Delivers highly digestible phycobiliproteins (phycocyanin) that neutralize cellular free radicals and modulate healthy immune responses, alongside bioavailable plant iron, B-vitamins, and all essential amino acids for clean daily vitality.',
    typicalServingStrength: '500mg pure microcystin-free Spirulina per vegan HPMC capsule',
    bestTimeToTake: '1–2 capsules after breakfast or lunch with a full glass of water',
    expectedTimeline: 'Steady nutritional stamina within 2–3 weeks of regular intake',
    storageAndStability: 'Store below 25°C away from moisture and direct sunlight.',
    dietaryProfile: ['100% Vegan HPMC', 'Microcystin-Free Certified', 'Heavy-Metal Screened', 'Non-GMO', 'No Algae Aftertaste'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'How does TATPURUSH guarantee Spirulina is free from heavy metals and microcystins?',
        answer: 'Our Spirulina is cultivated in closed, mineral-controlled ponds away from industrial zones and every export lot is verified via NABL ICP-MS heavy-metal and microcystin toxicity assays.',
      },
      {
        question: 'Why take Spirulina Capsules instead of Spirulina Powder?',
        answer: 'Capsules provide exact milligram dosing with zero strong oceanic flavor and zero green kitchen staining.',
      },
      {
        question: 'Who should avoid Spirulina?',
        answer: 'Individuals with Phenylketonuria (PKU) must avoid Spirulina due to natural phenylalanine content; people with active autoimmune conditions should consult a physician.',
      },
    ],
  },
  'tp-amla-capsules': {
    ayurvedicOrClinicalClass: 'Vayasthapana & Pittahara · Natural Vitamin C Rejuvenative',
    plantPartOrSource: 'Orchard-Harvested Seedless Emblica officinalis (Phyllanthus emblica) Fruit',
    activeMarkers: 'Emblicanin A & B Hydrolysable Tannins ≥ 30% · Whole-Fruit Natural Vitamin C',
    mechanismOfAction:
      'Natural emblicanin tannins stabilize and synergize whole-fruit Vitamin C against oxidation, powering systemic free-radical scavenging, supporting dermal collagen cross-linking, nourishing hair follicles, and enhancing dietary iron absorption.',
    typicalServingStrength: '500mg standardized Amla extract & whole fruit pulp per vegan capsule',
    bestTimeToTake: '1 capsule twice daily after meals with lukewarm water',
    expectedTimeline: 'Immune & digestive freshness in 2 weeks; skin & hair luster over 6–8 weeks',
    storageAndStability: 'Store tightly sealed below 25°C in a cool, dry place.',
    dietaryProfile: ['100% Vegan HPMC', 'Gentle Non-Acidic', 'Non-GMO', 'Gluten-Free', 'AYUSH Certified'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'Why is whole-fruit Amla preferred over synthetic ascorbic acid?',
        answer: 'Amla pairs natural Vitamin C with emblicanin tannins and bioflavonoids that buffer acidity, improve cellular retention, and provide broader polyphenol protection.',
      },
      {
        question: 'Can Amla Capsules be paired with TATPURUSH Glutathione + ALA?',
        answer: 'Yes! Natural Vitamin C and polyphenols in Amla actively complement Glutathione antioxidant recycling for luminous skin routines.',
      },
      {
        question: 'Are Amla Capsules gentle on sensitive stomachs?',
        answer: 'Yes. Taken after meals, encapsulated Amla avoids the sharp sour taste and enamel acidity of raw Amla juice shots.',
      },
    ],
  },
  'tp-ashwagandha-capsules': {
    ayurvedicOrClinicalClass: 'Balya & Rasayana · Flagship Clinical Adaptogen (API Vol. I)',
    plantPartOrSource: '100% Mature Sun-Dried Withania somnifera Roots (Zero Leaf Fillers)',
    activeMarkers: 'Withanolides ≥ 5% (Withaferin A, Withanoside IV & X · HPLC Verified)',
    mechanismOfAction:
      'Standardized root withanolides modulate the hypothalamic-pituitary-adrenal (HPA) stress axis to support healthy cortisol rhythms, enhance GABAergic relaxation for restorative sleep, and promote VO2 endurance and cellular recovery.',
    typicalServingStrength: '500mg root-only standardized extract per vegan HPMC capsule',
    bestTimeToTake: '1 capsule after breakfast for daytime stress resilience, and/or 1 after dinner for sleep calm',
    expectedTimeline: 'Calmer mood & better sleep quality in 2–4 weeks; full stamina gains over 6–8 weeks',
    storageAndStability: 'Store tightly closed below 25°C away from moisture and heat.',
    dietaryProfile: ['100% Root-Only Extract', 'Vegan HPMC Shells', 'Non-GMO', 'Gluten-Free', 'WHO-GMP & AYUSH'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'Do TATPURUSH Ashwagandha Capsules use root-only extract or root-plus-leaf?',
        answer: 'Strictly 100% root-only Withania somnifera standardized to ≥ 5% withanolides via HPLC—aligned with classical Ayurvedic texts and strict European/US regulatory expectations.',
      },
      {
        question: 'Is Ashwagandha safe for international export to the US, UK, EU, and GCC?',
        answer: 'Yes. It is our #1 global export SKU. We supply full HPTLC/HPLC COA, USP <561> pesticide clearance, ICP-MS heavy-metal reports, and country-compliant labels.',
      },
      {
        question: 'When is the best time to take Ashwagandha?',
        answer: 'Morning after breakfast supports calm daytime stress handling; evening after dinner with warm water or milk supports deeper nighttime relaxation.',
      },
    ],
  },
  'tp-bhumyamalaki-makoy-giloy': {
    ayurvedicOrClinicalClass: 'Yakrit-Plihahara · Classical Triple Ayurvedic Hepatic Shield',
    plantPartOrSource: 'Phyllanthus niruri + Solanum nigrum (Makoy) + Tinospora cordifolia Stem',
    activeMarkers: 'Phyllanthin Bitters ≥ 2.5% + Solasodine Polyphenols + Tinosporide Bitters',
    mechanismOfAction:
      'Bhumyamalaki phyllanthin protects liver parenchymal cells and balances Pitta bile secretions; Makoy soothes inflammatory hepatic oxidative stress; Giloy tinosporosides activate macrophage immunity to assist clean systemic toxin clearance.',
    typicalServingStrength: '500mg tri-botanical standardized extract per vegan HPMC capsule',
    bestTimeToTake: '1 capsule twice daily after meals with lukewarm water',
    expectedTimeline: 'Digestive comfort within 2–3 weeks; comprehensive liver support over 6–8 weeks',
    storageAndStability: 'Store below 25°C in dry conditions with cap tightly sealed.',
    dietaryProfile: ['100% Vegan HPMC', 'Non-GMO', 'Gluten-Free', 'AYUSH Certified', 'HPTLC Verified'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'How does Bhumyamalaki + Makoy + Giloy compare with Milk Thistle + Dandelion?',
        answer: 'Milk Thistle + Dandelion is a Western-familiar nutraceutical tablet focused on 80% silymarin, whereas Bhumyamalaki + Makoy + Giloy is an authentic classical Ayurvedic three-herb capsule formula prized in traditional holistic liver wellness.',
      },
      {
        question: 'Is Tinospora cordifolia (Giloy) authenticated to avoid species adulteration?',
        answer: 'Yes. Every raw batch undergoes strict macroscopic, microscopic, and HPTLC botanical fingerprinting confirming genuine Tinospora cordifolia stems.',
      },
      {
        question: 'Can export distributors order sample packs before bulk production?',
        answer: 'Yes. Sealed 60N evaluation bottles with full NABL batch COA dispatch within 3–5 business days via DHL/FedEx.',
      },
    ],
  },
  'tp-boswellia-rosehip-capsules': {
    ayurvedicOrClinicalClass: 'Sandhishothahara · 5-LOX Dual Botanical Joint & Cartilage Complex',
    plantPartOrSource: 'Boswellia serrata Oleo-Gum Resin + Rosa canina Wild Rosehip Fruit',
    activeMarkers: 'Boswellic Acids ≥ 65% (with AKBA) + Rosehip Galactolipids (GOPO) & Natural Vit C',
    mechanismOfAction:
      'Boswellic acids (including AKBA) selectively inhibit the 5-lipoxygenase (5-LOX) inflammatory enzyme pathway without irritating gastric prostaglandins, while Rosehip galactolipids and natural Vitamin C inhibit neutrophil joint stress and nourish collagen cartilage.',
    typicalServingStrength: 'Dual standardized Boswellia 65% + Rosehip extract per vegan HPMC capsule',
    bestTimeToTake: '1 capsule twice daily immediately after meals with water',
    expectedTimeline: 'Noticeable joint flexibility comfort often within 2–4 weeks of consistent daily use',
    storageAndStability: 'Keep tightly sealed below 25°C away from moisture and direct sunlight.',
    dietaryProfile: ['100% Vegan HPMC', 'Shellfish-Free Joint Care', 'Gentle on Stomach', 'Non-GMO', 'Gluten-Free'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'Is Boswellia & Rosehip suitable for people allergic to shellfish glucosamine?',
        answer: 'Yes! It is 100% plant-derived and completely free of shellfish, crustacean, or animal collagen ingredients.',
      },
      {
        question: 'Does Boswellia irritate the stomach like synthetic NSAID pain relievers?',
        answer: 'No. Because boswellic acids selectively target 5-LOX rather than blocking stomach-protective COX-1 prostaglandins, it is notably gentler on gastric lining when taken with food.',
      },
      {
        question: 'Can Boswellia & Rosehip be paired with TATPURUSH Calcium + Vitamin D3?',
        answer: 'Yes. Boswellia & Rosehip targets joint cartilage comfort and mobility, while Calcium + Vitamin D3 nourishes structural bone density—an ideal combined wellness pairing.',
      },
    ],
  },
  'tp-brahmi-capsules': {
    ayurvedicOrClinicalClass: 'Medhya Rasayana · Pure Single-Herb Cognitive Nootropic (API Vol. III)',
    plantPartOrSource: 'Clean-Water Cultivated Bacopa monnieri Whole Herb',
    activeMarkers: 'Bacosides A & B ≥ 20% (HPLC / Titration Verified)',
    mechanismOfAction:
      'Standardized bacosides A and B enhance neural dendritic arborization and protein kinase activity in the hippocampus, supporting memory consolidation, faster information processing, and antioxidant protection against mental fatigue.',
    typicalServingStrength: '500mg standardized 20% Bacosides extract per vegan HPMC capsule',
    bestTimeToTake: '1 capsule twice daily after meals with lukewarm water or milk',
    expectedTimeline: 'Calm daytime focus in 3–4 weeks; measurable memory recall gains over 8–12 weeks',
    storageAndStability: 'Store below 25°C in a dry place with cap sealed tightly.',
    dietaryProfile: ['100% Vegan HPMC', 'ICP-MS Wetland Heavy-Metal Screened', 'Caffeine-Free', 'Non-GMO'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'Why is ICP-MS heavy-metal screening especially critical for Brahmi?',
        answer: 'Bacopa monnieri naturally grows in wetland soils and can absorb environmental minerals. TATPURUSH sources strictly from controlled clean-water farms and verifies every batch via ICP-MS.',
      },
      {
        question: 'How long does it take to feel memory benefits from Brahmi?',
        answer: 'Clinical studies on 20% standardized Bacopa consistently show cumulative memory and cognitive recall improvements over 6 to 12 weeks of daily use.',
      },
      {
        question: 'Should Brahmi be taken on an empty stomach?',
        answer: 'We recommend taking Brahmi after meals—especially with a small amount of healthy fat or warm milk—for superior bacoside absorption and digestive comfort.',
      },
    ],
  },
  'tp-coq10-selenium-capsules': {
    ayurvedicOrClinicalClass: 'Mitochondrial Bioenergetics & Cardiovascular Antioxidant Nutraceutical',
    plantPartOrSource: 'Natural Yeast-Fermented Trans-Form CoQ10 + Bioavailable Selenium',
    activeMarkers: 'USP Grade Coenzyme Q10 (Ubiquinone ≥ 98% Purity) + Elemental Selenium',
    mechanismOfAction:
      'CoQ10 shuttles electrons across mitochondrial complexes I–III to drive cellular ATP energy inside high-demand cardiac muscle, while Selenium fuels glutathione peroxidase enzymes that shield cardiovascular lipids and help recycle CoQ10.',
    typicalServingStrength: 'Synergistic CoQ10 + Selenium daily cardiovascular complex (60N bottle)',
    bestTimeToTake: '1 capsule once or twice daily with breakfast or lunch containing healthy fats',
    expectedTimeline: 'Cellular stamina & recovery noticed in 2–4 weeks; long-term cardiac wellness with daily use',
    storageAndStability: 'Store tightly sealed below 25°C away from direct heat and UV light.',
    dietaryProfile: ['Bio-Fermented Trans-CoQ10', 'Non-GMO', 'Gluten-Free', 'Stimulant-Free Energy', 'WHO-GMP'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'Why pair Selenium with Co-Enzyme Q10?',
        answer: 'European cardiovascular nutrition research highlights a strong functional synergy: Selenium-dependent enzymes help regenerate active CoQ10 inside cells and amplify heart antioxidant protection.',
      },
      {
        question: 'Should CoQ10 be taken in the morning or at night?',
        answer: 'Morning or midday with a meal is ideal—dietary fat enhances absorption, and taking it earlier avoids mild energy alertness close to bedtime.',
      },
      {
        question: 'What grade of CoQ10 does TATPURUSH use?',
        answer: 'We use natural bio-fermented trans-isomer CoQ10 (identical to the form synthesized by the human body) verified at ≥ 98% HPLC assay purity.',
      },
    ],
  },
  'tp-curcumin-piperine-capsules': {
    ayurvedicOrClinicalClass: 'High-Bioavailability Anti-Inflammatory & Joint Nutraceutical',
    plantPartOrSource: 'High-Curcumin Indian Curcuma longa Rhizomes + Piper nigrum Black Pepper',
    activeMarkers: 'Total Curcuminoids ≥ 95% (HPLC) + Black Pepper Piperine ≥ 95%',
    mechanismOfAction:
      'Concentrated curcuminoids modulate NF-kB and COX-2 inflammatory cascades across joints and tissues, while black pepper Piperine inhibits rapid hepatic glucuronidation—boosting systemic curcumin bioavailability up to 20-fold.',
    typicalServingStrength: '500mg Curcumin 95% activated with Bio-Enhancing Piperine per vegan capsule',
    bestTimeToTake: '1 capsule twice daily immediately after meals with water',
    expectedTimeline: 'Post-workout and joint comfort within 2–4 weeks of consistent daily use',
    storageAndStability: 'Keep tightly sealed below 25°C away from direct sunlight.',
    dietaryProfile: ['100% Vegan HPMC', '95% HPLC Verified', 'Zero Synthetic Dyes', 'Non-GMO', 'Gluten-Free'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'How is Curcumin 95% + Piperine stronger than regular turmeric powder?',
        answer: 'Kitchen turmeric contains only ~2–3% curcumin and passes quickly through the gut. Our 95% standardized extract paired with Piperine delivers ~30× the concentration with dramatically higher cellular absorption.',
      },
      {
        question: 'Do you test for synthetic yellow adulterants or lead?',
        answer: 'Yes. Every export batch is lab-certified free of Metanil Yellow / synthetic dyes and tested via ICP-MS for strict lead/heavy-metal safety.',
      },
      {
        question: 'What is the minimum export order for Curcumin + Piperine?',
        answer: 'Standard export MOQ is 500 bottles (60N) for TATPURUSH brand or custom private-label OEM.',
      },
    ],
  },
  'tp-glutathione-ala-capsules': {
    ayurvedicOrClinicalClass: 'Master Intracellular Antioxidant, Skin Luminosity & Hepatic Detox Formula',
    plantPartOrSource: 'Bio-Fermented Reduced L-Glutathione (≥ 98%) + Pharmaceutical Alpha Lipoic Acid',
    activeMarkers: 'Reduced L-Glutathione Tripeptide + Dual-Soluble Alpha Lipoic Acid (ALA)',
    mechanismOfAction:
      'Reduced L-Glutathione directly neutralizes cellular free radicals, assists Phase II hepatic conjugation, and helps modulate melanin balance toward even-toned luminosity, while water- and lipid-soluble ALA regenerates oxidized glutathione back to its active reduced state.',
    typicalServingStrength: 'Synergistic Reduced L-Glutathione + ALA clinical complex (60N bottle)',
    bestTimeToTake: '1 capsule once or twice daily after a meal with water (pairs well with Vitamin C / Amla)',
    expectedTimeline: 'Cellular antioxidant wellness in 3–4 weeks; visible skin radiance over 8–12 weeks',
    storageAndStability: 'Keep tightly sealed in a cool, dry place below 25°C away from humidity.',
    dietaryProfile: ['Bio-Fermented Reduced Form', 'Non-GMO', 'Gluten-Free', 'No Artificial Colors', 'WHO-GMP'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'Why combine Alpha Lipoic Acid (ALA) with L-Glutathione?',
        answer: 'ALA is uniquely soluble in both water and fat and helps recycle spent glutathione as well as Vitamins C and E, maximizing intracellular antioxidant longevity.',
      },
      {
        question: 'How long does it take to see skin clarity improvements?',
        answer: 'Natural dermal cell turnover takes time; most consumers observe fresher, brighter, more even skin tone after 8–12 weeks alongside daily UV sunscreen protection.',
      },
      {
        question: 'Is this SKU popular for Middle East, APAC, and European OEM buyers?',
        answer: 'Yes. Glutathione + ALA is one of the fastest-growing beauty-from-within nutraceuticals in GCC, Southeast Asia, and EU markets, ready for private-label export from 500 bottles.',
      },
    ],
  },
  'tp-giloy-capsules': {
    ayurvedicOrClinicalClass: 'Amrita / Jvarahara · Classical Immunomodulator (API Vol. I)',
    plantPartOrSource: 'HPTLC-Authenticated Mature Tinospora cordifolia Stems',
    activeMarkers: 'Natural Bitters ≥ 3% (Tinosporide, Cordifolioside & Alkaloids)',
    mechanismOfAction:
      'Tinosporide and cordifolioside polysaccharides stimulate macrophage phagocytic vigilance, balance seasonal inflammatory signaling, and support hepatic and metabolic detoxification as an everyday Rasayana tonic.',
    typicalServingStrength: '500mg standardized Giloy stem extract per vegan HPMC capsule',
    bestTimeToTake: '1 capsule twice daily after meals with lukewarm water',
    expectedTimeline: 'Seasonal immune resilience builds steadily over 2–4 weeks of regular intake',
    storageAndStability: 'Store below 25°C in a dry environment with HDPE cap firmly closed.',
    dietaryProfile: ['100% Vegan HPMC', 'Species-Authenticated Stem', 'Non-GMO', 'Gluten-Free', 'AYUSH Certified'],
    masterCartonSpec: BOTTLE_60N_CARTON,
    faqs: [
      {
        question: 'How does TATPURUSH verify authentic Tinospora cordifolia?',
        answer: 'Every incoming stem lot undergoes pharmacognosy microscopy and HPTLC chromatographic fingerprinting to guarantee genuine Tinospora cordifolia free of adulterants.',
      },
      {
        question: 'Why choose Giloy Capsules over liquid Giloy juice?',
        answer: 'Capsules deliver exact standardized bitter potency with a 36-month shelf life, zero preservatives, and zero bitter liquid taste.',
      },
      {
        question: 'Should people with autoimmune conditions take Giloy?',
        answer: 'Because Giloy actively stimulates immune response, individuals with autoimmune disorders or on immunosuppressant therapy should consult their physician first.',
      },
    ],
  },
  'tp-slimming-tea': {
    ayurvedicOrClinicalClass: 'Thermogenic Metabolic Infusion · 100% Organic Green Tea & Ayurvedic Herbs',
    plantPartOrSource: '100% Organic Camellia sinensis Green Tea + Selected Ayurvedic Metabolic Herbs',
    activeMarkers: 'Natural Green Tea Catechins (EGCG) + Digestive Carminative Spice Botanicals',
    mechanismOfAction:
      'Organic green tea EGCG catechins support gentle natural thermogenesis and fat oxidation, while aromatic Ayurvedic botanicals (Garcinia, Ginger, Cinnamon, Fennel, Tulsi) promote light post-meal digestion and zero-calorie daily hydration.',
    typicalServingStrength: '25 individually wrapped staple-free herbal tea bags per retail carton',
    bestTimeToTake: '1 freshly steeped cup 30 minutes after breakfast and/or lunch (avoid late night)',
    expectedTimeline: 'Lighter post-meal comfort from day 1; steady metabolic wellness alongside balanced diet & activity',
    storageAndStability: 'Keep foil-sealed retail carton in a cool, dry pantry away from strong food odors.',
    dietaryProfile: ['100% Organic Green Tea Base', 'Zero Synthetic Laxatives', 'Sugar-Free', 'Staple-Free Tea Bags', 'Vegan'],
    masterCartonSpec: TEA_25N_CARTON,
    faqs: [
      {
        question: 'Does TATPURUSH Slimming Tea contain harsh laxatives like Senna?',
        answer: 'No. Our formula relies on 100% organic green tea catechins and gentle digestive Ayurvedic herbs for smooth daily metabolism without cramping or harsh laxative effects.',
      },
      {
        question: 'How should each tea bag be brewed for best flavor and catechins?',
        answer: 'Steep 1 bag in 150–200ml hot water (85–90°C, just off the boil) for 3–5 minutes. Avoid boiling water directly on green tea leaves to preserve delicate EGCG and crisp taste.',
      },
      {
        question: 'Can supermarkets and wellness brands order private-label Slimming Tea?',
        answer: 'Yes. Export MOQ is 1,000 retail boxes (25N each), available in official TATPURUSH boxes or custom multilingual OEM packaging.',
      },
    ],
  },
};

export function getProductDossier(productId: string): ProductDossierDetail {
  return (
    PRODUCT_DOSSIER_MAP[productId] || {
      ayurvedicOrClinicalClass: 'WHO-GMP Standardized Health & Wellness Formulation',
      plantPartOrSource: 'Authenticated Botanical & Nutraceutical Grade Actives',
      activeMarkers: 'HPTLC / HPLC Standardized Active Biomarkers',
      mechanismOfAction:
        'Formulated to deliver consistent, standardized bioactive markers supporting daily physiological wellness, antioxidant cellular defense, and balanced nutrition.',
      typicalServingStrength: 'Standardized daily serving per WHO-GMP specification',
      bestTimeToTake: 'After meals with water, or as advised by a healthcare professional',
      expectedTimeline: 'Steady wellness benefits develop over 4–8 weeks of consistent daily use',
      storageAndStability: 'Store below 25°C in a cool, dry place away from direct sunlight.',
      dietaryProfile: ['WHO-GMP Manufactured', 'Non-GMO', 'ICP-MS Heavy-Metal Tested', 'NABL COA Ready'],
      masterCartonSpec: BOTTLE_60N_CARTON,
      faqs: [
        {
          question: 'Is private-label OEM manufacturing available?',
          answer: 'Yes. TATPURUSH supports complete OEM custom packaging, multilingual labels, and regulatory export dossiers.',
        },
      ],
    }
  );
}
