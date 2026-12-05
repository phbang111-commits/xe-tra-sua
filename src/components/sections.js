import { BRAND, BRAND_STORY, BRAND_HIGHLIGHTS, PROMOTIONS, CONTACT } from '../data/brand.js';
import { MENU_CATEGORIES, formatCardPrice } from '../data/menu.js';
import { ICONS } from './icons.js';

export function renderHeader() {
  return `
    <header class="site-header">
      <div class="container header-inner">
        <a href="#trang-chu" class="brand-logo" aria-label="${BRAND.name} — Trang chủ">
          <img src="${BRAND.mascotImage}" alt="Linh vật ${BRAND.name}" class="brand-emblem" width="44" height="44" />
          <div class="brand-text">
            <span class="brand-name">${BRAND.name}</span>
            <span class="brand-tagline">${BRAND.tagline}</span>
          </div>
        </a>

        <nav class="main-nav" aria-label="Điều hướng chính">
          ${BRAND.navLinks.map((link) => `<a href="${link.href}">${link.label}</a>`).join('')}
        </nav>

        <div class="header-actions">
          <button id="open-bag-btn" type="button" class="btn btn-sage header-order-btn">
            ${ICONS.bag}
            <span>Đặt món</span>
            <span id="bag-count" class="bag-count" hidden>0</span>
          </button>
          <button id="mobile-menu-btn" type="button" class="icon-btn mobile-only" aria-label="Mở menu điều hướng" aria-expanded="false">
            ${ICONS.menu}
          </button>
        </div>
      </div>

      <nav id="mobile-nav" class="mobile-nav" aria-label="Menu di động" hidden>
        <div class="container mobile-nav-inner">
          ${BRAND.navLinks.map((link) => `<a href="${link.href}" class="mobile-nav-link">${link.label}</a>`).join('')}
        </div>
      </nav>
    </header>
  `;
}

