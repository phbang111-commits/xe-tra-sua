export const SHOP_INFO = {
  name: 'Trò Chuyện Cũ',
  tagline: 'Xe Trà Sữa Ký Ức & Nhà Làm',
  founderQuote:
    '“Một xe trà nhỏ dưới ánh đèn vàng, hai ly trà sữa mát lạnh và những câu chuyện cũ kể mãi chẳng hết.”',
  storyTitle: 'Câu chuyện của xe trà sữa Trò Chuyện Cũ',
  storyParagraphs: [
    'Trò Chuyện Cũ bắt đầu từ niềm yêu thích rất giản dị: cảm giác dừng chân bên một góc phố quen sau giờ học, giờ làm, cầm trên tay ly trà sữa thơm đậm vị trà và trò chuyện rôm rả cùng người thương hay bạn cũ.',
    'Không chạy theo công thức công nghiệp, mỗi ly nước tại Trò Chuyện Cũ đều được tự tay chọn lá trà, nấu trân châu từng mẻ nhỏ và căn chỉnh độ ngọt dịu nhẹ để bạn uống một lần là nhớ mãi hương vị mộc mạc, tử tế.'
  ],
  ingredients: [
    {
      icon: '🍃',
      title: 'Lá trà ủ mới mỗi sáng',
      desc: 'Hồng trà, Ô long nướng và trà Thái xanh nguyên lá tuyển chọn, ủ tươi mỗi ngày — tuyệt đối không dùng bột pha sẵn.'
    },
    {
      icon: '🍯',
      title: 'Trân châu đường đen thủ công',
      desc: 'Nấu chậm suốt 60 phút với đường đen mật mía để hạt trân châu luôn bóng mượt, dẻo mềm và dậy mùi caramel tự nhiên.'
    },
    {
      icon: '🥛',
      title: 'Sữa tươi & Kem béo dịu nhẹ',
      desc: 'Tỷ lệ pha cân bằng giữa vị chát nhẹ của trà và độ béo mịn của sữa, thơm ngon mà không gây ngấy.'
    },
    {
      icon: '🍑',
      title: 'Trái cây tươi trong ngày',
      desc: 'Đào miếng giòn ngọt, cam vàng, sả đập dập và mứt dâu tằm Đà Lạt rim nhà làm — mát lành chuẩn vị tự nhiên.'
    }
  ],
  processSteps: [
    {
      step: '01',
      title: 'Ủ trà chuẩn nhiệt độ',
      desc: 'Mỗi dòng trà được ủ ở nhiệt độ nước và thời gian riêng để chiết xuất trọn vẹn hương thơm, giữ hậu vị thanh ngọt.'
    },
    {
      step: '02',
      title: 'Nấu topping từng mẻ nhỏ',
      desc: 'Trân châu và thạch chỉ nấu đủ dùng trong 3–4 giờ để luôn giữ độ dẻo giòn ngon nhất, không dùng lại qua ngày.'
    },
    {
      step: '03',
      title: 'Lắc tay theo đúng gu bạn',
      desc: 'Pha chế liền tay khi khách gọi, tùy chỉnh chuẩn mức đường – mức đá và lắc mạnh để lớp trà sữa hòa quyện sánh mịn.'
    },
    {
      step: '04',
      title: 'Trao ly trà & Giữ câu chuyện',
      desc: 'Đóng nắp cẩn thận, gửi trao tận tay cùng một lời hỏi thăm thân quen để buổi chiều của bạn thêm dịu dàng.'
    }
  ],
  openHours: '09:00 – 22:00 (Mỗi ngày)',
  address: 'Góc ngã tư Nguyễn Trãi – Q.5, TP.HCM (Xe đẩy gỗ đèn vàng Trò Chuyện Cũ)',
  phone: '0909 777 888',
  zalo: 'https://zalo.me/0909777888',
  promoBanner: 'Trò Chuyện Cũ • Ưu đãi xe trà: Mua 3 ly bất kỳ tặng 1 phần Trân châu đường đen!'
};

export const CATEGORIES = [
  { id: 'all', label: 'Tất cả món' },
  { id: 'best-seller', label: 'Bán chạy nhất' },
  { id: 'tra-sua', label: 'Trà Sữa' },
  { id: 'tra-trai-cay', label: 'Trà Trái Cây' }
];

export const SIZES = [
  { id: 'M', label: 'Size M (500ml)', extraPrice: 0 },
  { id: 'L', label: 'Size L (700ml)', extraPrice: 6000 }
];

export const SUGAR_LEVELS = ['100% (Chuẩn)', '70% (Ít ngọt)', '50% (Vừa)', '30% (Nhẹ)', '0% (Không đường)'];
export const ICE_LEVELS = ['100% (Bình thường)', '70% (Ít đá)', '50% (Vừa)', 'Đá riêng'];

export const TOPPINGS = [
  { id: 'tran-chau-den', name: 'Trân châu đường đen', price: 5000 },
  { id: 'tran-chau-trang', name: 'Trân châu trắng 3Q', price: 6000 },
  { id: 'thach-pho-mai', name: 'Thạch phô mai tươi (4 viên)', price: 7000 },
  { id: 'banh-flan', name: 'Bánh flan trứng gà', price: 8000 },
  { id: 'kem-cheese', name: 'Lớp kem cheese mặn', price: 8000 }
];

