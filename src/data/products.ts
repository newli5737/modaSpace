import { Product, ProductCategory } from '../types/showroom';
import { Language } from '../i18n/translations';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Living Room',
  'Dining Room',
  'Bedroom',
  'Lighting',
  'Accessories',
];

export const PRODUCTS: Product[] = [
  {
    id: 'oslo-modular-sofa',
    name: 'Oslo Modular Sofa',
    category: 'Living Room',
    price: 1890,
    shortDescription: 'Low-profile modular seating in warm oatmeal bouclé with an oak plinth.',
    description:
      'Designed for relaxed living, featuring clean lines, premium upholstery and modular flexibility.',
    dimensions: '285 cm W × 104 cm D × 72 cm H',
    materials: 'Oatmeal bouclé upholstery, kiln-dried solid white oak base, high-resilience foam core',
    imageUrl: '/images/products/oslo-modular-sofa.jpg',
    sceneId: 'living-room',
    vi: {
      name: 'Sofa Mô-đun Oslo',
      shortDescription: 'Sofa mô-đun dáng thấp bọc vải bouclé màu yến mạch trên bệ gỗ sồi.',
      description:
        'Thiết kế hướng đến sự thư giãn thoải mái với đường nét tối giản, chất liệu bọc cao cấp và khả năng ghép mô-đun linh hoạt.',
      dimensions: 'Rộng 285 cm × Sâu 104 cm × Cao 72 cm',
      materials: 'Vải bouclé màu yến mạch, khung đế gỗ sồi trắng nguyên khối sấy khô, đệm mút đàn hồi cao',
    },
  },
  {
    id: 'forma-coffee-table',
    name: 'Forma Coffee Table',
    category: 'Living Room',
    price: 590,
    shortDescription: 'Sculptural honed travertine table with softly beveled organic edges.',
    description:
      'A sculptural centerpiece crafted with natural materials and minimalist proportions.',
    dimensions: '130 cm W × 82 cm D × 34 cm H',
    materials: 'Natural ash wood top, honed matte mineral finish',
    imageUrl: '/images/products/forma-coffee-table.jpg',
    sceneId: 'living-room',
    vi: {
      name: 'Bàn Trà Forma',
      shortDescription: 'Bàn trà điêu khắc với mặt bàn bo cạnh mềm mại và tỷ lệ tự nhiên.',
      description:
        'Điểm nhấn điêu khắc trung tâm phòng khách được chế tác từ vật liệu tự nhiên với tỷ lệ tối giản.',
      dimensions: 'Rộng 130 cm × Sâu 82 cm × Cao 34 cm',
      materials: 'Mặt gỗ tần bì tự nhiên, hoàn thiện bề mặt khoáng mờ',
    },
  },
  {
    id: 'nordic-linen-armchair',
    name: 'Nordic Linen Armchair',
    category: 'Living Room',
    price: 780,
    shortDescription: 'Tailored white oak frame paired with breathable Belgian linen cushions.',
    description:
      'An understated reading and conversation chair balancing crisp timber joinery with generous cushion depth.',
    dimensions: '76 cm W × 82 cm D × 74 cm H',
    materials: 'Solid European white oak, Belgian flax linen removable covers',
    imageUrl: '/images/products/nordic-linen-armchair.jpg',
    sceneId: 'showroom',
    vi: {
      name: 'Ghế Thư Giãn Vải Lanh Nordic',
      shortDescription: 'Khung gỗ sồi trắng kết hợp đệm vải lanh Bỉ thoáng khí.',
      description:
        'Chiếc ghế đọc sách và trò chuyện tinh giản, cân bằng giữa khớp mộng gỗ sắc nét và độ sâu đệm êm ái.',
      dimensions: 'Rộng 76 cm × Sâu 82 cm × Cao 74 cm',
      materials: 'Gỗ sồi trắng châu Âu nguyên khối, vỏ đệm vải lanh Bỉ tháo rời được',
    },
  },
  {
    id: 'kanso-oak-dining-table',
    name: 'Kanso Oak Dining Table',
    category: 'Dining Room',
    price: 1640,
    shortDescription: 'Architectural solid oak dining table designed for eight guests.',
    description:
      'Built from wide-plank European white oak with gently chamfered edges and recessed trestle supports for generous legroom.',
    dimensions: '240 cm W × 100 cm D × 75 cm H',
    materials: 'FSC-certified solid white oak, matte plant-oil finish',
    imageUrl: '/images/products/kanso-oak-dining-table.jpg',
    sceneId: 'dining-room',
    vi: {
      name: 'Bàn Ăn Gỗ Sồi Kanso',
      shortDescription: 'Bàn ăn gỗ sồi nguyên khối dáng kiến trúc dành cho tám người.',
      description:
        'Chế tác từ ván gỗ sồi trắng châu Âu bản lớn với cạnh vát nhẹ và chân chữ T lùi vào trong tạo khoảng để chân rộng rãi.',
      dimensions: 'Dài 240 cm × Rộng 100 cm × Cao 75 cm',
      materials: 'Gỗ sồi trắng nguyên khối chứng nhận FSC, phủ dầu thực vật mờ',
    },
  },
  {
    id: 'sora-dining-chair',
    name: 'Sora Dining Chair',
    category: 'Dining Room',
    price: 340,
    shortDescription: 'Steam-bent oak backrest with a hand-woven paper cord seat.',
    description:
      'Ergonomic curvature and tactile natural materials make Sora comfortable through long evening gatherings.',
    dimensions: '52 cm W × 50 cm D × 78 cm H',
    materials: 'Solid white oak, natural Danish paper cord seat',
    imageUrl: '/images/products/sora-dining-chair.jpg',
    sceneId: 'dining-room',
    vi: {
      name: 'Ghế Ăn Sora',
      shortDescription: 'Tựa lưng gỗ sồi uốn hơi nước kết hợp mặt ngồi đan dây giấy thủ công.',
      description:
        'Độ cong công thái học cùng vật liệu tự nhiên giúp Sora luôn dễ chịu suốt những buổi quây quần dài.',
      dimensions: 'Rộng 52 cm × Sâu 50 cm × Cao 78 cm',
      materials: 'Gỗ sồi trắng nguyên khối, mặt ngồi đan dây giấy Đan Mạch tự nhiên',
    },
  },
  {
    id: 'atelier-platform-bed',
    name: 'Atelier Platform Bed',
    category: 'Bedroom',
    price: 2150,
    shortDescription: 'Low architectural timber bed with an integrated upholstered headboard.',
    description:
      'Calm proportions and warm natural textures anchor the bedroom with quiet visual weight and recessed floor clearance.',
    dimensions: '198 cm W × 222 cm D × 92 cm H (Queen)',
    materials: 'Smoked white oak frame, textured stone-washed linen headboard',
    imageUrl: '/images/products/atelier-platform-bed.jpg',
    sceneId: 'bedroom',
    vi: {
      name: 'Giường Bệt Atelier',
      shortDescription: 'Giường gỗ dáng thấp kiến trúc với đầu giường bọc vải tích hợp.',
      description:
        'Tỷ lệ điềm tĩnh cùng bề mặt vật liệu ấm áp tạo điểm tựa vững chãi và thoáng đãng cho phòng ngủ.',
      dimensions: 'Rộng 198 cm × Dài 222 cm × Cao 92 cm (Cỡ Queen)',
      materials: 'Khung gỗ sồi hun khói, đầu giường bọc vải lanh giặt đá tự nhiên',
    },
  },
  {
    id: 'vero-lounge-chair',
    name: 'Vero Lounge Chair',
    category: 'Bedroom',
    price: 920,
    shortDescription: 'Wide low-slung accent chair in saddle leather and smoked oak.',
    description:
      'Positioned beside sunlit windows or bedroom corners, Vero offers relaxed posture with vegetable-tanned leather that deepens over time.',
    dimensions: '79 cm W × 85 cm D × 71 cm H',
    materials: 'Full-grain cognac saddle leather, smoked oak frame',
    imageUrl: '/images/products/vero-lounge-chair.jpg',
    sceneId: 'bedroom',
    vi: {
      name: 'Ghế Bành Vero',
      shortDescription: 'Ghế thư giãn bản rộng kết hợp da thuộc yên ngựa và gỗ sồi hun khói.',
      description:
        'Đặt bên khung cửa sổ đón nắng hoặc góc phòng ngủ, Vero mang lại tư thế ngả lưng tự nhiên với lớp da thuộc thảo mộc lên màu đẹp theo thời gian.',
      dimensions: 'Rộng 79 cm × Sâu 85 cm × Cao 71 cm',
      materials: 'Da bò nguyên tấm màu cognac, khung gỗ sồi hun khói',
    },
  },
  {
    id: 'arc-floor-lamp',
    name: 'Arc Floor Lamp',
    category: 'Lighting',
    price: 320,
    shortDescription: 'Slender brushed bronze stem with a warm linen drum diffuser.',
    description:
      'Elegant ambient lighting designed to complement contemporary interiors.',
    dimensions: '42 cm Shade Ø × 168 cm H',
    materials: 'Brushed bronze steel stem, weighted travertine base, raw linen shade',
    imageUrl: '/images/products/arc-floor-lamp.jpg',
    sceneId: 'living-room',
    vi: {
      name: 'Đèn Sàn Arc',
      shortDescription: 'Thân đèn đồng xước thanh mảnh đi kèm chao vải lanh tán sáng ấm áp.',
      description:
        'Ánh sáng gián tiếp thanh lịch được thiết kế để hòa quyện vào các không gian nội thất đương đại.',
      dimensions: 'Đường kính chao 42 cm × Cao 168 cm',
      materials: 'Thân thép mạ đồng xước, chân đế đá đối trọng, chao đèn vải lanh mộc',
    },
  },
  {
    id: 'luma-pendant-light',
    name: 'Luma Pendant Light',
    category: 'Lighting',
    price: 410,
    shortDescription: 'Carved alabaster dome suspended from a slender brushed brass rod.',
    description:
      'Natural mineral veining filters light into a soft, glare-free downward wash ideal for dining tables and bedside alcoves.',
    dimensions: '36 cm Ø × 22 cm H',
    materials: 'Honed Spanish alabaster, aged brushed brass hardware',
    imageUrl: '/images/products/luma-pendant-light.jpg',
    sceneId: 'bedroom',
    vi: {
      name: 'Đèn Thả Luma',
      shortDescription: 'Chao đèn vòm tối giản treo trên thanh kim loại đồng xước thanh mảnh.',
      description:
        'Chất liệu tán sáng tự nhiên lọc ánh sáng thành vầng sáng dịu không chói, phù hợp cho bàn ăn và góc đầu giường.',
      dimensions: 'Đường kính 36 cm × Cao 22 cm',
      materials: 'Đá thạch cao Tây Ban Nha mài mờ, phụ kiện đồng thau xước cổ điển',
    },
  },
  {
    id: 'solis-ceramic-vessel',
    name: 'Solis Ceramic Vessel',
    category: 'Accessories',
    price: 145,
    shortDescription: 'Hand-thrown stoneware architectural vessel in matte sandstone.',
    description:
      'Subtle horizontal wheel marks and an unglazed mineral exterior bring organic warmth to dining tables and credenzas.',
    dimensions: '24 cm Ø × 32 cm H',
    materials: 'High-fired raw stoneware ceramic',
    imageUrl: '/images/products/solis-ceramic-vessel.jpg',
    sceneId: 'dining-room',
    vi: {
      name: 'Bình Gốm Solis',
      shortDescription: 'Bình gốm sành vuốt tay thủ công sắc đá sa thạch mờ.',
      description:
        'Những đường vân xoay nhẹ nhàng và bề mặt gốm mộc không men mang lại nét ấm áp tự nhiên cho bàn ăn và tủ trang trí.',
      dimensions: 'Đường kính 24 cm × Cao 32 cm',
      materials: 'Gốm sành thô nung nhiệt độ cao',
    },
  },
  {
    id: 'tactile-wool-throw',
    name: 'Tactile Wool Throw',
    category: 'Accessories',
    price: 165,
    shortDescription: 'Undyed merino and alpaca herringbone weave in warm ecru.',
    description:
      'Loomed without synthetic dyes to preserve the natural tonal depth of raw wool fibers.',
    dimensions: '140 cm × 200 cm',
    materials: '70% undyed merino wool, 30% alpaca',
    imageUrl: '/images/products/tactile-wool-throw.jpg',
    sceneId: 'bedroom',
    vi: {
      name: 'Chăn Dệt Len Tactile',
      shortDescription: 'Chăn dệt họa tiết xương cá từ len merino và alpaca không nhuộm.',
      description:
        'Được dệt hoàn toàn không dùng phẩm nhuộm tổng hợp nhằm giữ trọn sắc độ tự nhiên của sợi len nguyên bản.',
      dimensions: '140 cm × 200 cm',
      materials: '70% len merino không nhuộm, 30% sợi alpaca',
    },
  },
  {
    id: 'travertine-side-table',
    name: 'Travertine Side Table',
    category: 'Accessories',
    price: 460,
    shortDescription: 'Compact round oak side table supported by slender blackened steel legs.',
    description:
      'Compact architectural presence designed to sit effortlessly beside sofas, reading chairs, or platform beds.',
    dimensions: '46 cm Ø × 52 cm H',
    materials: 'Solid white oak top, matte blackened steel tripod base',
    imageUrl: '/images/products/travertine-side-table.jpg',
    sceneId: 'showroom',
    vi: {
      name: 'Bàn Phụ Tròn Travertine',
      shortDescription: 'Bàn phụ mặt tròn nhỏ gọn nâng đỡ bởi chân thép đen mảnh.',
      description:
        'Thiết kế nhỏ gọn mang tỷ lệ kiến trúc tinh tế, dễ dàng đặt cạnh sofa, ghế đọc sách hoặc đầu giường.',
      dimensions: 'Đường kính 46 cm × Cao 52 cm',
      materials: 'Mặt gỗ sồi trắng nguyên khối, chân ba chạc thép sơn đen mờ',
    },
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getLocalizedProduct(product: Product, lang: Language) {
  if (lang === 'vi') {
    return {
      ...product,
      name: product.vi.name,
      shortDescription: product.vi.shortDescription,
      description: product.vi.description,
      dimensions: product.vi.dimensions,
      materials: product.vi.materials,
    };
  }
  return product;
}

export function formatDemoPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
}
