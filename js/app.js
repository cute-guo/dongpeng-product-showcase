/* ============================================
   DONGPENG PRODUCT SHOWCASE · APP
   路由 · 渲染 · 交互
   ============================================ */

let currentView = 'products';
let currentFilter = 'all';
let currentRoom = 'all';
let lightboxImages = [];
let lightboxIndex = 0;

/* ============================================
   初始化
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  if (!checkAuth()) {
    // 未登录：隐藏app，展示登录页
    document.getElementById('app').style.display = 'none';
    document.getElementById('loadingScreen').classList.add('hidden');
  }
  initNavigation();
  initFilters();
  initRoomFilters();
});

/* ============================================
   导航
   ============================================ */
function initNavigation() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      const route = item.dataset.route;
      navigateTo(route);
    });
  });
}

function navigateTo(route) {
  currentView = route;
  // 移动端：关闭侧栏
  document.getElementById('sidebar').classList.remove('mobile-open');
  // 激活导航项
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const target = document.querySelector(`.nav-item[data-route="${route}"]`);
  if (target) target.classList.add('active');

  // 切换视图
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const viewEl = document.getElementById(`view-${route}`);
  if (viewEl) viewEl.classList.add('active');

  // 渲染内容
  switch (route) {
    case 'products': renderProducts(); break;
    case 'renderings': renderGallery(); break;
    case 'articles': renderArticles(); break;
    case 'philosophy': renderPhilosophy(); break;
    default: renderProducts();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================================
   产品总览
   ============================================ */
function initFilters() {
  document.querySelectorAll('#view-products .filter-chip[data-filter]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#view-products .filter-chip[data-filter]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentFilter = chip.dataset.filter;
      renderProducts();
    });
  });
}

function filterProducts() {
  renderProducts();
}

function getFilteredProducts() {
  let list = MOCK_PRODUCTS;
  if (currentFilter !== 'all') {
    list = list.filter(p => p.category === currentFilter);
  }
  const searchText = document.getElementById('productSearch')?.value?.trim().toLowerCase();
  if (searchText) {
    list = list.filter(p =>
      p.name.toLowerCase().includes(searchText) ||
      p.series.toLowerCase().includes(searchText) ||
      p.description.toLowerCase().includes(searchText)
    );
  }
  return list;
}

