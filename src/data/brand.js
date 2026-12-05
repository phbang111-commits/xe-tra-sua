// ============================================================
// THÔNG TIN THƯƠNG HIỆU & LIÊN HỆ CỦA NHÀ SÓC (DỄ CHỈNH SỬA)
// Bạn chỉ cần thay các phần trong ngoặc vuông [...] bằng thông
// tin thật của tiệm khi sẵn sàng.
// ============================================================

export const BRAND = {
  name: 'Nhà Sóc',
  tagline: 'Tươi ngon mỗi ngày – Uống là mê!',
  heroHeadline: 'Một chút tươi mát, một ngày thêm vui',
  heroDescription:
    'Từ những ly trà trái cây mát lành, trà sữa béo dịu đến matcha, hồng trà, soda và sữa chua — Nhà Sóc chăm chút từng ly nước để mỗi lần ghé tiệm đều thật dễ chịu.',
  heroImage: '/assets/nha-soc-hero.jpg',
  mascotImage: '/assets/nha-soc-mascot.svg',
  shortFooterDesc:
    'Tiệm trà trái cây tươi, trà sữa, matcha, sữa chua và soda mang phong cách gần gũi, ấm áp cho những khoảnh khắc thư giãn mỗi ngày.',
  navLinks: [
    { href: '#trang-chu', label: 'Trang chủ' },
    { href: '#thuc-don', label: 'Thực đơn' },
    { href: '#ve-nha-soc', label: 'Về Nhà Sóc' },
    { href: '#uu-dai', label: 'Ưu đãi' },
    { href: '#lien-he', label: 'Liên hệ' }
  ]
};

export const BRAND_STORY = {
  eyebrow: 'Về Nhà Sóc',
  title: 'Góc tiệm nhỏ ấm áp cho những ly nước tươi ngon mỗi ngày',
  paragraphs: [
    'Nhà Sóc ra đời từ mong muốn giản dị: tạo nên một tiệm đồ uống gần gũi, nơi bạn có thể dừng chân bất kỳ lúc nào trong ngày để thưởng thức một ly trà trái cây mát lạnh hay ly trà sữa hợp gu.',
    'Lấy cảm hứng từ hình ảnh chú sóc nhỏ chăm chỉ và thân thiện, chúng tôi tin rằng niềm vui mỗi ngày đôi khi bắt đầu từ những điều nhỏ bé — một ly nước pha vừa miệng, không gian ấm cúng và lời chào dễ thương.'
  ],
  quote: '“Tươi ngon mỗi ngày – Uống là mê!”',
  values: [
    {
      title: 'Gần gũi & Ấm áp',
      desc: 'Phong cách phục vụ nhẹ nhàng, vui vẻ để mỗi lần ghé Nhà Sóc đều thoải mái như ghé nhà bạn.'
    },
    {
      title: 'Chỉn chu từng ly',
      desc: 'Cân chỉnh độ ngọt, mức đá và topping theo đúng sở thích riêng của từng khách.'
    },
    {
      title: 'Tươi mới mỗi ngày',
      desc: 'Ưu tiên trái cây tươi và các dòng trà, sữa dễ uống phù hợp cả ngày nắng lẫn chiều dịu.'
    }
  ]
};

export const BRAND_HIGHLIGHTS = [
  {
    icon: 'fruit',
    title: 'Trái cây tươi mát',
    desc: 'Các món trà trái cây và sữa chua được kết hợp cùng trái cây tươi cho hương vị thanh nhẹ, dễ chịu.'
  },
  {
    icon: 'variety',
    title: 'Thực đơn đa dạng',
    desc: 'Đủ 7 nhóm đồ uống từ Trà trái cây tươi, Trà sữa, Matcha, Hồng trà, Soda, Sữa chua đến Topping.'
  },
  {
    icon: 'cup',
    title: 'Dễ uống mỗi ngày',
    desc: 'Hương vị hài hòa, tùy chọn mức đường – mức đá linh hoạt để bạn uống hoài không ngán.'
  },
  {
    icon: 'smile',
    title: 'Phục vụ thân thiện',
    desc: 'Nhanh nhẹn, nhiệt tình và luôn sẵn sàng gợi ý món hợp khẩu vị cho bạn.'
  }
];

export const PROMOTIONS = [
  {
    tag: 'Ưu đãi tiệm',
    title: '[Cập nhật chương trình ưu đãi theo ngày / combo của Nhà Sóc]',
    desc: 'Điền nội dung khuyến mãi thực tế tại đây (ví dụ: ưu đãi giờ vàng, combo nhóm bạn hoặc thẻ tích điểm).',
    note: 'Chỉnh sửa dễ dàng trong src/data/brand.js'
  },
  {
    tag: 'Đặt trước tiện lợi',
    title: 'Nhắn Zalo / Điện thoại đặt trước — ghé lấy liền',
    desc: 'Chọn sẵn món trên thực đơn của Nhà Sóc, gửi tin nhắn đặt nhanh để tiệm chuẩn bị trước cho bạn.',
    note: 'Hỗ trợ tùy chỉnh đường, đá & topping'
  }
];

// ============================================================
// THÔNG TIN LIÊN HỆ & KÊNH ĐẶT MÓN (PLACEHOLDER — KHÔNG BỊA)
// Thay các giá trị dưới đây bằng thông tin thật của tiệm Nhà Sóc.
// ============================================================
export const CONTACT = {
  address: '[Cập nhật địa chỉ tiệm Nhà Sóc]',
  phoneDisplay: '[Cập nhật số điện thoại tiệm]',
  phoneHref: '#lien-he', // Ví dụ khi có số thật: 'tel:0901234567'
  openingHours: '[Cập nhật giờ mở cửa — VD: 08:00 – 22:00]',
  zaloLabel: '[Cập nhật link Zalo Nhà Sóc]',
  zaloHref: '#lien-he', // Ví dụ khi có link thật: 'https://zalo.me/0901234567'
  facebookLabel: '[Cập nhật Fanpage Facebook Nhà Sóc]',
  facebookHref: '#lien-he', // Ví dụ: 'https://facebook.com/nhasoc'
  messengerHref: '#lien-he', // Ví dụ: 'https://m.me/nhasoc'
  googleMapsLabel: '[Cập nhật link Google Maps tiệm Nhà Sóc]',
  googleMapsHref: '#lien-he',
  isOrderLinkConfigured: false // Đổi thành true sau khi điền link Zalo / SĐT thật
};
