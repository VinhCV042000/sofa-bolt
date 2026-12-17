import { supabase } from 'src/lib/supabase';

import {
  BANHTRANG_IMAGES,
  BANHTRANG_NEWS,
  BANHTRANG_PRODUCTS,
  BANHTRANG_RECIPES,
  BANHTRANG_VILLAGES,
  type BanhTrangNews,
  type BanhTrangProduct,
  type BanhTrangRecipe,
  type BanhTrangVillage,
} from './banhtrang-data';

type HomeRow = {
  section: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  image_url: string | null;
  link: string | null;
  price: string | null;
  status: string;
  sort_order: number;
};

export type BanhTrangHomeContent = {
  banner: {
    eyebrow: string;
    description: string;
    image: string;
    ctaLink: string;
  } | null;
  products: BanhTrangProduct[];
  villages: BanhTrangVillage[];
  news: BanhTrangNews[];
  recipes: BanhTrangRecipe[];
};

const FALLBACK: BanhTrangHomeContent = {
  banner: null,
  products: BANHTRANG_PRODUCTS,
  villages: BANHTRANG_VILLAGES,
  news: BANHTRANG_NEWS,
  recipes: BANHTRANG_RECIPES,
};

export async function fetchBanhTrangHome(): Promise<BanhTrangHomeContent> {
  try {
    const { data, error } = await supabase
      .from('banh_trang_home_content')
      .select('*')
      .eq('status', 'published')
      .order('sort_order');

    if (error || !data?.length) return FALLBACK;

    const rows = data as HomeRow[];
    const banner = rows.find((row) => row.section === 'banner');

    return {
      banner: banner
        ? {
            eyebrow: banner.title,
            description: banner.description ?? '',
            image: banner.image_url || BANHTRANG_IMAGES.hero,
            ctaLink: banner.link || '#san-pham-noi-bat',
          }
        : null,
      products: rows
        .filter((row) => row.section === 'products')
        .map((row, index) => ({
          slug: row.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || `product-${index}`,
          name: row.title,
          category: row.subtitle ?? '',
          price: row.price ?? '',
          priceValue: 0,
          image: row.image_url || BANHTRANG_IMAGES.sheets,
          tag: '',
          description: row.description ?? '',
        })),
      villages: rows
        .filter((row) => row.section === 'villages')
        .map((row) => ({
          name: row.title,
          province: row.subtitle ?? '',
          description: row.description ?? '',
          image: row.image_url || BANHTRANG_IMAGES.stove,
        })),
      news: rows
        .filter((row) => row.section === 'news')
        .map((row) => ({
          title: row.title,
          category: row.subtitle ?? '',
          image: row.image_url || BANHTRANG_IMAGES.drying,
        })),
      recipes: rows
        .filter((row) => row.section === 'recipes')
        .map((row) => ({
          name: row.title,
          time: row.subtitle ?? '',
          image: row.image_url || BANHTRANG_IMAGES.spring,
        })),
    };
  } catch {
    return FALLBACK;
  }
}