export function renderHero() {
  return `
    <section id="trang-chu" class="hero">
      <div class="container hero-grid">
        <div class="hero-content">
          <div class="hero-eyebrow">
            <span class="eyebrow-dot"></span>
            <span>${BRAND.name} • Trà trái cây &amp; Trà sữa</span>
          </div>
          <h1>${BRAND.heroHeadline}</h1>
          <p class="hero-tagline">${BRAND.tagline}</p>
          <p class="hero-desc">${BRAND.heroDescription}</p>

          <div class="hero-actions">
            <a href="#thuc-don" class="btn btn-sage btn-lg">Khám phá thực đơn</a>
            <button id="hero-order-btn" type="button" class="btn btn-outline btn-lg">Đặt món ngay</button>
          </div>

          <div class="hero-mascot-note">
            <img src="${BRAND.mascotImage}" alt="Chú sóc nhỏ của ${BRAND.name}" class="mascot-thumb" width="60" height="60" />
            <div>
              <strong>Góc tiệm nhỏ của ${BRAND.name}</strong>
              <p>7 nhóm đồ uống tươi mát — tùy chỉnh mức đường, mức đá &amp; topping theo đúng gu của bạn.</p>
            </div>
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-photo-frame">
            <img src="${BRAND.heroImage}" alt="Đồ uống tươi mát tại ${BRAND.name}" class="hero-photo" />
          </div>
          <div class="hero-caption-card">
            ${ICONS.leafSprig}
            <span>Pha chế tươi mỗi ngày • Hương vị gần gũi, dễ uống</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderProductCard(item) {
  return `
    <article class="product-card">
      <div class="product-media">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <span class="product-cat-pill">${item.categoryLabel}</span>
      </div>
      <div class="product-body">
        <h3 class="product-title">${item.name}</h3>
        <p class="product-desc">${item.description}</p>
        <div class="product-footer">
          <div>
            <span class="product-price">${formatCardPrice(item)}</span>
            ${item.sizeNote ? `<span class="product-size-note">${item.sizeNote}</span>` : ''}
          </div>
          <button type="button" class="btn btn-sage-soft product-order-btn" data-item-id="${item.id}">
            Đặt món
          </button>
        </div>
      </div>
    </article>
  `;
}

export function renderFeaturedSection(featuredItems) {
  return `
    <section id="mon-noi-bat" class="section section-tinted">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-eyebrow">Gợi ý từ Nhà Sóc</span>
            <h2 class="section-title">Món nổi bật được yêu thích</h2>
          </div>
          <a href="#thuc-don" class="section-link">Xem toàn bộ thực đơn →</a>
        </div>

        <div class="product-grid featured-grid">
          ${featuredItems.map(renderProductCard).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderFullMenuSection() {
  return `
    <section id="thuc-don" class="section">
      <div class="container">
        <div class="section-head section-head-center">
          <span class="section-eyebrow">Thực đơn Nhà Sóc</span>
          <h2 class="section-title">Chọn món hợp gu hôm nay</h2>
          <p class="section-sub">
            Đầy đủ 7 nhóm: Trà trái cây tươi, Trà sữa (700ml &amp; 1 Lít), Matcha, Hồng trà, Soda, Sữa chua và 15 loại Topping.
            <br /><em>★ Lưu ý từ tiệm: Soda &amp; Latte (Matcha) chỉ có Size 700ml.</em>
          </p>
          ${ICONS.leafSprig}
        </div>

        <div class="menu-toolbar">
          <div id="category-filters" class="category-filters" role="tablist" aria-label="Lọc theo danh mục đồ uống">
            ${MENU_CATEGORIES.map(
              (cat, idx) => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${idx === 0 ? 'true' : 'false'}"
                  class="filter-pill ${idx === 0 ? 'active' : ''}"
                  data-category="${cat.id}"
                >
                  ${cat.label}
                </button>
              `
            ).join('')}
          </div>

          <div class="menu-search">
            <label for="menu-search-input" class="sr-only">Tìm món trong thực đơn</label>
            <input
              id="menu-search-input"
              type="search"
              placeholder="Tìm trà đào, matcha, sữa chua..."
              autocomplete="off"
            />
          </div>
        </div>

        <div id="full-menu-grid" class="product-grid"></div>
      </div>
    </section>
  `;
}

export function renderBrandStory() {
  return `
    <section id="ve-nha-soc" class="section section-tinted">
      <div class="container story-grid">
        <div class="story-visual">
          <div class="story-mascot-card">
            <img src="${BRAND.mascotImage}" alt="Linh vật chú sóc ${BRAND.name}" class="story-mascot-img" />
            <blockquote class="story-quote">${BRAND_STORY.quote}</blockquote>
          </div>
          <div class="story-photo-wrap">
            <img src="/assets/nha-soc-matcha.jpg" alt="Matcha pha chế tại ${BRAND.name}" loading="lazy" />
          </div>
        </div>

        <div class="story-content">
          <span class="section-eyebrow">${BRAND_STORY.eyebrow}</span>
          <h2 class="section-title">${BRAND_STORY.title}</h2>
          ${BRAND_STORY.paragraphs.map((p) => `<p class="story-para">${p}</p>`).join('')}

          <div class="story-values">
            ${BRAND_STORY.values
              .map(
                (v) => `
                <div class="value-item">
                  <h3>${v.title}</h3>
                  <p>${v.desc}</p>
                </div>
              `
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderHighlightsAndPromos() {
  return `
    <section class="section">
      <div class="container">
        <div class="section-head section-head-center">
          <span class="section-eyebrow">Điểm chạm của Nhà Sóc</span>
          <h2 class="section-title">Điều khiến khách ghé lại mỗi ngày</h2>
        </div>

        <div class="highlights-grid">
          ${BRAND_HIGHLIGHTS.map(
            (h) => `
              <article class="highlight-card">
                <div class="highlight-icon">${ICONS[h.icon] || ICONS.cup}</div>
                <h3>${h.title}</h3>
                <p>${h.desc}</p>
              </article>
            `
          ).join('')}
        </div>
      </div>
    </section>

    <section id="uu-dai" class="section section-caramel">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="section-eyebrow">Ưu đãi &amp; Đặt nhanh</span>
            <h2 class="section-title">Ghé tiệm vui hơn cùng Nhà Sóc</h2>
          </div>
        </div>

        <div class="promo-grid">
          ${PROMOTIONS.map(
            (promo) => `
              <article class="promo-card">
                <span class="promo-tag">${promo.tag}</span>
                <h3>${promo.title}</h3>
                <p>${promo.desc}</p>
                <span class="promo-note">${promo.note}</span>
              </article>
            `
          ).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderContactSection() {
  return `
    <section id="lien-he" class="section">
      <div class="container">
        <div class="section-head section-head-center">
          <span class="section-eyebrow">Liên hệ &amp; Đặt món</span>
          <h2 class="section-title">Ghé tiệm hoặc nhắn cho Nhà Sóc</h2>
          <p class="section-sub">
            Các mục bên dưới là khung thông tin có sẵn để bạn điền địa chỉ, số điện thoại, Zalo, Facebook và Google Maps thật của tiệm.
          </p>
        </div>

        <div class="contact-grid">
          <div class="contact-card">
            <div class="contact-icon">${ICONS.pin}</div>
            <h3>Địa chỉ tiệm</h3>
            <p>${CONTACT.address}</p>
            <a href="${CONTACT.googleMapsHref}" class="contact-link" ${CONTACT.googleMapsHref.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
              ${CONTACT.googleMapsLabel} →
            </a>
          </div>

          <div class="contact-card">
            <div class="contact-icon">${ICONS.clock}</div>
            <h3>Giờ mở cửa</h3>
            <p>${CONTACT.openingHours}</p>
            <span class="contact-meta">Phục vụ mang đi &amp; đặt trước</span>
          </div>

          <div class="contact-card">
            <div class="contact-icon">${ICONS.phone}</div>
            <h3>Điện thoại &amp; Zalo</h3>
            <p>${CONTACT.phoneDisplay}</p>
            <div class="contact-btn-row">
              <a href="${CONTACT.zaloHref}" class="btn btn-sage" ${CONTACT.zaloHref.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
                ${ICONS.chat} Nhắn Zalo đặt món
              </a>
            </div>
          </div>

          <div class="contact-card">
            <div class="contact-icon">${ICONS.chat}</div>
            <h3>Mạng xã hội</h3>
            <p>${CONTACT.facebookLabel}</p>
            <a href="${CONTACT.facebookHref}" class="contact-link" ${CONTACT.facebookHref.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
              Mở Facebook Nhà Sóc →
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <a href="#trang-chu" class="brand-logo">
            <img src="${BRAND.mascotImage}" alt="Logo ${BRAND.name}" class="brand-emblem" width="42" height="42" />
            <div class="brand-text">
              <span class="brand-name">${BRAND.name}</span>
              <span class="brand-tagline">${BRAND.tagline}</span>
            </div>
          </a>
          <p class="footer-desc">${BRAND.shortFooterDesc}</p>
        </div>

        <div class="footer-col">
          <h4>Điều hướng nhanh</h4>
          <ul>
            ${BRAND.navLinks.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join('')}
          </ul>
        </div>

        <div class="footer-col">
          <h4>Kết nối với ${BRAND.name}</h4>
          <ul>
            <li><a href="${CONTACT.zaloHref}">Zalo đặt món</a></li>
            <li><a href="${CONTACT.facebookHref}">Facebook Fanpage</a></li>
            <li><a href="${CONTACT.googleMapsHref}">Google Maps chỉ đường</a></li>
          </ul>
        </div>
      </div>

      <div class="container footer-bottom">
        <span>© ${new Date().getFullYear()} ${BRAND.name} • Cảm ơn bạn đã ủng hộ Nhà Sóc!</span>
      </div>
    </footer>
  `;
}

export function renderModals() {
  return `
    <!-- Modal chi tiết & tùy chỉnh món -->
    <div id="product-modal-overlay" class="modal-overlay" hidden>
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal-head">
          <div>
            <span id="modal-category" class="product-cat-pill inline-pill"></span>
            <h3 id="modal-title" class="modal-title"></h3>
          </div>
          <button id="close-product-modal" type="button" class="close-btn" aria-label="Đóng">×</button>
        </div>

        <div class="modal-body">
          <div class="modal-preview">
            <img id="modal-img" src="" alt="" />
            <div>
              <p id="modal-desc" class="modal-desc"></p>
              <strong id="modal-price" class="modal-price"></strong>
            </div>
          </div>

          <div id="modal-size-block" class="option-block">
            <span class="option-title">Chọn kích cỡ</span>
            <div id="modal-size-chips" class="chip-row"></div>
          </div>

          <div id="modal-sugar-block" class="option-block">
            <span class="option-title">Mức đường</span>
            <div id="modal-sugar-chips" class="chip-row"></div>
          </div>

          <div id="modal-ice-block" class="option-block">
            <span class="option-title">Mức đá</span>
            <div id="modal-ice-chips" class="chip-row"></div>
          </div>

          <div id="modal-topping-block" class="option-block">
            <span class="option-title">Thêm Topping (tùy chọn)</span>
            <div id="modal-topping-list" class="topping-pick-grid"></div>
          </div>

          <div class="option-block">
            <label for="modal-note-input" class="option-title">Ghi chú thêm</label>
            <input id="modal-note-input" type="text" class="text-input" placeholder="VD: ít ngọt, để đá riêng..." />
          </div>
        </div>

        <div class="modal-foot">
          <button id="add-to-bag-btn" type="button" class="btn btn-sage btn-block">
            Thêm vào phiếu đặt món
          </button>
        </div>
      </div>
    </div>

    <!-- Ngăn kéo Phiếu đặt món -->
    <div id="bag-drawer-overlay" class="drawer-overlay" hidden>
      <div class="drawer-panel" role="dialog" aria-modal="true" aria-label="Phiếu đặt món Nhà Sóc">
        <div class="modal-head">
          <div>
            <h3 class="modal-title">Phiếu đặt món ${BRAND.name}</h3>
            <p class="drawer-sub">Chọn món rồi gửi qua Zalo hoặc gọi trực tiếp cho tiệm.</p>
          </div>
          <button id="close-bag-btn" type="button" class="close-btn" aria-label="Đóng">×</button>
        </div>

        <div id="bag-items-list" class="bag-items-list"></div>

        <div class="drawer-foot">
          <div class="bag-summary-row">
            <span>Tạm tính (<span id="bag-total-qty">0 món</span>)</span>
            <strong id="bag-total-price">0đ</strong>
          </div>
          <div class="drawer-actions">
            <button id="copy-order-btn" type="button" class="btn btn-outline btn-block">
              Sao chép nội dung đơn
            </button>
            <button id="send-zalo-order-btn" type="button" class="btn btn-sage btn-block">
              ${ICONS.chat} Gửi đơn qua Zalo / Liên hệ tiệm
            </button>
          </div>
          <p id="order-channel-hint" class="order-hint"></p>
        </div>
      </div>
    </div>

    <div id="toast" class="toast" role="status" aria-live="polite"></div>
  `;
}
