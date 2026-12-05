// ============================================================
// THỰC ĐƠN CHÍNH THỨC CỦA TIỆM NHÀ SÓC
// Nguồn dữ liệu: Ảnh menu thật của tiệm Nhà Sóc (đã cập nhật
// các mức giá viết tay và bỏ các món đã gạch trên menu).
// ============================================================

export const MENU_CATEGORIES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'tra-trai-cay', label: 'Trà trái cây tươi' },
  { id: 'tra-sua', label: 'Trà sữa' },
  { id: 'matcha', label: 'Matcha' },
  { id: 'hong-tra', label: 'Hồng trà' },
  { id: 'soda', label: 'Soda' },
  { id: 'sua-chua', label: 'Sữa chua' },
  { id: 'topping', label: 'Topping' }
];

export const ORDER_OPTIONS = {
  sugarLevels: ['100% đường', '70% đường', '50% đường', '30% đường', 'Không đường'],
  iceLevels: ['Đá bình thường', 'Ít đá', 'Đá riêng']
};

// Danh sách Topping chính thức từ ảnh menu Nhà Sóc
export const TOPPING_OPTIONS = [
  { id: 'top-tran-chau', name: 'Trân châu', price: 5000, unit: '' },
  { id: 'top-tran-chau-khong-lo', name: 'Trân châu khổng lồ', price: 7000, unit: '' },
  { id: 'top-tran-chau-trang', name: 'Trân châu trắng', price: 5000, unit: '' },
  { id: 'top-tran-chau-hoang-kim', name: 'Trân châu hoàng kim', price: 5000, unit: '' },
  { id: 'top-pho-mai-vien', name: 'Phô mai viên', price: 5000, unit: '/ 3 viên' },
  { id: 'top-khuc-bach-trang', name: 'Khúc bạch trắng', price: 10000, unit: '/ 3 viên' },
  { id: 'top-khuc-bach-pho-mai', name: 'Khúc bạch phô mai tươi', price: 10000, unit: '/ 3 viên' },
  { id: 'top-pudding-trung', name: 'Pudding trứng', price: 7000, unit: '/ 3 viên' },
  { id: 'top-pudding-socola', name: 'Pudding socola', price: 7000, unit: '/ 3 viên' },
  { id: 'top-cu-nang', name: 'Củ năng', price: 7000, unit: '' },
  { id: 'top-rau-cau-ca-phe', name: 'Rau câu cà phê', price: 5000, unit: '' },
  { id: 'top-kem-cheese', name: 'Kem cheese', price: 10000, unit: '' },
  { id: 'top-kem-trung', name: 'Kem trứng', price: 10000, unit: '' },
  { id: 'top-kem-muoi', name: 'Kem muối', price: 7000, unit: '' },
  { id: 'top-trai-cay-them', name: 'Trái cây thêm', price: 7000, unit: '' }
];

