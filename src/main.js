import './style.css';
import { BRAND, CONTACT } from './data/brand.js';
import { MENU_ITEMS, ORDER_OPTIONS, TOPPING_OPTIONS, formatPrice } from './data/menu.js';
import {
  renderHeader,
  renderHero,
  renderFeaturedSection,
  renderFullMenuSection,
  renderProductCard,
  renderBrandStory,
  renderHighlightsAndPromos,
  renderContactSection,
  renderFooter,
  renderModals
} from './components/sections.js';

const state = {
  activeCategory: 'all',
  searchQuery: '',
  bag: [],
  selectedItem: null,
  selectedSize: '700ml',
  selectedSugar: ORDER_OPTIONS.sugarLevels[1],
  selectedIce: ORDER_OPTIONS.iceLevels[0],
  selectedToppings: new Set()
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
  const q = state.searchQuery.trim().toLowerCase();
  return MENU_ITEMS.filter((item) => {
    const matchCategory = state.activeCategory === 'all' || item.category === state.activeCategory;
    const matchQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });
}

function renderFullMenuGrid() {
  const grid = document.getElementById('full-menu-grid');
  if (!grid) return;

  const items = getFilteredMenu();
  if (!items.length) {
    grid.innerHTML = `<div class="empty-state">Chưa tìm thấy món phù hợp với từ khóa "${state.searchQuery}". Bạn thử chọn danh mục khác nhé!</div>`;
    return;
  }

  grid.innerHTML = items.map(renderProductCard).join('');
}

function getCurrentModalUnitPrice() {
  const item = state.selectedItem;
  if (!item) return 0;
  const basePrice = state.selectedSize === '1 Lít' && item.price1L ? item.price1L : item.price;
  let toppingsTotal = 0;
  state.selectedToppings.forEach((id) => {
    const found = TOPPING_OPTIONS.find((t) => t.id === id);
    if (found) toppingsTotal += found.price;
  });
  return basePrice + toppingsTotal;
}

function updateModalAddButton() {
  const btn = document.getElementById('add-to-bag-btn');
  if (!btn) return;
  btn.textContent = `Thêm vào phiếu đặt món • ${formatPrice(getCurrentModalUnitPrice())}`;
}

function openProductModal(itemId) {
  const item = MENU_ITEMS.find((m) => m.id === itemId);
  if (!item) return;

  state.selectedItem = item;
  state.selectedSize = item.isToppingOnly ? item.sizeNote || '1 phần' : '700ml';
  state.selectedSugar = ORDER_OPTIONS.sugarLevels[1];
  state.selectedIce = ORDER_OPTIONS.iceLevels[0];
  state.selectedToppings = new Set();

  document.getElementById('modal-category').textContent = item.categoryLabel;
  document.getElementById('modal-title').textContent = item.name;
  document.getElementById('modal-img').src = item.image;
  document.getElementById('modal-img').alt = item.name;
  document.getElementById('modal-desc').textContent = item.description;
  document.getElementById('modal-price').textContent = item.price1L
    ? `700ml: ${formatPrice(item.price)} • 1 Lít: ${formatPrice(item.price1L)}`
    : formatPrice(item.price);
  document.getElementById('modal-note-input').value = '';

  const isDrink = !item.isToppingOnly;
  document.getElementById('modal-size-block').hidden = !isDrink;
  document.getElementById('modal-sugar-block').hidden = !isDrink;
  document.getElementById('modal-ice-block').hidden = !isDrink;
  document.getElementById('modal-topping-block').hidden = !isDrink;

  renderOptionChips();
  document.getElementById('product-modal-overlay').hidden = false;
}

function renderOptionChips() {
  const item = state.selectedItem;
  if (!item) return;

  // Size chips
  const sizeWrap = document.getElementById('modal-size-chips');
  const sizes = item.price1L
    ? [
        { label: '700ml', text: `Size 700ml (${formatPrice(item.price)})` },
        { label: '1 Lít', text: `Size 1 Lít (${formatPrice(item.price1L)})` }
      ]
    : [{ label: '700ml', text: `Size 700ml (${formatPrice(item.price)})` }];

  sizeWrap.innerHTML = sizes
    .map(
      (s) =>
        `<button type="button" class="chip-btn ${state.selectedSize === s.label ? 'selected' : ''}" data-size="${s.label}">${s.text}</button>`
    )
    .join('');

  // Sugar chips
  const sugarWrap = document.getElementById('modal-sugar-chips');
  sugarWrap.innerHTML = ORDER_OPTIONS.sugarLevels
    .map(
      (lvl) =>
        `<button type="button" class="chip-btn ${state.selectedSugar === lvl ? 'selected' : ''}" data-sugar="${lvl}">${lvl}</button>`
    )
    .join('');

  // Ice chips
  const iceWrap = document.getElementById('modal-ice-chips');
  iceWrap.innerHTML = ORDER_OPTIONS.iceLevels
    .map(
      (lvl) =>
        `<button type="button" class="chip-btn ${state.selectedIce === lvl ? 'selected' : ''}" data-ice="${lvl}">${lvl}</button>`
    )
    .join('');

  // Toppings list
  const topWrap = document.getElementById('modal-topping-list');
  topWrap.innerHTML = TOPPING_OPTIONS.map(
    (t) => `
      <label class="topping-pick">
        <span>
          <input type="checkbox" value="${t.id}" ${state.selectedToppings.has(t.id) ? 'checked' : ''} />
          ${t.name}
        </span>
        <strong>+${formatPrice(t.price)}</strong>
      </label>
    `
  ).join('');

  updateModalAddButton();
}

