import './style.css';
import {
  SHOP_INFO,
  CATEGORIES,
  SIZES,
  SUGAR_LEVELS,
  ICE_LEVELS,
  TOPPINGS
} from './data/menu.js';
import {
  isFirebaseConfigured,
  fetchMenuItems,
  createOrder,
  fetchReviews,
  createReview
} from './services/firebase.js';

const formatVND = (amount) => `${amount.toLocaleString('vi-VN')}đ`;

const state = {
  menu: [],
  dataSource: 'local',
  activeCategory: 'all',
  searchQuery: '',
  cart: [],
  reviews: [],
  selectedDrink: null,
  customSize: 'M',
  customSugar: SUGAR_LEVELS[0],
  customIce: ICE_LEVELS[0],
  customToppings: new Set()
};

const app = document.getElementById('app');

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function getFilteredMenu() {
  return state.menu.filter((item) => {
    const matchCat =
      state.activeCategory === 'all' ||
      (state.activeCategory === 'best-seller' && item.bestSeller) ||
      item.category === state.activeCategory;
    const matchSearch =
      !state.searchQuery ||
      item.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(state.searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });
}

function getCustomUnitPrice() {
  if (!state.selectedDrink) return 0;
  const sizeObj = SIZES.find((s) => s.id === state.customSize) || SIZES[0];
  let toppingsTotal = 0;
  state.customToppings.forEach((id) => {
    const t = TOPPINGS.find((x) => x.id === id);
    if (t) toppingsTotal += t.price;
  });
  return state.selectedDrink.priceM + sizeObj.extraPrice + toppingsTotal;
}

function getCartTotal() {
  return state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
}

function getCartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function renderShell() {
  app.innerHTML = `
    <div class="promo-bar">🧋 ${SHOP_INFO.promoBanner}</div>

    <header class="header">
      <div class="container header-inner">
        <a href="#" class="brand">
          <div class="brand-icon">🧋</div>
          <div>
            <div class="brand-title">${SHOP_INFO.name}</div>
            <div class="brand-sub">${SHOP_INFO.tagline}</div>
          </div>
        </a>
        <nav class="nav-links">
          <a href="#cau-chuyen">Về Trò Chuyện Cũ</a>
          <a href="#thong-tin">Vị trí xe trà</a>
          <a href="#thuc-don">Thực đơn</a>
          <a href="#danh-gia">Đánh giá</a>
        </nav>
        <button id="open-cart-btn" class="cart-btn" type="button">
          🛒 Giỏ hàng <span id="cart-count" class="cart-badge">0</span>
        </button>
      </div>
    </header>

    <main>
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <div id="db-status" class="status-pill">
              <span class="status-dot"></span>
              <span>Đang tải dữ liệu thực đơn...</span>
            </div>
            <h1>Ly trà sữa <span>nhà làm</span>, giữ trọn những <span>Trò Chuyện Cũ</span></h1>
            <p class="hero-desc">
              Ủ trà mới mỗi sáng, nấu trân châu đường đen dẻo mềm từng mẻ nhỏ và dùng trái cây tươi trong ngày. Đặt nhanh online, ghé xe lấy liền không cần đợi!
            </p>
            <div class="hero-actions">
              <a href="#thuc-don" class="btn-primary">Xem thực đơn &amp; Đặt ngay</a>
              <a href="#cau-chuyen" class="btn-secondary">Câu chuyện &amp; Quy trình</a>
            </div>
            <div class="hero-stats">
              <div class="stat"><strong>10+ món</strong><span>Trà sữa &amp; Trà trái cây</span></div>
              <div class="stat"><strong>18k – 27k</strong><span>Giá sinh viên mỗi ly</span></div>
              <div class="stat"><strong>100% tươi</strong><span>Nấu mới mỗi sáng</span></div>
            </div>
          </div>

          <div class="hero-media">
            <img src="/assets/hero-cart.jpg" alt="Xe bán trà và trà sữa Trò Chuyện Cũ" class="hero-card-img" />
            <div class="hero-floating">
              <span style="font-size:1.5rem">⭐</span>
              <div>
                <strong>4.9 / 5.0 Đánh giá</strong>
                <span>Trân châu đường đen &amp; Trà đào bán chạy nhất</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="cau-chuyen" class="section story-section">
        <div class="container">
          <div class="story-top">
            <div class="story-text">
              <span class="story-eyebrow">Thương hiệu cá nhân • Xe trà sữa đường phố</span>
              <h2 class="section-title">${SHOP_INFO.storyTitle}</h2>
              ${SHOP_INFO.storyParagraphs.map((p) => `<p>${p}</p>`).join('')}
            </div>
            <div class="story-quote-card">
              <blockquote>${SHOP_INFO.founderQuote}</blockquote>
              <div class="story-quote-author">— Góc xe trà ${SHOP_INFO.name} • Pha chế thủ công mỗi ngày</div>
            </div>
          </div>

          <div class="story-subblock">
            <h3 class="subblock-title">🌿 Nguyên liệu tuyển chọn mỗi sáng</h3>
            <div class="ingredients-grid">
              ${SHOP_INFO.ingredients
                .map(
                  (ing) => `
                <article class="ingredient-card">
                  <div class="ingredient-icon">${ing.icon}</div>
                  <h4>${ing.title}</h4>
                  <p>${ing.desc}</p>
                </article>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="story-subblock">
            <h3 class="subblock-title">🫖 Quy trình pha chế 4 bước chuẩn vị</h3>
            <div class="process-grid">
              ${SHOP_INFO.processSteps
                .map(
                  (ps) => `
                <article class="process-card">
                  <span class="process-step">Bước ${ps.step}</span>
                  <h4>${ps.title}</h4>
                  <p>${ps.desc}</p>
                </article>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>

      <section id="thong-tin" class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">Ghé xe trà ${SHOP_INFO.name}</h2>
              <p class="section-sub">Đặt trước trên web, chạy ngang ghé lấy trong 30 giây hoặc gọi ship quanh khu vực.</p>
            </div>
          </div>
          <div class="info-grid">
            <div class="info-card">
              <h3>📍 Địa điểm xe bán</h3>
              <p>${SHOP_INFO.address}</p>
            </div>
            <div class="info-card">
              <h3>⏰ Giờ mở cửa</h3>
              <p>${SHOP_INFO.openHours}</p>
            </div>
            <div class="info-card">
              <h3>📞 Hotline / Zalo đặt nhanh</h3>
              <p><strong>${SHOP_INFO.phone}</strong> — Freeship đơn từ 3 ly trong bán kính 2km.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="thuc-don" class="section info-section">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">Thực đơn phổ biến mỗi ngày</h2>
              <p class="section-sub">Bấm vào từng món để chọn Size M/L, mức đường, mức đá và topping yêu thích.</p>
            </div>
          </div>

          <div class="menu-controls">
            <div id="filter-tabs" class="filter-tabs">
              ${CATEGORIES.map(
                (c) =>
                  `<button class="filter-btn ${c.id === 'all' ? 'active' : ''}" data-cat="${c.id}" type="button">${c.label}</button>`
              ).join('')}
            </div>
            <div class="search-box">
              <input id="search-input" type="search" placeholder="Tìm trà sữa, trà đào, thái xanh..." />
            </div>
          </div>

          <div id="menu-grid" class="menu-grid"></div>
        </div>
      </section>

      <section id="danh-gia" class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">Khách hàng nói gì?</h2>
              <p class="section-sub">Gửi cảm nhận của bạn để xe trà ngày càng ngon hơn nhé!</p>
            </div>
          </div>
          <div id="reviews-grid" class="reviews-grid"></div>

          <form id="review-form" class="review-form">
            <input id="rev-author" type="text" placeholder="Tên của bạn" required />
            <select id="rev-rating">
              <option value="5">★★★★★ (5 sao)</option>
              <option value="4">★★★★☆ (4 sao)</option>
              <option value="3">★★★☆☆ (3 sao)</option>
            </select>
            <input id="rev-comment" type="text" placeholder="Chia sẻ cảm nhận về ly trà của bạn..." required />
            <button type="submit" class="btn-primary">Gửi đánh giá</button>
          </form>
        </div>
      </section>
    </main>

    <footer class="footer">
      <div class="container">
        © ${new Date().getFullYear()} ${SHOP_INFO.name} • Lưu trữ miễn phí trên GitHub, Firebase Firestore &amp; Vercel.
      </div>
    </footer>

    <!-- Modal tùy chỉnh món -->
    <div id="drink-modal-overlay" class="overlay">
      <div class="modal" role="dialog" aria-modal="true">
        <div class="modal-header">
          <div>
            <h3 id="modal-drink-name" style="color: var(--primary-dark); font-size: 1.25rem;"></h3>
            <p id="modal-drink-desc" style="color: var(--text-muted); font-size: 0.86rem; margin-top: 4px;"></p>
          </div>
          <button id="close-modal-btn" class="close-btn" type="button" aria-label="Đóng">×</button>
        </div>

        <div class="option-group">
          <span class="option-label">1. Chọn Size</span>
          <div id="size-chips" class="chip-grid"></div>
        </div>

        <div class="option-group">
          <span class="option-label">2. Chọn mức đường</span>
          <div id="sugar-chips" class="chip-grid"></div>
        </div>

        <div class="option-group">
          <span class="option-label">3. Chọn mức đá</span>
          <div id="ice-chips" class="chip-grid"></div>
        </div>

        <div class="option-group">
          <span class="option-label">4. Thêm Topping (tùy chọn)</span>
          <div id="topping-list" class="topping-list"></div>
        </div>

        <button id="confirm-add-btn" class="btn-primary" style="width: 100%;" type="button">
          Thêm vào giỏ hàng
        </button>
      </div>
    </div>

    <!-- Ngăn kéo Giỏ hàng -->
    <div id="cart-drawer-overlay" class="drawer-overlay">
      <div class="drawer" role="dialog" aria-modal="true">
        <div class="modal-header" style="margin-bottom: 0;">
          <h3 style="color: var(--primary-dark);">🛒 Giỏ hàng của bạn</h3>
          <button id="close-cart-btn" class="close-btn" type="button" aria-label="Đóng">×</button>
        </div>

        <div id="cart-items" class="drawer-items"></div>

        <form id="checkout-form" class="checkout-form">
          <div class="total-row">
            <span>Tổng cộng</span>
            <span id="cart-total">0đ</span>
          </div>
          <input id="cust-name" type="text" placeholder="Họ tên của bạn *" required />
          <input id="cust-phone" type="tel" placeholder="Số điện thoại *" required />
          <input id="cust-note" type="text" placeholder="Ghi chú (VD: ghé lấy sau 10 phút / giao cổng trường)" />
          <button id="submit-order-btn" type="submit" class="btn-primary" style="width: 100%;">
            Đặt hàng ngay
          </button>
        </form>
      </div>
    </div>

    <div id="toast" class="toast"></div>
  `;
}

function renderMenu() {
  const grid = document.getElementById('menu-grid');
  const items = getFilteredMenu();

  if (!items.length) {
    grid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1 / -1;">Không tìm thấy món phù hợp với từ khóa "${state.searchQuery}".</p>`;
    return;
  }

  grid.innerHTML = items
    .map(
      (item) => `
      <article class="drink-card">
        <div class="drink-img-wrap">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          ${item.badge ? `<span class="drink-badge">${item.badge}</span>` : ''}
        </div>
        <div class="drink-body">
          <h3 class="drink-name">${item.name}</h3>
          <p class="drink-desc">${item.description}</p>
          <div class="drink-footer">
            <div class="drink-price">${formatVND(item.priceM)} <small>/ Size M</small></div>
            <button class="add-btn" data-drink-id="${item.id}" type="button">+ Chọn món</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('.add-btn').forEach((btn) => {
    btn.addEventListener('click', () => openDrinkModal(btn.dataset.drinkId));
  });
}

function renderReviews() {
  const grid = document.getElementById('reviews-grid');
  grid.innerHTML = state.reviews
    .map(
      (rev) => `
      <article class="review-card">
        <div class="review-stars">${'★'.repeat(rev.rating)}${'☆'.repeat(5 - rev.rating)}</div>
        <p class="review-text">"${rev.comment}"</p>
        <div class="review-meta">
          <strong>${rev.author}</strong>
          <span>${rev.createdAt}</span>
        </div>
      </article>
    `
    )
    .join('');
}

function openDrinkModal(drinkId) {
  const drink = state.menu.find((d) => d.id === drinkId);
  if (!drink) return;

  state.selectedDrink = drink;
  state.customSize = 'M';
  state.customSugar = SUGAR_LEVELS[0];
  state.customIce = ICE_LEVELS[0];
  state.customToppings = new Set();

  document.getElementById('modal-drink-name').textContent = drink.name;
  document.getElementById('modal-drink-desc').textContent = drink.description;

  renderModalOptions();
  document.getElementById('drink-modal-overlay').classList.add('open');
}

function renderModalOptions() {
  const sizeWrap = document.getElementById('size-chips');
  sizeWrap.innerHTML = SIZES.map(
    (s) => `
      <button type="button" class="chip ${state.customSize === s.id ? 'selected' : ''}" data-size="${s.id}">
        ${s.label} ${s.extraPrice ? `(+${formatVND(s.extraPrice)})` : ''}
      </button>
    `
  ).join('');
  sizeWrap.querySelectorAll('.chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.customSize = btn.dataset.size;
      renderModalOptions();
    });
  });

  const sugarWrap = document.getElementById('sugar-chips');
  sugarWrap.innerHTML = SUGAR_LEVELS.map(
    (level) => `
      <button type="button" class="chip ${state.customSugar === level ? 'selected' : ''}" data-sugar="${level}">
        ${level}
      </button>
    `
  ).join('');
  sugarWrap.querySelectorAll('.chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.customSugar = btn.dataset.sugar;
      renderModalOptions();
    });
  });

  const iceWrap = document.getElementById('ice-chips');
  iceWrap.innerHTML = ICE_LEVELS.map(
    (level) => `
      <button type="button" class="chip ${state.customIce === level ? 'selected' : ''}" data-ice="${level}">
        ${level}
      </button>
    `
  ).join('');
  iceWrap.querySelectorAll('.chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.customIce = btn.dataset.ice;
      renderModalOptions();
    });
  });

  const toppingWrap = document.getElementById('topping-list');
  toppingWrap.innerHTML = TOPPINGS.map(
    (t) => `
      <label class="topping-item">
        <span>
          <input type="checkbox" value="${t.id}" ${state.customToppings.has(t.id) ? 'checked' : ''} />
          ${t.name}
        </span>
        <strong>+${formatVND(t.price)}</strong>
      </label>
    `
  ).join('');
  toppingWrap.querySelectorAll('input').forEach((input) => {
    input.addEventListener('change', () => {
      if (input.checked) state.customToppings.add(input.value);
      else state.customToppings.delete(input.value);
      updateModalConfirmPrice();
    });
  });

  updateModalConfirmPrice();
}

function updateModalConfirmPrice() {
  const btn = document.getElementById('confirm-add-btn');
  btn.textContent = `Thêm vào giỏ hàng • ${formatVND(getCustomUnitPrice())}`;
}

function renderCart() {
  document.getElementById('cart-count').textContent = getCartCount();
  document.getElementById('cart-total').textContent = formatVND(getCartTotal());

  const list = document.getElementById('cart-items');
  if (!state.cart.length) {
    list.innerHTML = `<p style="color: var(--text-muted); text-align: center; margin-top: 32px;">Giỏ hàng đang trống. Hãy chọn một ly trà mát lạnh nhé! 🧋</p>`;
    return;
  }

  list.innerHTML = state.cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <div class="cart-item-top">
          <span>${item.name} (Size ${item.size})</span>
          <span>${formatVND(item.unitPrice * item.qty)}</span>
        </div>
        <div class="cart-item-meta">
          Đường: ${item.sugar} • Đá: ${item.ice}
          ${item.toppings.length ? `<br/>Topping: ${item.toppings.join(', ')}` : ''}
        </div>
        <div class="cart-item-actions">
          <div class="qty-control">
            <button type="button" class="qty-btn" data-action="dec" data-idx="${idx}">-</button>
            <strong>${item.qty}</strong>
            <button type="button" class="qty-btn" data-action="inc" data-idx="${idx}">+</button>
          </div>
          <button type="button" style="background:none;border:none;color:#b91c1c;cursor:pointer;font-size:0.82rem;font-weight:600;" data-action="remove" data-idx="${idx}">Xóa</button>
        </div>
      </div>
    `
    )
    .join('');

  list.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      const action = btn.dataset.action;
      if (action === 'inc') state.cart[idx].qty += 1;
      if (action === 'dec') {
        state.cart[idx].qty -= 1;
        if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
      }
      if (action === 'remove') state.cart.splice(idx, 1);
      renderCart();
    });
  });
}

