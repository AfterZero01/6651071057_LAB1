// DecorHome Multi-Page & SPA Application (Ogani Structure)
const CATEGORIES = [
  'Tất cả',
  'Đèn trang trí',
  'Bình hoa & Gốm sứ',
  'Tranh treo tường',
  'Thảm & Gối tựa',
  'Kệ gỗ & Tủ nhỏ',
  'Gương & Đồng hồ',
  'Cây xanh giả'
];

const PRODUCTS = [
  {
    id: 1,
    name: 'Đèn bàn gốm sứ Bắc Âu',
    category: 'Đèn trang trí',
    price: 680000,
    oldPrice: 850000,
    color: 'Trắng',
    size: 'Vừa',
    rating: 4.9,
    tag: 'latest',
    img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
    desc: 'Đèn bàn thân gốm men lì kết hợp chao vải linen tản sáng dịu nhẹ, phù hợp phòng ngủ và góc đọc sách.'
  },
  {
    id: 2,
    name: 'Bình hoa gốm vân sọc thủ công',
    category: 'Bình hoa & Gốm sứ',
    price: 320000,
    oldPrice: 400000,
    color: 'Be',
    size: 'Nhỏ',
    rating: 4.8,
    tag: 'top',
    img: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=600&q=80',
    desc: 'Bình gốm nung nhiệt độ cao với bề mặt vân sọc tối giản, lý tưởng cho hoa khô hoặc hoa tươi cành dài.'
  },
  {
    id: 3,
    name: 'Bộ 3 tranh canvas trừu tượng Wabi-Sabi',
    category: 'Tranh treo tường',
    price: 950000,
    oldPrice: 1200000,
    color: 'Nâu',
    size: 'Lớn',
    rating: 5.0,
    tag: 'best',
    img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
    desc: 'Bộ 3 tranh in canvas sắc nét kèm khung gỗ sồi tự nhiên, tôn lên chiều sâu hiện đại cho phòng khách.'
  },
  {
    id: 4,
    name: 'Thảm trải sàn dệt cotton họa tiết Boho',
    category: 'Thảm & Gối tựa',
    price: 1150000,
    oldPrice: 1450000,
    color: 'Be',
    size: 'Lớn',
    rating: 4.7,
    tag: 'best',
    img: 'https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=600&q=80',
    desc: 'Chất liệu cotton dệt mềm mại, chống trượt tốt, dễ vệ sinh và tạo cảm giác ấm cúng cho không gian.'
  },
  {
    id: 5,
    name: 'Kệ gỗ sồi 3 tầng tối giản',
    category: 'Kệ gỗ & Tủ nhỏ',
    price: 1490000,
    oldPrice: 1790000,
    color: 'Nâu',
    size: 'Lớn',
    rating: 4.9,
    tag: 'latest',
    img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80',
    desc: 'Kệ trưng bày làm từ gỗ sồi xử lý chống mối mọt, dễ lắp ráp, chịu lực cao.'
  },
  {
    id: 6,
    name: 'Gương toàn thân viền gỗ bo tròn',
    category: 'Gương & Đồng hồ',
    price: 1250000,
    oldPrice: null,
    color: 'Nâu',
    size: 'Lớn',
    rating: 4.8,
    tag: 'top',
    img: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=600&q=80',
    desc: 'Gương tráng bạc chống ố mốc, phản chiếu trung thực, giúp mở rộng thị giác cho căn phòng.'
  },
  {
    id: 7,
    name: 'Cây bàng Singapore giả kèm chậu cói',
    category: 'Cây xanh giả',
    price: 540000,
    oldPrice: 650000,
    color: 'Xanh lá',
    size: 'Vừa',
    rating: 4.7,
    tag: 'latest',
    img: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=600&q=80',
    desc: 'Lá nhựa PE cao cấp vân lá sống động như thật, không cần tưới nước, đi kèm giỏ cói thủ công.'
  },
  {
    id: 8,
    name: 'Set 2 gối tựa sofa vải bố cao cấp',
    category: 'Thảm & Gối tựa',
    price: 390000,
    oldPrice: null,
    color: 'Xám',
    size: 'Nhỏ',
    rating: 4.6,
    tag: 'best',
    img: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80',
    desc: 'Vỏ gối vải linen thoáng mát có khóa kéo ẩn, ruột bông gòn đàn hồi êm ái.'
  },
  {
    id: 9,
    name: 'Đèn thả trần mây tre đan thủ công',
    category: 'Đèn trang trí',
    price: 780000,
    oldPrice: 920000,
    color: 'Be',
    size: 'Vừa',
    rating: 4.9,
    tag: 'top',
    img: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80',
    desc: 'Chao đèn đan tay tỉ mỉ từ mây tự nhiên, mang lại ánh sáng ấm áp cho bàn ăn hoặc quầy bar.'
  },
  {
    id: 10,
    name: 'Đồng hồ treo tường kim trôi tối giản',
    category: 'Gương & Đồng hồ',
    price: 420000,
    oldPrice: 490000,
    color: 'Trắng',
    size: 'Nhỏ',
    rating: 4.8,
    tag: 'latest',
    img: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=600&q=80',
    desc: 'Bộ máy kim trôi siêu êm không gây tiếng động, thiết kế mặt số nổi thanh lịch.'
  },
  {
    id: 11,
    name: 'Bình gốm Donut nghệ thuật',
    category: 'Bình hoa & Gốm sứ',
    price: 290000,
    oldPrice: null,
    color: 'Trắng',
    size: 'Nhỏ',
    rating: 4.9,
    tag: 'best',
    img: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&w=600&q=80',
    desc: 'Thiết kế khoét tròn độc đáo chuẩn phong cách Bắc Âu, đẹp ngay cả khi không cắm hoa.'
  },
  {
    id: 12,
    name: 'Tủ đầu giường gỗ thông có ngăn kéo',
    category: 'Kệ gỗ & Tủ nhỏ',
    price: 1190000,
    oldPrice: 1390000,
    color: 'Nâu',
    size: 'Vừa',
    rating: 4.8,
    tag: 'top',
    img: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=600&q=80',
    desc: 'Thiết kế gọn nhẹ kèm 2 ngăn kéo ray trượt êm, phù hợp phòng ngủ chung cư hiện đại.'
  }
];