function getTotalQty() {
  return state.bag.reduce((sum, entry) => sum + entry.qty, 0);
}

function getTotalPrice() {
  return state.bag.reduce((sum, entry) => sum + entry.unitPrice * entry.qty, 0);
}

function buildOrderMessage() {
  if (!state.bag.length) {
    return `Xin chào ${BRAND.name}, mình muốn đặt nước ạ!`;
  }
  const lines = state.bag.map((entry, i) => {
    const detailParts = entry.isToppingOnly
      ? [entry.size]
      : [
          entry.size,
          entry.sugar,
          entry.ice,
          ...(entry.toppings.length ? [`Topping: ${entry.toppings.join(', ')}`] : [])
        ];
    if (entry.note) detailParts.push(`Ghi chú: ${entry.note}`);
    return `${i + 1}. ${entry.name} x${entry.qty} (${detailParts.join(' • ')}) — ${formatPrice(entry.unitPrice * entry.qty)}`;
  });
  return `Xin chào ${BRAND.name}, mình muốn đặt:\n${lines.join('\n')}\nTổng tạm tính: ${formatPrice(getTotalPrice())}`;
}

function renderBag() {
  const totalQty = getTotalQty();
  const badge = document.getElementById('bag-count');
  badge.textContent = totalQty;
  badge.hidden = totalQty === 0;

  document.getElementById('bag-total-qty').textContent = `${totalQty} món`;
  document.getElementById('bag-total-price').textContent = formatPrice(getTotalPrice());

  const list = document.getElementById('bag-items-list');
  if (!state.bag.length) {
    list.innerHTML = `<div class="empty-state">Phiếu đặt món đang trống. Chọn món yêu thích từ thực đơn Nhà Sóc nhé!</div>`;
  } else {
    list.innerHTML = state.bag
      .map(
        (entry, idx) => `
          <div class="bag-item">
            <div class="bag-item-head">
              <span>${entry.name} ${entry.isToppingOnly ? '' : `(${entry.size})`}</span>
              <span>${formatPrice(entry.unitPrice * entry.qty)}</span>
            </div>
            <div class="bag-item-meta">
              ${entry.isToppingOnly ? entry.size : `${entry.sugar} • ${entry.ice}`}
              ${entry.toppings.length ? `<br/>Topping: ${entry.toppings.join(', ')}` : ''}
              ${entry.note ? `<br/>Ghi chú: ${entry.note}` : ''}
            </div>
            <div class="bag-item-controls">
              <div class="qty-box">
                <button type="button" class="qty-btn" data-bag-action="dec" data-idx="${idx}" aria-label="Giảm số lượng">-</button>
                <strong>${entry.qty}</strong>
                <button type="button" class="qty-btn" data-bag-action="inc" data-idx="${idx}" aria-label="Tăng số lượng">+</button>
              </div>
              <button type="button" class="remove-btn" data-bag-action="remove" data-idx="${idx}">Xóa</button>
            </div>
          </div>
        `
      )
      .join('');
  }

  const hint = document.getElementById('order-channel-hint');
  hint.textContent = CONTACT.isOrderLinkConfigured
    ? 'Bấm nút xanh để mở Zalo / kênh nhắn tin của Nhà Sóc và gửi đơn nhanh.'
    : 'Lưu ý: Link Zalo & SĐT hiện đang là mục chờ cập nhật (src/data/brand.js). Bạn có thể sao chép đơn hoặc điền link Zalo thật để gửi trực tiếp.';
}

