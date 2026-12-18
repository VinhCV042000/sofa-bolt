import { useEffect, useState } from 'react';

import { CONFIG } from 'src/config-global';

import heroImg from 'src/assets/banh-da-home/hero-rice-paper.webp';
import craftImg from 'src/assets/banh-da-home/craft-village.webp';
import featuredImg from 'src/assets/banh-da-home/featured-products.webp';
import recipeImg from 'src/assets/banh-da-home/recipe-banh-trang-nuong.webp';

// ----------------------------------------------------------------------

export type BanhDaBlock = {
  id: string;
  section: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tag: string;
  price: string;
  link_label: string;
  link_href: string;
  status: string;
  sort_order: number;
};

export type BanhDaSlide = {
  kicker: string;
  firstLine: string;
  secondLine: string;
  description: string;
  image: string;
  imageAlt: string;
  note: string;
  target: string;
  action: string;
};

export type BanhDaProduct = {
  name: string;
  note: string;
  tag: string;
  price: string;
  image: string;
  keywords: string;
};

export type BanhDaStory = {
  category: string;
  title: string;
  excerpt: string;
  image: string;
  keywords: string;
};

export type BanhDaRecipe = {
  title: string;
  subtitle: string;
  time: string;
  image: string;
  tag: string;
  keywords: string;
};

// Ảnh tĩnh kèm sẵn trong app — DB lưu tên ảnh, mapper đổi thành src thật.
const images: Record<string, string> = {
  'hero-rice-paper': heroImg,
  'craft-village': craftImg,
  'featured-products': featuredImg,
  'recipe-banh-trang-nuong': recipeImg,
};

// ----------------------------------------------------------------------
// Dữ liệu mẫu — dùng khi bảng trống hoặc chưa đọc được từ Supabase

const fallbackSlides: BanhDaSlide[] = [
  {
    kicker: 'TỪ HẠT GẠO QUÊ NHÀ',
    firstLine: 'Mỏng một tấm,',
    secondLine: 'đậm một miền quê.',
    description:
      'Bánh đa, bánh tráng và những câu chuyện nhỏ từ căn bếp Việt — mộc mạc, gần gũi, luôn có cách để ngon hơn.',
    image: images['hero-rice-paper'],
    imageAlt: 'Tấm bánh tráng gạo được phơi dưới nắng nhẹ',
    note: 'Vị quê được kể bằng những điều giản dị',
    target: 'featured',
    action: 'Khám phá bánh quê',
  },
  {
    kicker: 'BÀN TAY GIỮ NGHỀ',
    firstLine: 'Một mẻ bánh,',
    secondLine: 'bao điều thân thuộc.',
    description:
      'Từ hạt gạo, làn nước đến nắng trên sân phơi — mỗi công đoạn góp một phần vào hương vị quen mà thương.',
    image: images['craft-village'],
    imageAlt: 'Không gian làm nghề bánh truyền thống',
    note: 'Chuyện nghề bắt đầu từ hạt gạo',
    target: 'villages',
    action: 'Ghé thăm làng nghề',
  },
  {
    kicker: 'GỢI Ý MÓN NGON',
    firstLine: 'Thêm chút lửa,',
    secondLine: 'thêm chút vui.',
    description:
      'Một chiếc bánh giòn rụm, vài nguyên liệu thân quen — món ăn vặt tuổi thơ có thể bắt đầu ngay trong căn bếp nhà mình.',
    image: images['recipe-banh-trang-nuong'],
    imageAlt: 'Món bánh tráng nướng vàng giòn vừa hoàn thành',
    note: 'Món ngon dễ làm cho buổi xế chiều',
    target: 'recipes',
    action: 'Xem công thức',
  },
];

