import { TATPURUSH_WELLNESS_PRODUCTS, TatpurushProduct } from './tatpurushProducts';
import heroSceneOne from '../assets/images/hero_ayurvedic_reel_one_1796184375762.webp';
import heroSceneTwo from '../assets/images/hero_ayurvedic_reel_two_1796184383370.webp';
import brandStabilityFacility from '../assets/images/brand_stability_facility_1796184385383.webp';
import wellnessRangeShowcase from '../assets/images/wellness_range_showcase_1796184384332.webp';

export { LIQUIDS_AND_EXTRACTS } from './liquidsAndExtracts';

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
