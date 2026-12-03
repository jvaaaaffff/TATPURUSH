import { TATPURUSH_WELLNESS_PRODUCTS, TatpurushProduct } from './tatpurushProducts';
import heroSceneOne from '../assets/images/hero_ayurvedic_reel_one_1796184375762.webp';
import heroSceneTwo from '../assets/images/hero_ayurvedic_reel_two_1796184383370.webp';
import brandStabilityFacility from '../assets/images/brand_stability_facility_1796184385383.webp';
import wellnessRangeShowcase from '../assets/images/wellness_range_showcase_1796184384332.webp';

export interface FormulationItem {
  id: string;
  name: string;
  cartName: string;
  moq: string;
  shortDesc: string;
  division: 'tablets' | 'capsules' | 'liquids';
  botanicalName: string;
  standardization: string;
  packaging: string;
  hsCode: string;
  shelfLife: string;
  certifications: string[];
  imageUrl?: string;
  imageAlt?: string;
}

export const HERO_IMAGE_URL = heroSceneOne;

export const DIVISION_IMAGES = {
  tablets: '/assets/products/TATPURUSH_MESHASHRUNGI_TABLETS_1e793d90.webp',
  capsules: '/assets/products/TATPURUSH_ASHWAGANDHA_CAPSULES_6e35656d.webp',
  tea: '/assets/products/TATPURSH_SLIMMING_TEA_dbc726af.webp',
  syrup: wellnessRangeShowcase,
  powder: heroSceneTwo,
  extracts: brandStabilityFacility,
};

export function toFormulationItem(product: TatpurushProduct): FormulationItem {
  return {
    id: product.id,
    name: product.name,
    cartName: product.cartName,
    moq: product.moq,
    shortDesc: product.tagline,
    division:
      product.format === 'Tablets'
        ? 'tablets'
        : product.format === 'Capsules'
          ? 'capsules'
          : 'liquids',
    botanicalName: product.botanicalName,
    standardization: product.standardization,
    packaging: product.packaging,
    hsCode: product.hsCode,
    shelfLife: product.shelfLife,
    certifications: product.certifications,
    imageUrl: product.imageUrl,
    imageAlt: product.imageAlt,
  };
}

export const FEATURED_HERO_PRODUCT: TatpurushProduct =
  TATPURUSH_WELLNESS_PRODUCTS.find((p) => p.id === 'tp-ashwagandha-capsules') ||
  TATPURUSH_WELLNESS_PRODUCTS[0];

export const FEATURED_SHILAJIT: FormulationItem = toFormulationItem(
  FEATURED_HERO_PRODUCT
);

export const TABLETS_FORMULATIONS: FormulationItem[] =
  TATPURUSH_WELLNESS_PRODUCTS.filter((p) => p.format === 'Tablets').map(
    toFormulationItem
  );

export const CAPSULES_FORMULATIONS: FormulationItem[] =
  TATPURUSH_WELLNESS_PRODUCTS.filter((p) => p.format === 'Capsules').map(
    toFormulationItem
  );

export const LIQUIDS_AND_EXTRACTS: FormulationItem[] = [
  {
    id: 'liq-tulsi-syrup',
    name: 'Tulsi & Ginger Herbal Syrup',
    cartName: 'Tulsi & Ginger Herbal Syrup',
    moq: '1,000 Bottles',
    shortDesc: 'Sugar-free respiratory tonic in amber PET with measuring cap.',
    division: 'liquids',
    botanicalName: 'Ocimum tenuiflorum & Zingiber officinale',
    standardization: 'Aqueous Decoction 10:1 · Sugar-Free Base',
    packaging: '200ml Amber PET Bottle with Graduated Measuring Cap',
    hsCode: '3004.9019',
    shelfLife: '24 Months',
    certifications: ['WHO-GMP', 'AYUSH', 'ISO 22000'],
    imageUrl: DIVISION_IMAGES.syrup,
    imageAlt: 'TATPURUSH Tulsi and Ginger Herbal Syrup',
  },
  {
    id: 'liq-moringa-churna',
    name: 'Moringa & Triphala Churna',
    cartName: 'Moringa & Triphala Churna',
    moq: '250 kg',
    shortDesc: 'Micro-pulverized organic botanical powders in barrier pouches.',
    division: 'liquids',
    botanicalName: 'Moringa oleifera & Triphala Blend',
    standardization: '100-Mesh Micro-Pulverized · Moisture < 6%',
    packaging: '250g / 500g Foil-Lined Standup Barrier Pouches',
    hsCode: '1211.9099',
    shelfLife: '24 Months',
    certifications: ['NPOP Organic', 'WHO-GMP', 'COA Ready'],
    imageUrl: DIVISION_IMAGES.powder,
    imageAlt: 'TATPURUSH Moringa and Triphala Churna',
  },
  {
    id: 'liq-neem-amla',
    name: 'Neem & Amla Bulk Extracts',
    cartName: 'Neem & Amla Bulk Extracts',
    moq: '100 kg',
    shortDesc: 'Standardized spray-dried extracts for contract manufacturing.',
    division: 'liquids',
    botanicalName: 'Azadirachta indica & Emblica officinalis',
    standardization: 'Spray-Dried · Bitters 5% / Vitamin C & Tannins 30%',
    packaging: '25kg HDPE-Lined Export Fiber Drums',
    hsCode: '1302.1990',
    shelfLife: '36 Months',
    certifications: ['WHO-GMP', 'ISO 22000', 'MSDS & COA'],
    imageUrl: DIVISION_IMAGES.extracts,
    imageAlt: 'TATPURUSH Neem and Amla Bulk Extracts',
  },
];