export const DEFAULT_MENU = [
  {
    id: 'ts-duong-den',
    name: 'Trà Sữa Trân Châu Đường Đen',
    category: 'tra-sua',
    priceM: 25000,
    bestSeller: true,
    badge: 'Best Seller',
    image: '/assets/brown-sugar-boba.jpg',
    description: 'Sữa tươi béo mịn hòa quyện đường đen nấu thủ công thơm lừng cùng trân châu dẻo mềm.'
  },
  {
    id: 'ts-thai-xanh',
    name: 'Trà Sữa Thái Xanh',
    category: 'tra-sua',
    priceM: 22000,
    bestSeller: true,
    badge: 'Được yêu thích',
    image: '/assets/thai-green-tea.jpg',
    description: 'Trà Thái xanh chuẩn vị đậm đà, thơm mùi thảo mộc nhẹ, uống mát lạnh cực đã.'
  },
  {
    id: 'tra-dao-cam-sa',
    name: 'Trà Đào Cam Sả',
    category: 'tra-trai-cay',
    priceM: 25000,
    bestSeller: true,
    badge: 'Giải nhiệt',
    image: '/assets/peach-orange-tea.jpg',
    description: 'Hồng trà ủ mới mỗi ngày kết hợp đào miếng giòn ngọt, cam vàng tươi và sả đập dập.'
  },
  {
    id: 'ts-truyen-thong',
    name: 'Trà Sữa Truyền Thống Nhà Làm',
    category: 'tra-sua',
    priceM: 20000,
    bestSeller: true,
    badge: 'Giá sinh viên',
    image: '/assets/brown-sugar-boba.jpg',
    description: 'Hồng trà đậm vị pha cùng bột sữa béo vừa phải, không ngấy, chuẩn vị xe trà tuổi thơ.'
  },
  {
    id: 'ts-olong-nuong',
    name: 'Trà Sữa Ô Long Nướng',
    category: 'tra-sua',
    priceM: 26000,
    bestSeller: false,
    badge: 'Đậm vị trà',
    image: '/assets/brown-sugar-boba.jpg',
    description: 'Trà Ô Long rang khói nhẹ thơm sâu, hậu vị thanh ngọt cực hợp với kem cheese mặn.'
  },
  {
    id: 'ts-khoai-mon',
    name: 'Trà Sữa Khoai Môn Nghiền',
    category: 'tra-sua',
    priceM: 27000,
    bestSeller: false,
    badge: 'Béo bùi',
    image: '/assets/thai-green-tea.jpg',
    description: 'Khoai môn tươi hấp nghiền mịn béo bùi kết hợp cùng nền trà sữa thơm dịu.'
  },
  {
    id: 'tra-vai-hoa-hong',
    name: 'Trà Vải Hoa Hồng',
    category: 'tra-trai-cay',
    priceM: 25000,
    bestSeller: true,
    badge: 'Thơm mát',
    image: '/assets/peach-orange-tea.jpg',
    description: 'Trà lài thanh nhẹ kết hợp 3 trái vải thiều giòn mọng và hương hoa hồng dịu dàng.'
  },
  {
    id: 'tra-chanh-gia-tay',
    name: 'Trà Chanh Giã Tay',
    category: 'tra-trai-cay',
    priceM: 22000,
    bestSeller: false,
    badge: 'Hot Trend',
    image: '/assets/thai-green-tea.jpg',
    description: 'Chanh thơm Quảng Đông giã tay dậy tinh dầu vỏ chanh, lắc cùng trà lài mát lạnh.'
  },
  {
    id: 'tra-dau-tam',
    name: 'Trà Dâu Tằm Đà Lạt',
    category: 'tra-trai-cay',
    priceM: 26000,
    bestSeller: false,
    badge: 'Chua ngọt',
    image: '/assets/peach-orange-tea.jpg',
    description: 'Mứt dâu tằm rim nhà làm chua ngọt tự nhiên, sắc đỏ đẹp mắt, giải khát tức thì.'
  },
  {
    id: 'hong-tra-tac',
    name: 'Hồng Trà Tắc Mật Ong',
    category: 'tra-trai-cay',
    priceM: 18000,
    bestSeller: false,
    badge: 'Tiết kiệm',
    image: '/assets/peach-orange-tea.jpg',
    description: 'Ly khổng lồ mát rượi từ hồng trà đậm, tắc tươi vắt liền tay và mật ong nguyên chất.'
  }
];

export const DEFAULT_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Minh Anh',
    rating: 5,
    comment: 'Trà sữa trân châu đường đen cực thơm, trân châu mềm dẻo mà giá rất sinh viên!',
    createdAt: 'Hôm qua'
  },
  {
    id: 'rev-2',
    author: 'Quốc Bảo',
    rating: 5,
    comment: 'Trà đào cam sả uống buổi trưa nắng quá đã, đào miếng giòn ngọt, phục vụ siêu nhanh.',
    createdAt: '2 ngày trước'
  },
  {
    id: 'rev-3',
    author: 'Thảo Vy',
    rating: 5,
    comment: 'Thích nhất trà sữa ô long nướng thêm kem cheese, đậm trà không bị quá ngọt.',
    createdAt: '3 ngày trước'
  }
];
