// Bánh Tráng Làng — ấm áp, chất liệu gạo, đất nung và xanh lá.
export const BANHTRANG_COLORS = {
  ink: '#3A2E23',
  inkSoft: '#8A7A67',
  charcoal: '#2E241B',
  clay: '#B4633A',
  clayDeep: '#8F4C2B',
  terracotta: '#C97B4E',
  leaf: '#5E7A46',
  leafDeep: '#44582F',
  gold: '#D9A441',
  cream: '#F7EFE2',
  rice: '#FBF6EC',
  line: 'rgba(58,46,35,.14)',
};

export const BANHTRANG_IMAGES = {
  hero: 'https://images.pexels.com/photos/8280898/pexels-photo-8280898.jpeg?auto=compress&cs=tinysrgb&w=1920',
  drying:
    'https://images.pexels.com/photos/8280859/pexels-photo-8280859.jpeg?auto=compress&cs=tinysrgb&w=1200',
  sheets:
    'https://images.pexels.com/photos/8280865/pexels-photo-8280865.jpeg?auto=compress&cs=tinysrgb&w=1000',
  mats: 'https://images.pexels.com/photos/8257871/pexels-photo-8257871.jpeg?auto=compress&cs=tinysrgb&w=1000',
  stove:
    'https://images.pexels.com/photos/18859372/pexels-photo-18859372.jpeg?auto=compress&cs=tinysrgb&w=1200',
  field:
    'https://images.pexels.com/photos/35105415/pexels-photo-35105415.jpeg?auto=compress&cs=tinysrgb&w=1100',
  spring:
    'https://images.pexels.com/photos/34623149/pexels-photo-34623149.jpeg?auto=compress&cs=tinysrgb&w=900',
  dipped:
    'https://images.pexels.com/photos/6646031/pexels-photo-6646031.jpeg?auto=compress&cs=tinysrgb&w=900',
  platter:
    'https://images.pexels.com/photos/6270776/pexels-photo-6270776.jpeg?auto=compress&cs=tinysrgb&w=900',
  hat: 'https://images.pexels.com/photos/13757405/pexels-photo-13757405.jpeg?auto=compress&cs=tinysrgb&w=1100',
  incense:
    'https://images.pexels.com/photos/14022440/pexels-photo-14022440.jpeg?auto=compress&cs=tinysrgb&w=1100',
  basket:
    'https://images.pexels.com/photos/39656159/pexels-photo-39656159.jpeg?auto=compress&cs=tinysrgb&w=1100',
};

export type BanhTrangProduct = {
  slug: string;
  name: string;
  category: string;
  price: string;
  priceValue: number;
  image: string;
  tag: string;
  description: string;
};

export const BANHTRANG_PRODUCTS: BanhTrangProduct[] = [
  {
    slug: 'banh-trang-me-duong',
    name: 'Bánh tráng mè đường',
    category: 'BÁNH TRÁNG TRUYỀN THỐNG',
    price: '65.000₫',
    priceValue: 65000,
    image: BANHTRANG_IMAGES.sheets,
    tag: 'Bán chạy',
    description: 'Vị ngọt nhẹ của đường, thơm mè rang — món ăn vặt lùi bếp quen thuộc của bao thế hệ.',
  },
  {
    slug: 'banh-trang-sau-rieng',
    name: 'Bánh tráng sầu riêng',
    category: 'BÁNH TRÁNG ĐẶC SẢN',
    price: '120.000₫',
    priceValue: 120000,
    image: BANHTRANG_IMAGES.mats,
    tag: 'Đặc sản',
    description: 'Tráng mỏng, phơi nắng thường, thơm lừng vị sầu riêng chín từ vườn cây quê hương.',
  },
  {
    slug: 'banh-da-tom-sa-te',
    name: 'Bánh đa tôm sa tế',
    category: 'BÁNH ĐA NƯỚNG',
    price: '85.000₫',
    priceValue: 85000,
    image: BANHTRANG_IMAGES.drying,
    tag: 'Mới ra lò',
    description: 'Nướng giòn rụm, cay nồng sa tế, đậm vị tôm đồng bằng — hợp để nhâm nhi cùng bạn bè.',
  },
];

export type BanhTrangVillage = {
  name: string;
  province: string;
  description: string;
  image: string;
};

export const BANHTRANG_VILLAGES: BanhTrangVillage[] = [
  {
    name: 'Làng tráng Trà Cuôn',
    province: 'Trà Vinh',
    description: 'Nghề tráng bánh tráng dừa hơn trăm năm bên bờ sông, từng chiếc đều phơi nắng thường.',
    image: BANHTRANG_IMAGES.stove,
  },
  {
    name: 'Làng bánh đa Mỹ Long',
    province: 'Bến Tre',
    description: 'Bánh đa tôm nướng trên than hồng, giòn tan, thơm mùi gạo mới và tôm đồng.',
    image: BANHTRANG_IMAGES.field,
  },
  {
    name: 'Làng nghề Trà Quang',
    province: 'Quảng Nam',
    description: 'Từng gia đình một lò, giữ trọn hơi ấm của bếp lửa và sự tỉ mỉ của người thợ.',
    image: BANHTRANG_IMAGES.hat,
  },
];

export type BanhTrangNews = {
  title: string;
  category: string;
  image: string;
};

export const BANHTRANG_NEWS: BanhTrangNews[] = [
  {
    title: 'Vì sao bánh tráng phơi nắng thường thơm hơn bánh công nghiệp?',
    category: 'KIẾN THỨC',
    image: BANHTRANG_IMAGES.drying,
  },
  {
    title: 'Một ngày trong lò bánh đa Mỹ Long: từ 3 giờ sáng đã vào việc',
    category: 'LÀNG NGHỀ',
    image: BANHTRANG_IMAGES.stove,
  },
  {
    title: 'Bảo quản bánh tráng bao lâu mới ngon? Mẹo từ chính người làm bánh',
    category: 'MẸO NHỎ',
    image: BANHTRANG_IMAGES.mats,
  },
];

export type BanhTrangRecipe = {
  name: string;
  time: string;
  image: string;
};

export const BANHTRANG_RECIPES: BanhTrangRecipe[] = [
  {
    name: 'Bánh tráng trộn Sài Gòn',
    time: '15 phút',
    image: BANHTRANG_IMAGES.spring,
  },
  {
    name: 'Bánh tráng nướng bò khô',
    time: '20 phút',
    image: BANHTRANG_IMAGES.platter,
  },
  {
    name: 'Cuốn tôm chua ngọt chấm mắm',
    time: '25 phút',
    image: BANHTRANG_IMAGES.dipped,
  },
];