export const MENU_ITEMS = [
  // ========================================================
  // 1. TRÀ TRÁI CÂY TƯƠI (700ml)
  // ========================================================
  {
    id: 'tra-xoai-chanh-day',
    name: 'Trà Xoài Chanh Dây',
    category: 'tra-trai-cay',
    categoryLabel: 'Trà trái cây tươi',
    price: 27000,
    price1L: null,
    sizeNote: '700ml',
    featured: true,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Trà trái cây tươi kết hợp xoài và chanh dây chua ngọt mát lạnh.'
  },
  {
    id: 'tra-mang-cau',
    name: 'Trà Mãng Cầu',
    category: 'tra-trai-cay',
    categoryLabel: 'Trà trái cây tươi',
    price: 30000,
    price1L: null,
    sizeNote: '700ml',
    featured: true,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Trà trái cây tươi vị mãng cầu thanh dịu, giải nhiệt cực đã.'
  },
  {
    id: 'tra-khe',
    name: 'Trà Khế',
    category: 'tra-trai-cay',
    categoryLabel: 'Trà trái cây tươi',
    price: 27000,
    price1L: null,
    sizeNote: '700ml',
    featured: false,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Trà khế chua ngọt thanh mát, dễ uống.'
  },
  {
    id: 'tra-thom',
    name: 'Trà Thơm',
    category: 'tra-trai-cay',
    categoryLabel: 'Trà trái cây tươi',
    price: 27000,
    price1L: null,
    sizeNote: '700ml',
    featured: false,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Trà trái cây tươi hương thơm dịu ngọt, sảng khoái.'
  },
  {
    id: 'tra-dac-thom',
    name: 'Trà Đác Thơm',
    category: 'tra-trai-cay',
    categoryLabel: 'Trà trái cây tươi',
    price: 27000,
    price1L: null,
    sizeNote: '700ml',
    featured: false,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Trà thơm mát lạnh kết hợp hạt đác dẻo giòn.'
  },
  {
    id: 'tra-dao',
    name: 'Trà Đào',
    category: 'tra-trai-cay',
    categoryLabel: 'Trà trái cây tươi',
    price: 25000,
    price1L: null,
    sizeNote: '700ml',
    featured: false,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Trà đào thanh mát, hương vị quen thuộc dễ uống mỗi ngày.'
  },
  {
    id: 'tra-vai',
    name: 'Trà Vải',
    category: 'tra-trai-cay',
    categoryLabel: 'Trà trái cây tươi',
    price: 27000,
    price1L: null,
    sizeNote: '700ml',
    featured: false,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Trà vải ngọt thanh, thơm dịu.'
  },
  {
    id: 'tra-dau',
    name: 'Trà Dâu',
    category: 'tra-trai-cay',
    categoryLabel: 'Trà trái cây tươi',
    price: 30000,
    price1L: null,
    sizeNote: '700ml',
    featured: false,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Trà dâu tươi chua ngọt hài hòa, mát lành.'
  },
  {
    id: 'tra-luu',
    name: 'Trà Lựu',
    category: 'tra-trai-cay',
    categoryLabel: 'Trà trái cây tươi',
    price: 27000,
    price1L: null,
    sizeNote: '700ml',
    featured: false,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Trà lựu thanh mát, sắc đỏ bắt mắt.'
  },
  {
    id: 'tra-vai-luu',
    name: 'Trà Vải Lựu',
    category: 'tra-trai-cay',
    categoryLabel: 'Trà trái cây tươi',
    price: 30000,
    price1L: null,
    sizeNote: '700ml',
    featured: false,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Kết hợp hài hòa giữa vị ngọt của vải và vị thanh của lựu.'
  },
  {
    id: 'tra-quyt',
    name: 'Trà Quýt',
    category: 'tra-trai-cay',
    categoryLabel: 'Trà trái cây tươi',
    price: 25000,
    price1L: null,
    sizeNote: '700ml',
    featured: false,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Trà quýt thơm dịu, tươi mát nhẹ nhàng.'
  },

  // ========================================================
  // 2. TRÀ SỮA (700ml & 1 Lít)
  // ========================================================
  {
    id: 'tra-sua-truyen-thong',
    name: 'Trà Sữa Truyền Thống',
    category: 'tra-sua',
    categoryLabel: 'Trà sữa',
    price: 20000,
    price1L: 30000,
    sizeNote: '700ml / 1 Lít',
    featured: false,
    image: '/assets/brown-sugar-boba.jpg',
    description: 'Vị trà sữa truyền thống thơm béo vừa phải, có cỡ 700ml và 1 Lít.'
  },
  {
    id: 'tra-sua-truyen-thong-full',
    name: 'Trà Sữa Truyền Thống Full Topping',
    category: 'tra-sua',
    categoryLabel: 'Trà sữa',
    price: 27000,
    price1L: 35000,
    sizeNote: '700ml / 1 Lít',
    featured: true,
    image: '/assets/brown-sugar-boba.jpg',
    description: 'Trà sữa truyền thống đầy ắp topping hấp dẫn, có cỡ 700ml và 1 Lít.'
  },
  {
    id: 'tra-sua-thai-xanh',
    name: 'Trà Sữa Thái Xanh',
    category: 'tra-sua',
    categoryLabel: 'Trà sữa',
    price: 22000,
    price1L: 32000,
    sizeNote: '700ml / 1 Lít',
    featured: false,
    image: '/assets/thai-green-tea.jpg',
    description: 'Trà sữa Thái xanh thơm mát đặc trưng, có cỡ 700ml và 1 Lít.'
  },
  {
    id: 'tra-sua-thai-xanh-full',
    name: 'Trà Sữa Thái Xanh Full Topping',
    category: 'tra-sua',
    categoryLabel: 'Trà sữa',
    price: 30000,
    price1L: 37000,
    sizeNote: '700ml / 1 Lít',
    featured: false,
    image: '/assets/thai-green-tea.jpg',
    description: 'Trà sữa Thái xanh kèm đầy đủ topping, có cỡ 700ml và 1 Lít.'
  },
  {
    id: 'tra-sua-gao',
    name: 'Trà Sữa Gạo',
    category: 'tra-sua',
    categoryLabel: 'Trà sữa',
    price: 25000,
    price1L: 32000,
    sizeNote: '700ml / 1 Lít',
    featured: false,
    image: '/assets/brown-sugar-boba.jpg',
    description: 'Trà sữa gạo thơm bùi dịu nhẹ, có cỡ 700ml và 1 Lít.'
  },
  {
    id: 'luc-tra-sua',
    name: 'Lục Trà Sữa',
    category: 'tra-sua',
    categoryLabel: 'Trà sữa',
    price: 22000,
    price1L: 30000,
    sizeNote: '700ml / 1 Lít',
    featured: false,
    image: '/assets/thai-green-tea.jpg',
    description: 'Lục trà sữa thanh thơm, vị béo nhẹ, có cỡ 700ml và 1 Lít.'
  },
  {
    id: 'luc-tra-sua-full',
    name: 'Lục Trà Sữa Full Topping',
    category: 'tra-sua',
    categoryLabel: 'Trà sữa',
    price: 30000,
    price1L: 37000,
    sizeNote: '700ml / 1 Lít',
    featured: false,
    image: '/assets/thai-green-tea.jpg',
    description: 'Lục trà sữa đầy đủ topping, có cỡ 700ml và 1 Lít.'
  },
  {
    id: 'sua-tuoi-tcdd',
    name: 'Sữa Tươi Trân Châu Đường Đen',
    category: 'tra-sua',
    categoryLabel: 'Trà sữa',
    price: 22000,
    price1L: 32000,
    sizeNote: '700ml / 1 Lít',
    featured: false,
    image: '/assets/brown-sugar-boba.jpg',
    description: 'Sữa tươi béo mịn hòa quyện trân châu đường đen thơm ngọt.'
  },
  {
    id: 'tra-sua-tran-chau-kem-trung',
    name: 'Trà Sữa Trân Châu Kem Trứng',
    category: 'tra-sua',
    categoryLabel: 'Trà sữa',
    price: 30000,
    price1L: null,
    sizeNote: '700ml',
    featured: false,
    image: '/assets/brown-sugar-boba.jpg',
    description: 'Trà sữa trân châu phủ lớp kem trứng béo thơm.'
  },
  {
    id: 'luc-tra-sua-xoai',
    name: 'Lục Trà Sữa Xoài',
    category: 'tra-sua',
    categoryLabel: 'Trà sữa',
    price: 28000,
    price1L: null,
    sizeNote: '700ml',
    featured: false,
    image: '/assets/thai-green-tea.jpg',
    description: 'Lục trà sữa thơm mát kết hợp hương xoài dịu ngọt.'
  },

  // ========================================================
  // 3. MATCHA / LATTE (Chỉ có Size 700ml)
  // ========================================================
  {
    id: 'matcha-latte',
    name: 'Matcha Latte',
    category: 'matcha',
    categoryLabel: 'Matcha',
    price: 25000,
    price1L: null,
    sizeNote: 'Chỉ có Size 700ml',
    featured: false,
    image: '/assets/nha-soc-matcha.jpg',
    description: 'Matcha latte thơm dịu, hài hòa giữa vị trà xanh và sữa.'
  },
  {
    id: 'matcha-latte-kem-muoi',
    name: 'Matcha Latte Kem Muối',
    category: 'matcha',
    categoryLabel: 'Matcha',
    price: 27000,
    price1L: null,
    sizeNote: 'Chỉ có Size 700ml',
    featured: true,
    image: '/assets/nha-soc-matcha.jpg',
    description: 'Matcha latte mát lạnh kết hợp lớp kem muối béo mặn nhẹ.'
  },
  {
    id: 'matcha-latte-dau',
    name: 'Matcha Latte Dâu',
    category: 'matcha',
    categoryLabel: 'Matcha',
    price: 30000,
    price1L: null,
    sizeNote: 'Chỉ có Size 700ml',
    featured: false,
    image: '/assets/nha-soc-matcha.jpg',
    description: 'Matcha latte kết hợp vị dâu chua ngọt bắt vị.'
  },
  {
    id: 'matcha-latte-xoai',
    name: 'Matcha Latte Xoài',
    category: 'matcha',
    categoryLabel: 'Matcha',
    price: 30000,
    price1L: null,
    sizeNote: 'Chỉ có Size 700ml',
    featured: false,
    image: '/assets/nha-soc-matcha.jpg',
    description: 'Matcha latte hòa quyện hương xoài ngọt thanh.'
  },
  {
    id: 'matcha-latte-viet-quat',
    name: 'Matcha Latte Việt Quất',
    category: 'matcha',
    categoryLabel: 'Matcha',
    price: 30000,
    price1L: null,
    sizeNote: 'Chỉ có Size 700ml',
    featured: false,
    image: '/assets/nha-soc-matcha.jpg',
    description: 'Matcha latte kết hợp việt quất chua ngọt lạ miệng.'
  },

  // ========================================================
  // 4. HỒNG TRÀ
  // ========================================================
  {
    id: 'hong-tra-tac',
    name: 'Hồng Trà Tắc',
    category: 'hong-tra',
    categoryLabel: 'Hồng trà',
    price: 20000,
    price1L: 25000,
    sizeNote: '700ml / 1 Lít',
    featured: false,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Hồng trà tắc giải khát mát lạnh, có cỡ 700ml và 1 Lít.'
  },
  {
    id: 'hong-tra-tran-chau',
    name: 'Hồng Trà Trân Châu',
    category: 'hong-tra',
    categoryLabel: 'Hồng trà',
    price: 17000,
    price1L: 25000,
    sizeNote: '700ml / 1 Lít',
    featured: false,
    image: '/assets/brown-sugar-boba.jpg',
    description: 'Hồng trà đậm vị kèm trân châu mềm dẻo, có cỡ 700ml và 1 Lít.'
  },
  {
    id: 'hong-tra-5-topping',
    name: 'Hồng Trà 5 Loại Topping',
    category: 'hong-tra',
    categoryLabel: 'Hồng trà',
    price: 25000,
    price1L: 30000,
    sizeNote: '700ml / 1 Lít',
    featured: false,
    image: '/assets/brown-sugar-boba.jpg',
    description: 'Hồng trà mát lạnh kết hợp 5 loại topping đa dạng.'
  },
  {
    id: 'hong-tra-tc-kem-cheese',
    name: 'Hồng Trà Trân Châu Kem Cheese',
    category: 'hong-tra',
    categoryLabel: 'Hồng trà',
    price: 27000,
    price1L: null,
    sizeNote: '700ml',
    featured: false,
    image: '/assets/brown-sugar-boba.jpg',
    description: 'Hồng trà trân châu thêm lớp kem cheese béo mịn.'
  },
  {
    id: 'hong-tra-cu-nang',
    name: 'Hồng Trà Củ Năng',
    category: 'hong-tra',
    categoryLabel: 'Hồng trà',
    price: 20000,
    price1L: null,
    sizeNote: '700ml',
    featured: false,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Hồng trà thanh mát kèm củ năng giòn sần sật.'
  },

  // ========================================================
  // 5. SODA (Chỉ có Size 700ml)
  // ========================================================
  {
    id: 'soda-dau',
    name: 'Soda Dâu',
    category: 'soda',
    categoryLabel: 'Soda',
    price: 20000,
    price1L: null,
    sizeNote: 'Chỉ có Size 700ml',
    featured: false,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Soda có ga sảng khoái hòa quyện vị dâu tươi mát.'
  },
  {
    id: 'soda-viet-quat',
    name: 'Soda Việt Quất',
    category: 'soda',
    categoryLabel: 'Soda',
    price: 20000,
    price1L: null,
    sizeNote: 'Chỉ có Size 700ml',
    featured: false,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Soda việt quất mát lạnh, vị chua ngọt dịu nhẹ.'
  },
  {
    id: 'soda-xoai',
    name: 'Soda Xoài',
    category: 'soda',
    categoryLabel: 'Soda',
    price: 20000,
    price1L: null,
    sizeNote: 'Chỉ có Size 700ml',
    featured: false,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Soda xoài sảng khoái, thơm ngọt dễ uống.'
  },
  {
    id: 'soda-dao',
    name: 'Soda Đào',
    category: 'soda',
    categoryLabel: 'Soda',
    price: 20000,
    price1L: null,
    sizeNote: 'Chỉ có Size 700ml',
    featured: false,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Soda đào có ga nhẹ, thơm hương đào mát lành.'
  },
  {
    id: 'soda-vai',
    name: 'Soda Vải',
    category: 'soda',
    categoryLabel: 'Soda',
    price: 20000,
    price1L: null,
    sizeNote: 'Chỉ có Size 700ml',
    featured: false,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Soda vải thanh mát, giải khát tức thì.'
  },

  // ========================================================
  // 6. SỮA CHUA (700ml)
  // ========================================================
  {
    id: 'sua-chua-dau',
    name: 'Sữa Chua Dâu',
    category: 'sua-chua',
    categoryLabel: 'Sữa chua',
    price: 30000,
    price1L: null,
    sizeNote: '700ml',
    featured: false,
    image: '/assets/thai-green-tea.jpg',
    description: 'Sữa chua mịn mát kết hợp vị dâu chua ngọt.'
  },
  {
    id: 'sua-chua-viet-quat',
    name: 'Sữa Chua Việt Quất',
    category: 'sua-chua',
    categoryLabel: 'Sữa chua',
    price: 30000,
    price1L: null,
    sizeNote: '700ml',
    featured: false,
    image: '/assets/thai-green-tea.jpg',
    description: 'Sữa chua thanh mát hòa quyện việt quất dịu nhẹ.'
  },
  {
    id: 'sua-chua-xoai',
    name: 'Sữa Chua Xoài',
    category: 'sua-chua',
    categoryLabel: 'Sữa chua',
    price: 30000,
    price1L: null,
    sizeNote: '700ml',
    featured: false,
    image: '/assets/thai-green-tea.jpg',
    description: 'Sữa chua xoài thơm ngọt, mịn mát.'
  },
  {
    id: 'sua-chua-chanh-day-hat-dac',
    name: 'Sữa Chua Chanh Dây Hạt Đác',
    category: 'sua-chua',
    categoryLabel: 'Sữa chua',
    price: 30000,
    price1L: null,
    sizeNote: '700ml',
    featured: false,
    image: '/assets/peach-orange-tea.jpg',
    description: 'Sữa chua chanh dây chua thanh kết hợp hạt đác giòn dẻo.'
  },

  // ========================================================
  // 7. TOPPING (15 loại chính thức)
  // ========================================================
  ...TOPPING_OPTIONS.map((t) => ({
    id: t.id,
    name: t.name,
    category: 'topping',
    categoryLabel: 'Topping',
    price: t.price,
    price1L: null,
    sizeNote: t.unit ? `Phần ${t.unit.replace('/ ', '')}` : '1 phần',
    isToppingOnly: true,
    featured: false,
    image: t.id.includes('kem') || t.id.includes('khuc-bach')
      ? '/assets/nha-soc-matcha.jpg'
      : t.id.includes('trai-cay') || t.id.includes('cu-nang')
        ? '/assets/peach-orange-tea.jpg'
        : '/assets/brown-sugar-boba.jpg',
    description: `Topping chọn thêm cho đồ uống tại Nhà Sóc${t.unit ? ` (${t.unit.replace('/ ', '')})` : ''}.`
  }))
];

export function formatPrice(price) {
  if (typeof price === 'number' && !Number.isNaN(price)) {
    return `${price.toLocaleString('vi-VN')}đ`;
  }
  return 'Liên hệ';
}

export function formatCardPrice(item) {
  if (item.price1L) {
    return `${formatPrice(item.price)} – ${formatPrice(item.price1L)}`;
  }
  if (item.isToppingOnly && item.sizeNote && item.sizeNote.includes('viên')) {
    return `${formatPrice(item.price)} (${item.sizeNote.replace('Phần ', '')})`;
  }
  return formatPrice(item.price);
}