const fallbackProducts: BanhDaProduct[] = [
  {
    name: 'Bánh đa gạo nướng',
    note: 'Thơm giòn · dùng ăn vặt hoặc ăn kèm',
    tag: 'Bánh quê',
    price: 'Từ 35.000₫',
    image: images['featured-products'],
    keywords: 'bánh đa gạo nướng giòn thơm',
  },
  {
    name: 'Bánh tráng mỏng',
    note: 'Mềm dai · cuốn rau, thịt và món chấm',
    tag: 'Bánh cuốn',
    price: 'Từ 29.000₫',
    image: images['hero-rice-paper'],
    keywords: 'bánh tráng mỏng cuốn mềm dai',
  },
  {
    name: 'Bánh đa mè rang',
    note: 'Bùi thơm · chút mè cho vị thêm vui',
    tag: 'Mè rang',
    price: 'Từ 39.000₫',
    image: images['craft-village'],
    keywords: 'bánh đa mè rang bùi thơm',
  },
];

const fallbackStories: BanhDaStory[] = [
  {
    category: 'CHUYỆN NGHỀ',
    title: 'Nắng, gió và chiếc bánh nằm yên trên phên tre',
    excerpt: 'Một lát cắt nhỏ về nhịp làm bánh và những bàn tay tỉ mỉ.',
    image: images['craft-village'],
    keywords: 'làng nghề phơi bánh nắng gió phên tre',
  },
  {
    category: 'GÓC BẾP',
    title: 'Bánh đa quê mình: ăn thế nào cũng thấy thân quen',
    excerpt: 'Từ món ăn vặt đến bữa cơm nhà, chiếc bánh có nhiều cách để góp vui.',
    image: images['featured-products'],
    keywords: 'bánh đa món ăn bữa cơm quê',
  },
  {
    category: 'MẸO NHỎ',
    title: 'Giữ bánh giòn lâu bằng vài thói quen đơn giản',
    excerpt: 'Cách cất bánh gọn gàng để hương vị còn nguyên sau khi mở gói.',
    image: images['hero-rice-paper'],
    keywords: 'bảo quản bánh giòn cất giữ',
  },
];

const fallbackRecipes: BanhDaRecipe[] = [
  {
    title: 'Bánh tráng nướng giòn rụm',
    subtitle: 'Món xế chiều vui miệng, dễ biến tấu theo khẩu vị nhà mình.',
    time: '15 phút',
    image: images['recipe-banh-trang-nuong'],
    tag: 'Dễ làm',
    keywords: 'bánh tráng nướng trứng hành món ăn vặt',
  },
];

const fallbackPopularSearches = ['bánh tráng nướng', 'bánh đa gạo', 'cách bảo quản'];

const fallbackVillage = {
  title: 'Giữ một nghề,|giữ một miền thương.',
  kicker: 'CHUYỆN TỪ PHÊN BÁNH',
  description:
    'Một tấm bánh mỏng mang theo nhiều điều: mùa gạo, nhịp tay người thợ và khoảng nắng vừa đủ trên sân nhà.',
  image: images['craft-village'],
  action: 'Đọc thêm chuyện nghề',
};

const fallbackCta = {
  title: 'Vị quê đi xa,|nhờ người thương kể.',
  kicker: 'CÙNG NHAU KỂ CHUYỆN',
  description:
    'Bạn muốn hỏi về sản phẩm, chia sẻ câu chuyện làng nghề hay gợi ý một món ngon? Để lại lời nhắn nhé.',
};

// ----------------------------------------------------------------------

async function fetchBlocks(): Promise<BanhDaBlock[] | null> {
  try {
    const { createClient } = await import('@supabase/supabase-js');
    const supabase = createClient(CONFIG.supabase.url, CONFIG.supabase.key);
    const { data, error } = await supabase
      .from('banh_da_home_blocks')
      .select('*')
      .eq('status', 'published')
      .order('sort_order');

    if (error) return null;
    return (data ?? []) as BanhDaBlock[];
  } catch {
    return null;
  }
}

function mapSlides(blocks: BanhDaBlock[]): BanhDaSlide[] {
  return blocks
    .filter((block) => block.section === 'banner')
    .map((block) => {
      const [kicker = '', firstLine = '', secondLine = ''] = block.title.split('|');
      return {
        kicker,
        firstLine,
        secondLine,
        description: block.description,
        image: images[block.image] ?? block.image,
        imageAlt: block.tag,
        note: block.subtitle,
        target: block.link_href || 'featured',
        action: block.link_label || 'Khám phá',
      };
    });
}