function renderProducts() {
  const products = getFilteredProducts();
  const grid = document.getElementById('productGrid');
  const countEl = document.getElementById('productCount');

  countEl.textContent = `${products.length} 款产品`;

  if (products.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-magnifying-glass"></i>
        <h4>未找到匹配产品</h4>
        <p>尝试调整筛选条件或搜索关键词</p>
      </div>`;
    return;
  }

  grid.innerHTML = products.map(p => `
    <article class="product-card" onclick="openProductDetail('${p.id}')">
      <div class="product-img">
        <img src="${p.cover}" alt="${p.name}" loading="lazy" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22320%22 height=%22260%22><rect fill=%22%23D4C5B9%22 width=%22320%22 height=%22260%22/><text x=%22160%22 y=%22140%22 text-anchor=%22middle%22 fill=%22%238C8279%22 font-family=%22serif%22 font-size=%2218%22>${p.name}</text></svg>'">
        ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ''}
      </div>
      <div class="product-body">
        <div class="product-series">${p.series}</div>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="product-meta">
          <span>${p.specs.规格 || ''}</span>
          <span>${p.specs.表面工艺 || ''}</span>
        </div>
      </div>
    </article>
  `).join('');
}

/* ============================================
   产品详情
   ============================================ */
function openProductDetail(productId) {
  const product = MOCK_PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  currentView = 'product-detail';
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const detailView = document.getElementById('view-product-detail');
  detailView.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const content = document.getElementById('productDetailContent');
  content.innerHTML = `
    <div class="product-detail-layout">
      <div>
        <div class="product-detail-gallery">
          <img id="detailMainImg" src="${product.images[0]}" alt="${product.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22><rect fill=%22%23D4C5B9%22 width=%22400%22 height=%22300%22/></svg>'">
        </div>
        <div class="product-detail-thumbs">
          ${product.images.map((img, i) => `
            <img src="${img}" alt="${product.name} ${i+1}" class="${i===0?'active':''}"
                 onclick="document.getElementById('detailMainImg').src='${img}'; this.parentElement.querySelectorAll('img').forEach(t=>t.classList.remove('active')); this.classList.add('active');"
                 onerror="this.style.display='none'">
          `).join('')}
        </div>
      </div>
      <div class="product-detail-info">
        <div class="product-detail-series">${product.series}</div>
        <h2>${product.name}</h2>
        ${product.tag ? `<span class="product-tag" style="display:inline-block;margin-bottom:16px;">${product.tag}</span>` : ''}
        <p class="description">${product.description}</p>
        <table class="specs-table">
          ${Object.entries(product.specs).map(([k,v]) => `
            <tr><td>${k}</td><td>${v}</td></tr>
          `).join('')}
        </table>
        <div class="design-concept-box">
          <h4>设计理念</h4>
          <p>${product.designConcept}</p>
        </div>
      </div>
    </div>
  `;

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================================
   效果图画廊
   ============================================ */
function initRoomFilters() {
  document.querySelectorAll('#view-renderings .filter-chip[data-room]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#view-renderings .filter-chip[data-room]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentRoom = chip.dataset.room;
      renderGallery();
    });
  });
}

function getFilteredRenderings() {
  return currentRoom === 'all'
    ? MOCK_RENDERINGS
    : MOCK_RENDERINGS.filter(r => r.room === currentRoom);
}

function renderGallery() {
  const renderings = getFilteredRenderings();
  const grid = document.getElementById('galleryGrid');
  lightboxImages = renderings;

  grid.innerHTML = renderings.map((r, i) => `
    <div class="gallery-item" onclick="openLightbox(${i})">
      <img src="${r.src}" alt="${r.title}" loading="lazy" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22200%22><rect fill=%22%23D4C5B9%22 width=%22300%22 height=%22200%22/></svg>'">
      <div class="gallery-overlay">
        <span>${r.product || ''}</span>
        <h4>${r.title}</h4>
      </div>
    </div>
  `).join('');
}

function openLightbox(index) {
  lightboxIndex = index;
  updateLightbox();
  document.getElementById('lightbox').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('show');
  document.body.style.overflow = '';
}

function lightboxNav(dir) {
  lightboxIndex = (lightboxIndex + dir + lightboxImages.length) % lightboxImages.length;
  updateLightbox();
}

function updateLightbox() {
  const img = lightboxImages[lightboxIndex];
  document.getElementById('lightboxImg').src = img.src;
  document.getElementById('lightboxCaption').textContent = img.title;
}

document.addEventListener('keydown', (e) => {
  if (!document.getElementById('lightbox').classList.contains('show')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lightboxNav(-1);
  if (e.key === 'ArrowRight') lightboxNav(1);
});

/* ============================================
   文章案例
   ============================================ */
function renderArticles() {
  const grid = document.getElementById('articlesGrid');
  const detail = document.getElementById('articleDetail');
  detail.style.display = 'none';
  grid.style.display = '';

  grid.innerHTML = MOCK_ARTICLES.map(a => `
    <article class="article-card" onclick="openArticle('${a.id}')">
      <img class="article-cover" src="${a.cover}" alt="${a.title}" loading="lazy" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22380%22 height=%22220%22><rect fill=%22%232D2D2D%22 width=%22380%22 height=%22220%22/><text x=%22190%22 y=%22115%22 text-anchor=%22middle%22 fill=%22%23D4C5B9%22 font-family=%22serif%22>Article</text></svg>'">
      <div class="article-card-body">
        <div class="article-category">${a.category}</div>
        <h3>${a.title}</h3>
        <p>${a.excerpt}</p>
        <div class="article-date">${a.date}</div>
      </div>
    </article>
  `).join('');
}

function openArticle(id) {
  const article = MOCK_ARTICLES.find(a => a.id === id);
  if (!article) return;

  const grid = document.getElementById('articlesGrid');
  const detail = document.getElementById('articleDetail');

  grid.style.display = 'none';
  detail.style.display = 'block';
  detail.innerHTML = `
    <button class="btn-back" onclick="renderArticles()">
      <i class="fa-solid fa-arrow-left"></i> 返回文章列表
    </button>
    <h2>${article.title}</h2>
    <div class="article-meta">${article.category} · ${article.date}</div>
    <div class="article-body">${article.content}</div>
  `;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ============================================
   设计理念
   ============================================ */
function renderPhilosophy() {
  const p = MOCK_PHILOSOPHY;
  const container = document.getElementById('philosophyContent');

  container.innerHTML = `
    <div class="philosophy-hero">
      <h2>${p.hero.title}</h2>
      <blockquote>${p.hero.quote}</blockquote>
    </div>

    <div class="philosophy-pillars">
      ${p.pillars.map(pillar => `
        <div class="pillar-card">
          <div class="pillar-icon"><i class="${pillar.icon}"></i></div>
          <h4>${pillar.title}</h4>
          <p>${pillar.desc}</p>
        </div>
      `).join('')}
    </div>

    <div class="philosophy-timeline">
      <h3>品牌历程</h3>
      ${p.timeline.map(t => `
        <div class="timeline-item">
          <div class="timeline-year">${t.year}</div>
          <div class="timeline-body">
            <h4>${t.title}</h4>
            <p>${t.desc}</p>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}