const BLOGS = [
  {
    id: 1,
    title: '5 nguyên tắc phối ánh sáng giúp phòng khách ấm cúng hơn',
    date: '05 Th12, 2026',
    comments: 12,
    category: 'Ánh sáng',
    img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=80',
    excerpt: 'Kết hợp đèn trần, đèn bàn và ánh sáng tự nhiên đúng nhiệt độ màu sẽ thay đổi hoàn toàn cảm giác không gian.',
    content: 'Ánh sáng là yếu tố quyết định cảm xúc của căn phòng. Thay vì chỉ dùng một bóng đèn trần công suất lớn, hãy chia ánh sáng thành 3 lớp: ánh sáng tổng thể, ánh sáng chức năng (đèn đọc sách, đèn bàn) và ánh sáng điểm nhấn (đèn rọi tranh). Nhiệt độ màu 3000K-3500K luôn mang lại cảm giác thư giãn và ấm áp nhất cho phòng khách và phòng ngủ.'
  },
  {
    id: 2,
    title: 'Xu hướng trang trí phong cách Japandi tối giản năm 2026',
    date: '28 Th11, 2026',
    comments: 8,
    category: 'Xu hướng',
    img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=700&q=80',
    excerpt: 'Sự giao thoa giữa nét mộc mạc Nhật Bản và công năng Bắc Âu tiếp tục dẫn đầu bảng xếp hạng nội thất.',
    content: 'Japandi đề cao vật liệu tự nhiên như gỗ sáng màu, gốm thô, vải linen và bảng màu trung tính (be, trắng kem, xám nhạt, nâu gỗ). Điểm mấu chốt của phong cách này là giảm thiểu đồ đạc dư thừa và đầu tư vào những món đồ trang trí có đường nét tinh giản, bền vững theo thời gian.'
  },
  {
    id: 3,
    title: 'Cách chọn thảm trải sàn phù hợp với diện tích căn hộ nhỏ',
    date: '19 Th11, 2026',
    comments: 15,
    category: 'Mẹo Decor',
    img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80',
    excerpt: 'Chọn sai kích thước thảm có thể khiến phòng trông chật hơn. Đây là công thức đo chuẩn từ kiến trúc sư.',
    content: 'Với phòng khách nhỏ, thảm nên đặt ít nhất hai chân trước của ghế sofa lên trên mép thảm để tạo sự liên kết. Các gam màu sáng hoặc họa tiết hình học đơn giản sẽ giúp mở rộng không gian thị giác hiệu quả hơn so với thảm tối màu quá dày.'
  }
];

const PAGE_FILES = {
  home: 'index.html',
  shop: 'shop-grid.html',
  detail: 'shop-details.html',
  cart: 'shoping-cart.html',
  checkout: 'checkout.html',
  blog: 'blog.html',
  'blog-detail': 'blog-details.html',
  contact: 'contact.html'
};

const IS_ZIP_PREVIEW = /\.zip/i.test(window.location.href);