function mapProducts(blocks: BanhDaBlock[]): BanhDaProduct[] {
  return blocks
    .filter((block) => block.section === 'product')
    .map((block) => ({
      name: block.title,
      note: block.subtitle,
      tag: block.tag,
      price: block.price,
      image: images[block.image] ?? block.image,
      keywords: block.description,
    }));
}

function mapStories(blocks: BanhDaBlock[]): BanhDaStory[] {
  return blocks
    .filter((block) => block.section === 'story')
    .map((block) => ({
      category: block.subtitle,
      title: block.title,
      excerpt: block.description,
      image: images[block.image] ?? block.image,
      keywords: block.title,
    }));
}

function mapRecipes(blocks: BanhDaBlock[]): BanhDaRecipe[] {
  return blocks
    .filter((block) => block.section === 'recipe')
    .map((block) => ({
      title: block.title,
      subtitle: block.description,
      time: block.subtitle,
      image: images[block.image] ?? block.image,
      tag: block.tag || 'Dễ làm',
      keywords: block.title,
    }));
}

function mapPopularSearches(blocks: BanhDaBlock[]): string[] {
  const search = blocks.find((block) => block.section === 'search');
  if (!search) return fallbackPopularSearches;
  return [search.title, search.subtitle, search.description].filter(Boolean);
}

function mapVillage(blocks: BanhDaBlock[]) {
  const village = blocks.find((block) => block.section === 'village');
  if (!village) return fallbackVillage;
  return {
    title: village.title,
    kicker: village.subtitle,
    description: village.description,
    image: images[village.image] ?? village.image,
    action: village.link_label || 'Đọc thêm chuyện nghề',
  };
}

function mapCta(blocks: BanhDaBlock[]) {
  const cta = blocks.find((block) => block.section === 'cta');
  if (!cta) return fallbackCta;
  return {
    title: cta.title,
    kicker: cta.subtitle,
    description: cta.description,
  };
}

export type BanhDaContent = {
  slides: BanhDaSlide[];
  products: BanhDaProduct[];
  stories: BanhDaStory[];
  recipes: BanhDaRecipe[];
  popularSearches: string[];
  village: typeof fallbackVillage;
  cta: typeof fallbackCta;
};

function toContent(blocks: BanhDaBlock[] | null): BanhDaContent {
  if (!blocks || blocks.length === 0) {
    return {
      slides: fallbackSlides,
      products: fallbackProducts,
      stories: fallbackStories,
      recipes: fallbackRecipes,
      popularSearches: fallbackPopularSearches,
      village: fallbackVillage,
      cta: fallbackCta,
    };
  }
  return {
    slides: mapSlides(blocks).length ? mapSlides(blocks) : fallbackSlides,
    products: mapProducts(blocks).length ? mapProducts(blocks) : fallbackProducts,
    stories: mapStories(blocks).length ? mapStories(blocks) : fallbackStories,
    recipes: mapRecipes(blocks).length ? mapRecipes(blocks) : fallbackRecipes,
    popularSearches: mapPopularSearches(blocks),
    village: mapVillage(blocks),
    cta: mapCta(blocks),
  };
}

export function useBanhDaContent(): BanhDaContent {
  const [content, setContent] = useState<BanhDaContent>(() => toContent(null));

  useEffect(() => {
    let cancelled = false;
    fetchBlocks().then((blocks) => {
      if (!cancelled && blocks) setContent(toContent(blocks));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return content;
}

export async function sendBanhDaMessage(input: {
  name: string;
  email: string;
  message: string;
  interest: string;
}): Promise<{ ok: boolean }> {
  try {
    const { createClient } = await import('@supabase/supabase-js');
    const supabase = createClient(CONFIG.supabase.url, CONFIG.supabase.key);
    const { error } = await supabase.from('banh_da_contact_messages').insert({
      name: input.name,
      email: input.email,
      message: input.message,
      interest: input.interest || null,
    });
    return { ok: !error };
  } catch {
    return { ok: false };
  }
}