function bindEvents() {
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  mobileBtn.addEventListener('click', () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    mobileBtn.setAttribute('aria-expanded', String(isHidden));
  });
  mobileNav.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      mobileNav.hidden = true;
      mobileBtn.setAttribute('aria-expanded', 'false');
    }
  });

  document.getElementById('category-filters').addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-pill');
    if (!pill) return;
    state.activeCategory = pill.dataset.category;
    document.querySelectorAll('.filter-pill').forEach((btn) => {
      const active = btn === pill;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    renderFullMenuGrid();
  });

  document.getElementById('menu-search-input').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderFullMenuGrid();
  });

  app.addEventListener('click', (e) => {
    const orderBtn = e.target.closest('.product-order-btn');
    if (orderBtn) {
      openProductModal(orderBtn.dataset.itemId);
    }
  });

  const productModal = document.getElementById('product-modal-overlay');
  document.getElementById('close-product-modal').addEventListener('click', () => {
    productModal.hidden = true;
  });
  productModal.addEventListener('click', (e) => {
    if (e.target === productModal) productModal.hidden = true;
  });

  document.getElementById('modal-size-chips').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-size]');
    if (!btn) return;
    state.selectedSize = btn.dataset.size;
    renderOptionChips();
  });

  document.getElementById('modal-sugar-chips').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sugar]');
    if (!btn) return;
    state.selectedSugar = btn.dataset.sugar;
    renderOptionChips();
  });

  document.getElementById('modal-ice-chips').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-ice]');
    if (!btn) return;
    state.selectedIce = btn.dataset.ice;
    renderOptionChips();
  });

  document.getElementById('modal-topping-list').addEventListener('change', (e) => {
    const input = e.target.closest('input[type="checkbox"]');
    if (!input) return;
    if (input.checked) state.selectedToppings.add(input.value);
    else state.selectedToppings.delete(input.value);
    updateModalAddButton();
  });

  document.getElementById('add-to-bag-btn').addEventListener('click', () => {
    if (!state.selectedItem) return;
    const note = document.getElementById('modal-note-input').value.trim();
    const toppingNames = Array.from(state.selectedToppings)
      .map((id) => TOPPING_OPTIONS.find((t) => t.id === id)?.name)
      .filter(Boolean);

    state.bag.push({
      id: state.selectedItem.id,
      name: state.selectedItem.name,
      isToppingOnly: Boolean(state.selectedItem.isToppingOnly),
      size: state.selectedSize,
      sugar: state.selectedSugar,
      ice: state.selectedIce,
      toppings: toppingNames,
      unitPrice: getCurrentModalUnitPrice(),
      note,
      qty: 1
    });
    productModal.hidden = true;
    renderBag();
    showToast(`Đã thêm ${state.selectedItem.name} vào phiếu đặt món!`);
  });

  const bagDrawer = document.getElementById('bag-drawer-overlay');
  const openBag = () => {
    renderBag();
    bagDrawer.hidden = false;
  };
  document.getElementById('open-bag-btn').addEventListener('click', openBag);
  document.getElementById('hero-order-btn').addEventListener('click', openBag);
  document.getElementById('close-bag-btn').addEventListener('click', () => {
    bagDrawer.hidden = true;
  });
  bagDrawer.addEventListener('click', (e) => {
    if (e.target === bagDrawer) bagDrawer.hidden = true;
  });

  document.getElementById('bag-items-list').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-bag-action]');
    if (!btn) return;
    const idx = Number(btn.dataset.idx);
    const action = btn.dataset.bagAction;
    if (action === 'inc') state.bag[idx].qty += 1;
    if (action === 'dec') {
      state.bag[idx].qty -= 1;
      if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
    }
    if (action === 'remove') state.bag.splice(idx, 1);
    renderBag();
  });

  document.getElementById('copy-order-btn').addEventListener('click', async () => {
    const text = buildOrderMessage();
    try {
      await navigator.clipboard.writeText(text);
      showToast('Đã sao chép nội dung đơn hàng!');
    } catch {
      showToast('Không thể sao chép tự động — bạn hãy mở mục Liên hệ để đặt nhé.');
    }
  });

  document.getElementById('send-zalo-order-btn').addEventListener('click', async () => {
    const text = buildOrderMessage();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Bỏ qua nếu trình duyệt chặn clipboard
    }

    if (CONTACT.isOrderLinkConfigured && CONTACT.zaloHref.startsWith('http')) {
      window.open(CONTACT.zaloHref, '_blank', 'noopener,noreferrer');
      showToast('Đã sao chép đơn & mở Zalo của Nhà Sóc!');
    } else {
      bagDrawer.hidden = true;
      document.getElementById('lien-he')?.scrollIntoView({ behavior: 'smooth' });
      showToast('Đã sao chép đơn! Hãy cập nhật link Zalo thật trong mục Liên hệ.');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      productModal.hidden = true;
      bagDrawer.hidden = true;
    }
  });
}

function init() {
  const featuredItems = MENU_ITEMS.filter((item) => item.featured);
  app.innerHTML = `
    ${renderHeader()}
    <main>
      ${renderHero()}
      ${renderFeaturedSection(featuredItems)}
      ${renderFullMenuSection()}
      ${renderBrandStory()}
      ${renderHighlightsAndPromos()}
      ${renderContactSection()}
    </main>
    ${renderFooter()}
    ${renderModals()}
  `;

  renderFullMenuGrid();
  renderBag();
  bindEvents();
}

init();