function loadSaved(key, fallback) {
  try {
    const raw = localStorage.getItem('decorhome_' + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveState() {
  try {
    localStorage.setItem('decorhome_cart', JSON.stringify(state.cart));
    localStorage.setItem('decorhome_wishlist', JSON.stringify(state.wishlist));
    localStorage.setItem('decorhome_coupon', JSON.stringify(state.couponApplied));
  } catch (e) {}
}

const params = new URLSearchParams(window.location.search);
const initialPage = document.body.dataset.page || 'home';

const state = {
  view: initialPage,
  selectedProductId: Number(params.get('id')) || 1,
  selectedBlogId: Number(params.get('id')) || 1,
  featuredCategory: 'Tất cả',
  shopCategory: params.get('cat') || 'Tất cả',
  shopColor: 'Tất cả',
  shopSize: 'Tất cả',
  shopMaxPrice: 2000000,
  shopSort: 'default',
  shopPage: 1,
  searchQuery: params.get('q') || '',
  cart: loadSaved('cart', [
    { id: 1, qty: 1 },
    { id: 2, qty: 2 }
  ]),
  wishlist: loadSaved('wishlist', [3]),
  couponApplied: loadSaved('coupon', false),
  catMenuOpen: true
};

function formatVND(num) {
  return num.toLocaleString('vi-VN') + 'đ';
}

function fallbackImg(name) {
  const safe = encodeURIComponent(name);
  return `https://placehold.co/600x600/f5f5f5/7fad39?text=${safe}`;
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}

function getCartSubtotal() {
  return state.cart.reduce((sum, item) => {
    const p = PRODUCTS.find(x => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function getCartTotal() {
  const sub = getCartSubtotal();
  return state.couponApplied ? Math.round(sub * 0.9) : sub;
}

function updateHeaderStats() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  const cartEl = document.getElementById('cart-count');
  const wishEl = document.getElementById('wishlist-count');
  const totalEl = document.getElementById('header-total');
  if (cartEl) cartEl.textContent = count;
  if (wishEl) wishEl.textContent = state.wishlist.length;
  if (totalEl) totalEl.textContent = formatVND(getCartTotal());
}

function addToCart(id, qty = 1) {
  const existing = state.cart.find(i => i.id === id);
  if (existing) existing.qty += qty;
  else state.cart.push({ id, qty });
  saveState();
  updateHeaderStats();
  const p = PRODUCTS.find(x => x.id === id);
  showToast(`Đã thêm "${p.name}" vào giỏ hàng`);
}

function toggleWishlist(id) {
  const idx = state.wishlist.indexOf(id);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast('Đã xóa khỏi danh sách yêu thích');
  } else {
    state.wishlist.push(id);
    showToast('Đã thêm vào danh sách yêu thích');
  }
  saveState();
  updateHeaderStats();
}

function navigate(view, param = null) {
  // If user opened directly inside a .zip without extracting, switch views in-memory so links never break
  if (IS_ZIP_PREVIEW) {
    state.view = view;
    if (view === 'detail' && param) state.selectedProductId = param;
    if (view === 'blog-detail' && param) state.selectedBlogId = param;
    if (view === 'shop' && param) {
      state.shopCategory = param;
      state.shopPage = 1;
    }
    closeMobileMenu();
    document.querySelectorAll('.main-nav a').forEach(a => {
      a.classList.toggle('active', a.dataset.view === view || (view === 'detail' && a.dataset.view === 'shop'));
    });
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const targetFile = PAGE_FILES[view] || 'index.html';
  const query = new URLSearchParams();
  if ((view === 'detail' || view === 'blog-detail') && param) {
    query.set('id', param);
  }
  if (view === 'shop') {
    if (param) query.set('cat', param);
    if (state.searchQuery) query.set('q', state.searchQuery);
  }
  const qs = query.toString();
  window.location.href = qs ? `${targetFile}?${qs}` : targetFile;
}

function openMobileMenu() {
  document.getElementById('mobile-drawer').classList.add('open');
  document.getElementById('mobile-overlay').classList.add('open');
}

function closeMobileMenu() {
  document.getElementById('mobile-drawer').classList.remove('open');
  document.getElementById('mobile-overlay').classList.remove('open');
}

function handleSearch(e) {
  e.preventDefault();
  const val = document.getElementById('global-search-input').value.trim();
  state.searchQuery = val;
  navigate('shop');
}

function renderProductCard(p) {
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return `
    <div class="product-card">
      <div class="product-img-wrap">
        ${discount ? `<span class="product-badge">-${discount}%</span>` : ''}
        <img src="${p.img}" alt="${p.name}" onerror="this.src='${fallbackImg(p.name)}'" onclick="navigate('detail', ${p.id})">
        <div class="product-hover-actions">
          <button title="Yêu thích" onclick="toggleWishlist(${p.id})"><i class="fa fa-heart"></i></button>
          <button title="Xem chi tiết" onclick="navigate('detail', ${p.id})"><i class="fa fa-eye"></i></button>
          <button title="Thêm giỏ hàng" onclick="addToCart(${p.id})"><i class="fa fa-shopping-cart"></i></button>
        </div>
      </div>
      <div class="product-title" onclick="navigate('detail', ${p.id})">${p.name}</div>
      <div class="product-price">
        ${formatVND(p.price)}
        ${p.oldPrice ? `<span class="old-price">${formatVND(p.oldPrice)}</span>` : ''}
      </div>
    </div>
  `;
}

function renderHome() {
  const featured = state.featuredCategory === 'Tất cả'
    ? PRODUCTS.slice(0, 8)
    : PRODUCTS.filter(p => p.category === state.featuredCategory);

  const catCards = [
    { name: 'Đèn trang trí', img: PRODUCTS[0].img },
    { name: 'Bình hoa & Gốm sứ', img: PRODUCTS[1].img },
    { name: 'Tranh treo tường', img: PRODUCTS[2].img },
    { name: 'Thảm & Gối tựa', img: PRODUCTS[3].img }
  ];

  const latest = PRODUCTS.filter(p => p.tag === 'latest').slice(0, 3);
  const topRated = PRODUCTS.filter(p => p.tag === 'top').slice(0, 3);
  const best = PRODUCTS.filter(p => p.tag === 'best').slice(0, 3);

  const renderMiniCol = (title, items) => `
    <div class="triple-col">
      <h4>${title}</h4>
      ${items.map(p => `
        <div class="mini-product" onclick="navigate('detail', ${p.id})">
          <img src="${p.img}" alt="${p.name}" onerror="this.src='${fallbackImg(p.name)}'">
          <div>
            <h6>${p.name}</h6>
            <span>${formatVND(p.price)}</span>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  return `
    <section class="hero-section">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-categories">
            <div class="hero-categories-all" onclick="state.catMenuOpen = !state.catMenuOpen; renderApp();">
              <span><i class="fa fa-bars" style="margin-right:10px"></i> Danh mục sản phẩm</span>
              <i class="fa fa-chevron-down"></i>
            </div>
            <ul class="${state.catMenuOpen ? '' : 'collapsed'}">
              ${CATEGORIES.slice(1).map(c => `<li><a onclick="navigate('shop', '${c}')">${c}</a></li>`).join('')}
            </ul>
          </div>
          <div>
            <div class="hero-search-row">
              <form class="hero-search-form" onsubmit="handleSearch(event)">
                <input id="global-search-input" type="text" placeholder="Bạn đang tìm đồ decor gì?" value="${state.searchQuery}">
                <button type="submit">TÌM KIẾM</button>
              </form>
              <div class="hero-phone">
                <div class="hero-phone-icon"><i class="fa fa-phone"></i></div>
                <div class="hero-phone-text">
                  <h5>0909 123 456</h5>
                  <span>Hỗ trợ 24/7</span>
                </div>
              </div>
            </div>
            <div class="hero-banner">
              <div class="hero-banner-text">
                <span>DECOR CHUẨN BẮC ÂU</span>
                <h2>Không Gian Sống<br>Tinh Tế & Ấm Cúng</h2>
                <p>Miễn phí giao hàng toàn quốc cho đơn từ 500.000đ</p>
                <button class="primary-btn" onclick="navigate('shop')">MUA NGAY</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="categories-section">
      <div class="container">
        <div class="categories-grid">
          ${catCards.map(c => `
            <div class="category-card" onclick="navigate('shop', '${c.name}')">
              <img src="${c.img}" alt="${c.name}" onerror="this.src='${fallbackImg(c.name)}'">
              <h5>${c.name}</h5>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="featured-section">
      <div class="container">
        <div class="section-title"><h2>Sản Phẩm Nổi Bật</h2></div>
        <div class="featured-controls">
          ${['Tất cả', 'Đèn trang trí', 'Bình hoa & Gốm sứ', 'Tranh treo tường', 'Thảm & Gối tựa'].map(cat => `
            <button class="${state.featuredCategory === cat ? 'active' : ''}" onclick="state.featuredCategory='${cat}'; renderApp();">${cat}</button>
          `).join('')}
        </div>
        <div class="products-grid">
          ${featured.map(renderProductCard).join('')}
        </div>
      </div>
    </section>

    <section class="banners-section">
      <div class="container">
        <div class="banners-grid">
          <div class="promo-banner" style="background-image: linear-gradient(90deg, rgba(255,255,255,0.92) 45%, rgba(255,255,255,0.2)), url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80')">
            <h3>Góc Thư Giãn Tối Giản</h3>
            <p>Giảm thêm 10% với mã <strong>DECOR10</strong></p>
            <div><button class="primary-btn" onclick="navigate('shop')">KHÁM PHÁ</button></div>
          </div>
          <div class="promo-banner" style="background-image: linear-gradient(90deg, rgba(255,255,255,0.92) 45%, rgba(255,255,255,0.2)), url('https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80')">
            <h3>Bộ Sưu Tập Đèn & Gốm</h3>
            <p>Thiết kế thủ công tinh xảo cho tổ ấm</p>
            <div><button class="primary-btn" onclick="navigate('shop', 'Đèn trang trí')">XEM NGAY</button></div>
          </div>
        </div>
      </div>
    </section>

    <section class="triple-products-section">
      <div class="container">
        <div class="triple-grid">
          ${renderMiniCol('Sản Phẩm Mới', latest)}
          ${renderMiniCol('Đánh Giá Cao', topRated)}
          ${renderMiniCol('Bán Chạy Nhất', best)}
        </div>
      </div>
    </section>

    <section class="blog-section">
      <div class="container">
        <div class="section-title"><h2>Góc Cảm Hứng Decor</h2></div>
        <div class="blog-grid">
          ${BLOGS.map(b => `
            <div class="blog-card" onclick="navigate('blog-detail', ${b.id})">
              <img src="${b.img}" alt="${b.title}" onerror="this.src='${fallbackImg(b.title)}'">
              <div class="blog-meta">
                <span><i class="fa fa-calendar"></i> ${b.date}</span>
                <span><i class="fa fa-comment"></i> ${b.comments}</span>
              </div>
              <h5>${b.title}</h5>
              <p>${b.excerpt}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderShop() {
  let list = PRODUCTS.filter(p => {
    const matchCat = state.shopCategory === 'Tất cả' || p.category === state.shopCategory;
    const matchColor = state.shopColor === 'Tất cả' || p.color === state.shopColor;
    const matchSize = state.shopSize === 'Tất cả' || p.size === state.shopSize;
    const matchPrice = p.price <= state.shopMaxPrice;
    const matchQuery = !state.searchQuery || p.name.toLowerCase().includes(state.searchQuery.toLowerCase());
    return matchCat && matchColor && matchSize && matchPrice && matchQuery;
  });

  if (state.shopSort === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (state.shopSort === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (state.shopSort === 'rating') list.sort((a, b) => b.rating - a.rating);

  const perPage = 6;
  const totalPages = Math.max(1, Math.ceil(list.length / perPage));
  if (state.shopPage > totalPages) state.shopPage = 1;
  const paged = list.slice((state.shopPage - 1) * perPage, state.shopPage * perPage);

  return `
    <div class="breadcrumb-section">
      <div class="container">
        <h2>Cửa Hàng DecorHome</h2>
        <div class="breadcrumb-links"><a onclick="navigate('home')" style="cursor:pointer">Trang chủ</a> / <span>Cửa hàng</span></div>
      </div>
    </div>
    <div class="container">
      <div class="shop-layout">
        <aside>
          <div class="sidebar-widget">
            <h4>Danh mục</h4>
            <ul class="sidebar-list">
              ${CATEGORIES.map(c => `<li><a class="${state.shopCategory === c ? 'active' : ''}" onclick="state.shopCategory='${c}'; state.shopPage=1; renderApp();">${c}</a></li>`).join('')}
            </ul>
          </div>
          <div class="sidebar-widget">
            <h4>Khoảng giá</h4>
            <input type="range" min="200000" max="2000000" step="50000" value="${state.shopMaxPrice}" style="width:100%; accent-color: var(--primary)" oninput="state.shopMaxPrice=Number(this.value); renderApp();">
            <div style="margin-top:8px; font-weight:700; color:var(--danger)">Tối đa: ${formatVND(state.shopMaxPrice)}</div>
          </div>
          <div class="sidebar-widget">
            <h4>Màu sắc</h4>
            <div class="color-dots">
              ${['Tất cả', 'Trắng', 'Be', 'Nâu', 'Xám', 'Xanh lá'].map(col => `
                <button class="color-btn ${state.shopColor === col ? 'active' : ''}" onclick="state.shopColor='${col}'; state.shopPage=1; renderApp();">${col}</button>
              `).join('')}
            </div>
          </div>
          <div class="sidebar-widget">
            <h4>Kích thước</h4>
            <div class="color-dots">
              ${['Tất cả', 'Nhỏ', 'Vừa', 'Lớn'].map(sz => `
                <button class="color-btn ${state.shopSize === sz ? 'active' : ''}" onclick="state.shopSize='${sz}'; state.shopPage=1; renderApp();">${sz}</button>
              `).join('')}
            </div>
          </div>
        </aside>
        <div>
          <div class="shop-toolbar">
            <div>
              <strong>${list.length}</strong> sản phẩm được tìm thấy
              ${state.searchQuery ? ` cho "<em>${state.searchQuery}</em>" <a style="color:var(--danger);cursor:pointer;margin-left:8px" onclick="state.searchQuery=''; renderApp();">[Xóa]</a>` : ''}
            </div>
            <div>
              <label>Sắp xếp: </label>
              <select onchange="state.shopSort=this.value; renderApp();">
                <option value="default" ${state.shopSort==='default'?'selected':''}>Mặc định</option>
                <option value="price-asc" ${state.shopSort==='price-asc'?'selected':''}>Giá thấp đến cao</option>
                <option value="price-desc" ${state.shopSort==='price-desc'?'selected':''}>Giá cao đến thấp</option>
                <option value="rating" ${state.shopSort==='rating'?'selected':''}>Đánh giá cao nhất</option>
              </select>
            </div>
          </div>
          ${paged.length ? `
            <div class="shop-products-grid">${paged.map(renderProductCard).join('')}</div>
            <div class="pagination">
              ${Array.from({ length: totalPages }, (_, i) => i + 1).map(n => `
                <button class="${state.shopPage === n ? 'active' : ''}" onclick="state.shopPage=${n}; renderApp();">${n}</button>
              `).join('')}
            </div>
          ` : `<p style="padding:40px 0; text-align:center; color:var(--muted)">Không có sản phẩm nào khớp với bộ lọc hiện tại.</p>`}
        </div>
      </div>
    </div>
  `;
}

function renderDetail() {
  const p = PRODUCTS.find(x => x.id === state.selectedProductId) || PRODUCTS[0];
  const related = PRODUCTS.filter(x => x.id !== p.id).slice(0, 4);
  return `
    <div class="breadcrumb-section">
      <div class="container">
        <h2>${p.name}</h2>
        <div class="breadcrumb-links"><a onclick="navigate('home')" style="cursor:pointer">Trang chủ</a> / <a onclick="navigate('shop')" style="cursor:pointer">Cửa hàng</a> / <span>Chi tiết</span></div>
      </div>
    </div>
    <div class="container">
      <div class="detail-grid">
        <img class="detail-img" src="${p.img}" alt="${p.name}" onerror="this.src='${fallbackImg(p.name)}'">
        <div class="detail-info">
          <h3>${p.name}</h3>
          <div class="detail-rating">★★★★★ (${p.rating}/5 - 24 đánh giá)</div>
          <div class="detail-price">${formatVND(p.price)}</div>
          <p class="detail-desc">${p.desc}</p>
          <div class="detail-actions">
            <div class="qty-box">
              <button onclick="const i=document.getElementById('detail-qty'); i.value=Math.max(1, Number(i.value)-1)">-</button>
              <input id="detail-qty" type="text" value="1" readonly>
              <button onclick="const i=document.getElementById('detail-qty'); i.value=Number(i.value)+1">+</button>
            </div>
            <button class="primary-btn" onclick="addToCart(${p.id}, Number(document.getElementById('detail-qty').value))">THÊM VÀO GIỎ</button>
          </div>
          <ul class="detail-meta">
            <li><strong>Tình trạng:</strong> <span>Còn hàng</span></li>
            <li><strong>Danh mục:</strong> <span>${p.category}</span></li>
            <li><strong>Màu sắc:</strong> <span>${p.color}</span></li>
            <li><strong>Kích thước:</strong> <span>${p.size}</span></li>
            <li><strong>Giao hàng:</strong> <span>Giao nhanh 2-4 ngày (Miễn phí từ 500k)</span></li>
          </ul>
        </div>
      </div>
      <div class="section-title"><h2>Sản Phẩm Liên Quan</h2></div>
      <div class="products-grid" style="margin-bottom:60px">${related.map(renderProductCard).join('')}</div>
    </div>
  `;
}

function updateCartQty(id, delta) {
  const item = state.cart.find(x => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter(x => x.id !== id);
  saveState();
  updateHeaderStats();
  renderApp();
}

function removeFromCart(id) {
  state.cart = state.cart.filter(x => x.id !== id);
  saveState();
  updateHeaderStats();
  renderApp();
}

function applyCoupon(e) {
  e.preventDefault();
  const code = document.getElementById('coupon-input').value.trim().toUpperCase();
  if (code === 'DECOR10') {
    state.couponApplied = true;
    saveState();
    showToast('Áp dụng mã DECOR10 thành công! Giảm 10% tổng đơn.');
    updateHeaderStats();
    renderApp();
  } else {
    showToast('Mã giảm giá không hợp lệ. Thử mã: DECOR10');
  }
}

function renderCart() {
  const sub = getCartSubtotal();
  const total = getCartTotal();
  return `
    <div class="breadcrumb-section">
      <div class="container">
        <h2>Giỏ Hàng</h2>
        <div class="breadcrumb-links"><a onclick="navigate('home')" style="cursor:pointer">Trang chủ</a> / <span>Giỏ hàng</span></div>
      </div>
    </div>
    <div class="container">
      ${state.cart.length === 0 ? `
        <div style="text-align:center; padding:60px 0;">
          <p style="margin-bottom:20px; color:var(--muted)">Giỏ hàng của bạn đang trống.</p>
          <button class="primary-btn" onclick="navigate('shop')">TIẾP TỤC MUA SẮM</button>
        </div>
      ` : `
        <table class="cart-table">
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th>Đơn giá</th>
              <th>Số lượng</th>
              <th>Thành tiền</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${state.cart.map(item => {
              const p = PRODUCTS.find(x => x.id === item.id);
              return `
                <tr>
                  <td>
                    <div class="cart-product-cell">
                      <img src="${p.img}" alt="${p.name}" onerror="this.src='${fallbackImg(p.name)}'">
                      <strong>${p.name}</strong>
                    </div>
                  </td>
                  <td>${formatVND(p.price)}</td>
                  <td>
                    <div class="qty-box">
                      <button onclick="updateCartQty(${p.id}, -1)">-</button>
                      <input type="text" value="${item.qty}" readonly>
                      <button onclick="updateCartQty(${p.id}, 1)">+</button>
                    </div>
                  </td>
                  <td><strong>${formatVND(p.price * item.qty)}</strong></td>
                  <td><button style="background:none;border:none;cursor:pointer;font-size:18px;color:var(--muted)" onclick="removeFromCart(${p.id})">&times;</button></td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
        <div class="cart-bottom-grid">
          <div>
            <h4>Mã Giảm Giá</h4>
            <p style="font-size:14px; color:var(--muted); margin-top:6px">Nhập mã <strong>DECOR10</strong> để được giảm 10% giá trị đơn hàng.</p>
            <form class="coupon-form" onsubmit="applyCoupon(event)">
              <input id="coupon-input" type="text" placeholder="Nhập mã giảm giá..." value="${state.couponApplied ? 'DECOR10' : ''}">
              <button class="site-btn" type="submit">ÁP DỤNG</button>
            </form>
          </div>
          <div class="cart-summary-box">
            <h5>Tổng Giỏ Hàng</h5>
            <div class="cart-summary-row"><span>Tạm tính</span><span>${formatVND(sub)}</span></div>
            ${state.couponApplied ? `<div class="cart-summary-row" style="color:var(--primary)"><span>Giảm giá (DECOR10)</span><span>-${formatVND(sub - total)}</span></div>` : ''}
            <div class="cart-summary-row total"><span>Tổng cộng</span><span>${formatVND(total)}</span></div>
            <button class="site-btn" style="width:100%" onclick="navigate('checkout')">TIẾN HÀNH THANH TOÁN</button>
          </div>
        </div>
      `}
    </div>
  `;
}

function submitOrder(e) {
  e.preventDefault();
  state.cart = [];
  state.couponApplied = false;
  saveState();
  updateHeaderStats();
  showToast('Đặt hàng thành công! DecorHome sẽ liên hệ xác nhận sớm.');
  setTimeout(() => { navigate('home'); }, 1200);
}

function renderCheckout() {
  const total = getCartTotal();
  return `
    <div class="breadcrumb-section">
      <div class="container">
        <h2>Thanh Toán</h2>
        <div class="breadcrumb-links"><a onclick="navigate('home')" style="cursor:pointer">Trang chủ</a> / <span>Thanh toán</span></div>
      </div>
    </div>
    <div class="container">
      <form class="checkout-grid" onsubmit="submitOrder(event)">
        <div>
          <h4 style="margin-bottom:20px">Thông Tin Giao Hàng</h4>
          <div class="form-group"><label>Họ và tên *</label><input type="text" required placeholder="Nguyễn Văn A"></div>
          <div class="form-group"><label>Số điện thoại *</label><input type="tel" required placeholder="0909 123 456"></div>
          <div class="form-group"><label>Email *</label><input type="email" required placeholder="email@example.com"></div>
          <div class="form-group"><label>Địa chỉ nhận hàng *</label><input type="text" required placeholder="Số nhà, tên đường, phường/xã, quận/huyện, TP.HCM"></div>
          <div class="form-group"><label>Ghi chú đơn hàng</label><textarea rows="3" placeholder="Ghi chú thêm cho người giao hàng..."></textarea></div>
        </div>
        <div class="cart-summary-box">
          <h5>Đơn Hàng Của Bạn</h5>
          ${state.cart.map(item => {
            const p = PRODUCTS.find(x => x.id === item.id);
            return `<div class="cart-summary-row"><span>${p.name} x${item.qty}</span><span>${formatVND(p.price * item.qty)}</span></div>`;
          }).join('')}
          <div class="cart-summary-row total"><span>Tổng thanh toán</span><span>${formatVND(total)}</span></div>
          <button class="site-btn" style="width:100%" type="submit">ĐẶT HÀNG NGAY</button>
        </div>
      </form>
    </div>
  `;
}

function renderBlog() {
  return `
    <div class="breadcrumb-section">
      <div class="container">
        <h2>Blog & Cảm Hứng</h2>
        <div class="breadcrumb-links"><a onclick="navigate('home')" style="cursor:pointer">Trang chủ</a> / <span>Blog</span></div>
      </div>
    </div>
    <div class="container" style="padding-bottom:70px">
      <div class="blog-grid">
        ${BLOGS.map(b => `
          <div class="blog-card" onclick="navigate('blog-detail', ${b.id})">
            <img src="${b.img}" alt="${b.title}" onerror="this.src='${fallbackImg(b.title)}'">
            <div class="blog-meta">
              <span><i class="fa fa-calendar"></i> ${b.date}</span>
              <span><i class="fa fa-comment"></i> ${b.comments}</span>
            </div>
            <h5>${b.title}</h5>
            <p>${b.excerpt}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderBlogDetail() {
  const b = BLOGS.find(x => x.id === state.selectedBlogId) || BLOGS[0];
  return `
    <div class="breadcrumb-section">
      <div class="container">
        <h2>${b.title}</h2>
        <div class="breadcrumb-links"><a onclick="navigate('home')" style="cursor:pointer">Trang chủ</a> / <a onclick="navigate('blog')" style="cursor:pointer">Blog</a> / <span>Bài viết</span></div>
      </div>
    </div>
    <div class="container" style="max-width:820px; padding-bottom:70px">
      <img src="${b.img}" alt="${b.title}" style="width:100%; height:380px; object-fit:cover; margin-bottom:24px" onerror="this.src='${fallbackImg(b.title)}'">
      <div class="blog-meta" style="margin-bottom:18px">
        <span><i class="fa fa-calendar"></i> ${b.date}</span>
        <span><i class="fa fa-tag"></i> ${b.category}</span>
        <span><i class="fa fa-comment"></i> ${b.comments} bình luận</span>
      </div>
      <p style="font-size:16px; line-height:1.85; color:var(--text); margin-bottom:24px">${b.content}</p>
      <button class="primary-btn" onclick="navigate('blog')">QUAY LẠI BLOG</button>
    </div>
  `;
}

function renderContact() {
  return `
    <div class="breadcrumb-section">
      <div class="container">
        <h2>Liên Hệ</h2>
        <div class="breadcrumb-links"><a onclick="navigate('home')" style="cursor:pointer">Trang chủ</a> / <span>Liên hệ</span></div>
      </div>
    </div>
    <div class="container" style="padding-bottom:70px">
      <div class="contact-cards">
        <div class="contact-card"><i class="fa fa-phone"></i><h4>Điện thoại</h4><p>0909 123 456</p></div>
        <div class="contact-card"><i class="fa fa-map-marker-alt"></i><h4>Địa chỉ</h4><p>128 Lê Lợi, Quận 1, TP.HCM</p></div>
        <div class="contact-card"><i class="fa fa-clock"></i><h4>Giờ mở cửa</h4><p>08:30 - 21:30 mỗi ngày</p></div>
        <div class="contact-card"><i class="fa fa-envelope"></i><h4>Email</h4><p>hello@decorhome.vn</p></div>
      </div>
      <div style="margin-bottom:50px">
        <iframe src="https://www.google.com/maps?q=Quan+1,+Ho+Chi+Minh+City&output=embed" width="100%" height="360" style="border:0;" loading="lazy"></iframe>
      </div>
      <div style="max-width:760px; margin:0 auto">
        <div class="section-title"><h2>Gửi Tin Nhắn Cho Chúng Tôi</h2></div>
        <form onsubmit="event.preventDefault(); showToast('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm.'); this.reset();">
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:18px">
            <div class="form-group"><input type="text" required placeholder="Họ tên của bạn"></div>
            <div class="form-group"><input type="email" required placeholder="Email của bạn"></div>
          </div>
          <div class="form-group"><textarea rows="5" required placeholder="Nội dung lời nhắn..."></textarea></div>
          <div style="text-align:center"><button class="site-btn" type="submit">GỬI TIN NHẮN</button></div>
        </form>
      </div>
    </div>
  `;
}

function renderApp() {
  const root = document.getElementById('app');
  if (!root) return;
  const views = {
    home: renderHome,
    shop: renderShop,
    detail: renderDetail,
    cart: renderCart,
    checkout: renderCheckout,
    blog: renderBlog,
    'blog-detail': renderBlogDetail,
    contact: renderContact
  };
  root.innerHTML = (views[state.view] || renderHome)();
  updateHeaderStats();
}

document.addEventListener('DOMContentLoaded', renderApp);