function bindEvents() {
  document.getElementById('filter-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    state.activeCategory = btn.dataset.cat;
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderMenu();
  });

  document.getElementById('search-input').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderMenu();
  });

  const modalOverlay = document.getElementById('drink-modal-overlay');
  document.getElementById('close-modal-btn').addEventListener('click', () => modalOverlay.classList.remove('open'));
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) modalOverlay.classList.remove('open');
  });

  document.getElementById('confirm-add-btn').addEventListener('click', () => {
    if (!state.selectedDrink) return;
    const toppingNames = Array.from(state.customToppings)
      .map((id) => TOPPINGS.find((t) => t.id === id)?.name)
      .filter(Boolean);

    state.cart.push({
      drinkId: state.selectedDrink.id,
      name: state.selectedDrink.name,
      size: state.customSize,
      sugar: state.customSugar,
      ice: state.customIce,
      toppings: toppingNames,
      unitPrice: getCustomUnitPrice(),
      qty: 1
    });

    modalOverlay.classList.remove('open');
    renderCart();
    showToast(`Đã thêm ${state.selectedDrink.name} vào giỏ!`);
  });

  const cartOverlay = document.getElementById('cart-drawer-overlay');
  document.getElementById('open-cart-btn').addEventListener('click', () => cartOverlay.classList.add('open'));
  document.getElementById('close-cart-btn').addEventListener('click', () => cartOverlay.classList.remove('open'));
  cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) cartOverlay.classList.remove('open');
  });

  document.getElementById('checkout-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!state.cart.length) {
      showToast('Giỏ hàng đang trống, hãy chọn ít nhất 1 món nhé!');
      return;
    }

    const btn = document.getElementById('submit-order-btn');
    btn.disabled = true;
    btn.textContent = 'Đang gửi đơn...';

    const orderPayload = {
      customerName: document.getElementById('cust-name').value.trim(),
      customerPhone: document.getElementById('cust-phone').value.trim(),
      note: document.getElementById('cust-note').value.trim(),
      items: state.cart,
      total: getCartTotal()
    };

    const result = await createOrder(orderPayload);
    state.cart = [];
    renderCart();
    e.target.reset();
    cartOverlay.classList.remove('open');

    btn.disabled = false;
    btn.textContent = 'Đặt hàng ngay';

    const savedAt = result.source === 'firebase' ? 'Firebase Firestore' : 'Local Demo';
    showToast(`Đặt hàng thành công! Mã đơn #${result.id} (${savedAt})`);
  });

  document.getElementById('review-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const author = document.getElementById('rev-author').value;
    const rating = document.getElementById('rev-rating').value;
    const comment = document.getElementById('rev-comment').value;

    const newRev = await createReview({ author, rating, comment });
    state.reviews = [newRev, ...state.reviews];
    renderReviews();
    e.target.reset();
    showToast(`Cảm ơn bạn đã gửi đánh giá cho ${SHOP_INFO.name}!`);
  });
}

async function init() {
  renderShell();
  bindEvents();

  const { items, source } = await fetchMenuItems();
  state.menu = items;
  state.dataSource = source;
  state.reviews = await fetchReviews();

  const statusEl = document.getElementById('db-status');
  statusEl.innerHTML =
    source === 'firebase'
      ? '<span class="status-dot"></span><span>Đang kết nối Firebase Firestore (Miễn phí)</span>'
      : `<span class="status-dot" style="background:#d97706"></span><span>${
          isFirebaseConfigured
            ? 'Đang dùng dữ liệu dự phòng Local'
            : 'Chế độ chạy thử Local • Sẵn sàng nối Firebase'
        }</span>`;

  renderMenu();
  renderReviews();
  renderCart();
}

init();
