(() => {
  if (window.__DIGITOOT_STORE_INITIALIZED__) return;
  window.__DIGITOOT_STORE_INITIALIZED__ = true;

    // Launch phase: show only the E-books category. New categories can be
    // enabled from the future admin-managed catalog without changing the UI.
    const categories = [
      { id: 'E-books', label: 'E-books', icon: '📚' },
    ];

    const products = [
      {
        id: 1,
        title: 'The Art of Thinking Bigger — Complete Edition (PDF + EPUB)',
        category: 'E-books',
        price: 299,
        mrp: 799,
        rating: 4.8,
        reviews: 4218,
        format: 'PDF • EPUB',
        pages: '248 Pages',
        language: 'English',
        updated: 'December 2026',
        fileSize: '18.4 MB',
        author: 'Digitoot Editorial',
        coverBg: 'linear-gradient(145deg, #6d28d9, #4c1d95)',
        coverSub: 'DIGITOOT',
        coverText: 'THINKING BIGGER.',
        description: 'A practical, fluff-free blueprint for building sharper mental models, making higher-leverage decisions, and executing ambitious personal and career goals with clarity.',
        highlights: [
          'Instant PDF + EPUB + Kindle-ready formats',
          '248 structured pages with visual frameworks',
          '15 actionable chapter worksheets included',
          'Lifetime free updates to future editions',
        ],
        chapters: [
          'Ch 1: Breaking Out of Small-Scale Thinking',
          'Ch 2: First-Principles Decision Making',
          'Ch 3: Designing High-Leverage Daily Systems',
          'Ch 4: Overcoming Perfectionism & Delay',
          'Ch 5: Building Long-Term Compounding Skills',
        ],
        sampleReviews: [
          { name: 'Rohan Mehta', rating: 5, text: 'Super clean formatting and practical examples. Finished half the book in one weekend.' },
          { name: 'Priya Sharma', rating: 5, text: 'The worksheets at the end of every chapter make it much better than a regular e-book.' },
        ],
      },
      {
        id: 2,
        title: 'Modern Web UI & Landing Page Kit (HTML, CSS, JS)',
        category: 'Templates',
        price: 499,
        mrp: 1499,
        rating: 4.7,
        reviews: 1894,
        format: 'HTML • CSS',
        pages: '24 Components',
        language: 'Code + Docs',
        updated: 'December 2026',
        fileSize: '42.0 MB',
        author: 'Digitoot Labs',
        coverBg: 'linear-gradient(145deg, #0891b2, #155e75)',
        coverSub: 'UI KIT',
        coverText: 'WEB STARTER PACK',
        description: 'Launch high-converting SaaS, agency, and e-commerce storefronts in hours with clean, responsive, zero-dependency HTML, CSS, and vanilla JavaScript blocks.',
        highlights: [
          '24 responsive sections & 4 full page templates',
          'Clean semantic HTML5 & CSS custom properties',
          'Commercial license for client projects included',
          'Dark & light mode color tokens ready',
        ],
        chapters: [
          'Hero & Navigation Bar Variations (6 layouts)',
          'E-commerce Product Grids & Detail Pages',
          'Pricing Tables, FAQ Accordions & Modals',
          'Interactive Cart Drawer & Search Filters',
        ],
        sampleReviews: [
          { name: 'Aman Verma', rating: 5, text: 'Code is neat and easy to customize. Saved me at least 2 full days on a client project.' },
        ],
      },
      {
        id: 3,
        title: 'Zero to Freelance: Client Acquisition Playbook',
        category: 'Guides',
        price: 349,
        mrp: 899,
        rating: 4.6,
        reviews: 2740,
        format: 'PDF GUIDE',
        pages: '142 Pages',
        language: 'English',
        updated: 'November 2026',
        fileSize: '12.2 MB',
        author: 'Digitoot Career Team',
        coverBg: 'linear-gradient(145deg, #0f766e, #115e59)',
        coverSub: 'PLAYBOOK',
        coverText: 'FREELANCE GROWTH',
        description: 'Step-by-step cold outreach scripts, portfolio positioning templates, pricing calculators, and proposal frameworks to land your first 5 high-paying freelance clients.',
        highlights: [
          '12 proven email & DM outreach scripts',
          'Copy-paste proposal & contract templates',
          'Pricing strategy guide for Indian & global clients',
          'Follow-up cadence checklist',
        ],
        chapters: [
          'Module 1: Picking a Profitable Niche',
          'Module 2: Building a Proof-Driven Portfolio',
          'Module 3: Outreach That Actually Gets Replies',
          'Module 4: Closing Calls & Setting Retainers',
        ],
        sampleReviews: [
          { name: 'Sneha Patel', rating: 5, text: 'Used the DM template and booked my first discovery call within 4 days.' },
        ],
      },
      {
        id: 4,
        title: 'All-in-One Notion Life & Productivity OS Planner',
        category: 'Planners',
        price: 399,
        mrp: 999,
        rating: 4.9,
        reviews: 5120,
        format: 'NOTION',
        pages: '8 Dashboards',
        language: 'English',
        updated: 'December 2026',
        fileSize: 'Cloud Link',
        author: 'Digitoot Studio',
        coverBg: 'linear-gradient(145deg, #0b1120, #312e81)',
        coverSub: 'WORKSPACE',
        coverText: 'LIFE OS PLANNER',
        description: 'Organize projects, daily tasks, habits, reading lists, and monthly goals inside one minimal, fast-loading Notion workspace that works on desktop and mobile.',
        highlights: [
          '1-click duplicate into your free Notion account',
          'Automated daily, weekly & monthly review views',
          'Built-in habit tracker & goal progress bars',
          'Video walkthrough setup guide included',
        ],
        chapters: [
          'Dashboard 1: Master Task & Project Hub',
          'Dashboard 2: Quarterly Goal OKRs',
          'Dashboard 3: Habit & Routine Tracker',
          'Dashboard 4: Reading & Notes Library',
        ],
        sampleReviews: [
          { name: 'Vikram Singh', rating: 5, text: 'Best Notion setup I have bought — clean, fast, and not overcomplicated.' },
        ],
      },
      {
        id: 5,
        title: 'Personal Finance & Monthly Budget Tracker (Excel + Sheets)',
        category: 'Finance',
        price: 199,
        mrp: 599,
        rating: 4.7,
        reviews: 3340,
        format: 'XLSX • SHEET',
        pages: '6 Tabs',
        language: 'INR / USD',
        updated: 'December 2026',
        fileSize: '3.8 MB',
        author: 'Digitoot Finance',
        coverBg: 'linear-gradient(145deg, #15803d, #14532d)',
        coverSub: 'TRACKER',
        coverText: 'MONEY CONTROL',
        description: 'Track income, expenses, SIPs, emergency funds, and savings goals automatically with clean visual charts and pre-built formulas for both Excel and Google Sheets.',
        highlights: [
          'Auto-updating charts & monthly summary cards',
          'Works in both Microsoft Excel & Google Sheets',
          'Pre-configured INR (₹) & USD ($) currency toggle',
          'Zero macro errors — pure standard formulas',
        ],
        chapters: [
          'Tab 1: Annual Net Worth Overview',
          'Tab 2: Monthly Income & Expense Log',
          'Tab 3: Savings & Investment Tracker',
          'Tab 4: Debt Payoff Calculator',
        ],
        sampleReviews: [
          { name: 'Neha Gupta', rating: 5, text: 'Finally got clarity on where my monthly salary goes. Totally worth ₹199!' },
        ],
      },
      {
        id: 6,
        title: 'JavaScript Interview Mastery — 120 Solved Problems',
        category: 'Courses',
        price: 549,
        mrp: 1599,
        rating: 4.8,
        reviews: 1522,
        format: 'PDF + CODE',
        pages: '310 Pages',
        language: 'English',
        updated: 'December 2026',
        fileSize: '26.5 MB',
        author: 'Digitoot Dev',
        coverBg: 'linear-gradient(145deg, #d97706, #92400e)',
        coverSub: 'CODING',
        coverText: 'JS MASTERY 120',
        description: 'Ace frontend engineering interviews with 120 carefully explained JavaScript coding challenges, closures, async/await patterns, polyfills, and event-loop visual diagrams.',
        highlights: [
          '120 solved problems with time/space complexity',
          'Runnable JS starter & solution files included',
          'Covers ES6+, Promises, DOM & Polyfills',
          'Cheat sheet PDF for last-minute revision',
        ],
        chapters: [
          'Part 1: Core JS, Scope & Closures',
          'Part 2: Asynchronous JS & Event Loop',
          'Part 3: Hand-coded Polyfills & Utilities',
          'Part 4: Real-world Frontend Machine Coding',
        ],
        sampleReviews: [
          { name: 'Karthik R.', rating: 5, text: 'The polyfill section alone helped me clear two senior frontend rounds.' },
        ],
      },
      {
        id: 7,
        title: 'Deep Focus: Habit Systems for Busy Creators',
        category: 'E-books',
        price: 249,
        mrp: 699,
        rating: 4.5,
        reviews: 980,
        format: 'E-BOOK',
        pages: '164 Pages',
        language: 'English',
        updated: 'October 2026',
        fileSize: '9.4 MB',
        author: 'Digitoot Editorial',
        coverBg: 'linear-gradient(145deg, #be185d, #831843)',
        coverSub: 'BESTSELLER',
        coverText: 'DEEP FOCUS GUIDE',
        description: 'Practical routines to cut digital distractions, protect deep-work blocks, and finish meaningful creative projects consistently without burning out.',
        highlights: [
          'Concise 164-page actionable read',
          'Printable 30-day distraction reset chart',
          'Mobile-friendly EPUB + desktop PDF',
        ],
        chapters: [
          'Ch 1: The Hidden Cost of Context Switching',
          'Ch 2: Designing a Friction-Free Workspace',
          'Ch 3: Time-Blocking That Survives Interruptions',
        ],
        sampleReviews: [
          { name: 'Ananya Das', rating: 4, text: 'Short, crisp, and easy to apply from day one.' },
        ],
      },
      {
        id: 8,
        title: 'Startup Pitch Deck & Brand Strategy Templates (40 Slides)',
        category: 'Templates',
        price: 449,
        mrp: 1299,
        rating: 4.6,
        reviews: 1104,
        format: 'PPTX • KEY',
        pages: '40 Slides',
        language: 'English',
        updated: 'November 2026',
        fileSize: '58.0 MB',
        author: 'Digitoot Studio',
        coverBg: 'linear-gradient(145deg, #4f46e5, #312e81)',
        coverSub: 'DECK PACK',
        coverText: 'PITCH READY 40',
        description: 'Investor-ready pitch deck slides covering problem, solution, market sizing, traction charts, pricing tiers, and team layouts in both PowerPoint and Keynote formats.',
        highlights: [
          '40 fully editable widescreen 16:9 slides',
          'Includes PPTX, Keynote & Google Slides links',
          'Free commercial fonts & vector charts used',
        ],
        chapters: [
          'Slides 1–10: Narrative, Problem & Solution',
          'Slides 11–20: Market Size & Competition',
          'Slides 21–30: Traction, Metrics & Business Model',
          'Slides 31–40: Team, Roadmap & The Ask',
        ],
        sampleReviews: [
          { name: 'Siddharth K.', rating: 5, text: 'Clean typography and great chart layouts. Looked agency-made.' },
        ],
      },
    ];

    let activeCategory = 'E-books';
    let activeSort = 'popular';
    let searchQuery = '';
    let wishlist = new Set();
    let cart = JSON.parse(localStorage.getItem('digitoot_cart') || '[]');
    let slideIndex = 0;

    function renderCategories() {
      document.getElementById('categoryStrip').innerHTML = categories.map(cat => `
        <div class="cat-item ${activeCategory === cat.id ? 'active' : ''}" onclick="filterByCategory('${cat.id}')">
          <div class="cat-icon">${cat.icon}</div>
          <div class="cat-label">${cat.label}</div>
        </div>
      `).join('');
    }

    function productCardHTML(p) {
      const off = Math.round(((p.mrp - p.price) / p.mrp) * 100);
      const saved = wishlist.has(p.id);
      return `
        <article class="product-card" onclick="openProductDetail(${p.id})">
          <button class="wish-btn ${saved ? 'saved' : ''}" onclick="event.stopPropagation(); toggleWish(${p.id})" title="Save to wishlist">
            ${saved ? '♥' : '♡'}
          </button>
          <div class="thumb-wrap">
            <div class="digital-cover" style="background:${p.coverBg}">
              <small>${p.coverSub}</small>
              <strong>${p.coverText}</strong>
              <span class="cov-pill">${p.format}</span>
            </div>
          </div>
          <div class="prod-cat">${p.category}</div>
          <h3 class="prod-title">${p.title}</h3>
          <div class="rating-row">
            <span class="rating-badge">${p.rating} ★</span>
            <span class="rating-count">(${p.reviews.toLocaleString('en-IN')})</span>
          </div>
          <div class="price-row">
            <span class="price-now">₹${p.price}</span>
            <span class="price-old">₹${p.mrp}</span>
            <span class="price-off">${off}% off</span>
          </div>
          <div class="card-actions">
            <button class="btn-cart" onclick="event.stopPropagation(); addToCart(${p.id}, false)">Add to Cart</button>
            <button class="btn-buy" onclick="event.stopPropagation(); addToCart(${p.id}, true)">Buy Now</button>
          </div>
        </article>
      `;
    }

    function renderProducts() {
      let list = products.filter(p => {
        const matchCat = p.category === 'E-books' && (activeCategory === 'All' || p.category === activeCategory);
        const matchSearch =
          p.title.toLowerCase().includes(searchQuery) ||
          p.category.toLowerCase().includes(searchQuery) ||
          p.format.toLowerCase().includes(searchQuery);
        return matchCat && matchSearch;
      });

      if (activeSort === 'low') list.sort((a, b) => a.price - b.price);
      if (activeSort === 'high') list.sort((a, b) => b.price - a.price);
      if (activeSort === 'discount') list.sort((a, b) => ((b.mrp - b.price) / b.mrp) - ((a.mrp - a.price) / a.mrp));
      if (activeSort === 'popular') list.sort((a, b) => b.reviews - a.reviews);

      document.getElementById('resultCount').textContent = `${list.length} product${list.length === 1 ? '' : 's'} found`;
      document.getElementById('catalogHeading').textContent =
        activeCategory === 'All' ? 'E-books Worth Your Time' : `${activeCategory} — Best Sellers`;

      const grid = document.getElementById('productGrid');
      grid.innerHTML = list.length
        ? list.map(productCardHTML).join('')
        : `<div style="grid-column:1/-1; text-align:center; padding:42px; color:#878787;">No products found. Try clearing your search.</div>`;
    }

    // ===== FULL PRODUCT DETAIL VIEW =====
    function openProductDetail(id) {
      const p = products.find(item => item.id === id);
      if (!p) return;
      const off = Math.round(((p.mrp - p.price) / p.mrp) * 100);

      document.getElementById('homeView').style.display = 'none';
      const pdp = document.getElementById('pdpView');
      pdp.style.display = 'flex';
      document.getElementById('pdpBreadcrumb').textContent = `Home › ${p.category} › ${p.coverText}`;

      document.getElementById('pdpContent').innerHTML = `
        <div class="pdp-left">
          <div class="pdp-gallery pdp-gallery-v2">
            <div class="pdp-thumbs" id="pdpThumbs"></div>
            <div class="pdp-stage pdp-stage-v2" id="pdpStage"></div>
          </div>
          <div class="pdp-cta-row">
            <button style="background:var(--amber);" onclick="addToCart(${p.id}, false)">🛒 Add to Cart</button>
            <button style="background:var(--orange);" onclick="addToCart(${p.id}, true)">⚡ Buy Now</button>
          </div>
        </div>

        <div class="pdp-right">
          <div class="pdp-cat-tag">${p.category} • By ${p.author}</div>
          <h1 class="pdp-title">${p.title}</h1>
          <div class="pdp-rating-row">
            <span class="rating-badge" style="font-size:13px; padding:3px 8px;">${p.rating} ★</span>
            <span style="font-size:13.5px; color:var(--muted); font-weight:600;">${p.reviews.toLocaleString('en-IN')} Ratings &amp; Reviews</span>
            <span class="assured-pill">✓ Digitoot Verified</span>
          </div>

          <div class="pdp-price-box">
            <span class="pdp-price-now">₹${p.price}</span>
            <span class="pdp-price-old">₹${p.mrp}</span>
            <span class="pdp-price-off">${off}% off</span>
          </div>

          <p style="font-size:14.5px; color:#334155; margin-bottom:14px;">${p.description}</p>

          <div class="pdp-block">
            <h3>Available Offers</h3>
            <ul class="offer-list">
              <li>🏷️ <strong>Bundle Offer:</strong> Buy 2+ digital products &amp; get instant extra savings at checkout.</li>
              <li>⚡ <strong>Instant Delivery:</strong> Direct download link unlocked immediately after payment.</li>
              <li>🔄 <strong>Free Updates:</strong> Lifetime access to future revised editions of this product.</li>
            </ul>
          </div>

          <div class="pdp-block">
            <h3>Highlights &amp; What You Get</h3>
            <ul class="highlights-grid">
              ${p.highlights.map(h => `<li>${h}</li>`).join('')}
            </ul>
          </div>

          <div class="pdp-block">
            <h3>Specifications</h3>
            <table class="spec-table">
              <tr><td>Format</td><td>${p.format}</td></tr>
              <tr><td>Length / Size</td><td>${p.pages} (${p.fileSize})</td></tr>
              <tr><td>Language</td><td>${p.language}</td></tr>
              <tr><td>Last Updated</td><td>${p.updated}</td></tr>
              <tr><td>Delivery Mode</td><td>Instant Digital Download + Email</td></tr>
              <tr><td>Publisher</td><td>${p.author}</td></tr>
            </table>
          </div>

          <div class="pdp-block" style="border-bottom:none;">
            <h3>Ratings &amp; Reviews</h3>
            ${p.sampleReviews.map(r => `
              <div class="review-card">
                <div class="review-head">
                  <span class="rating-badge">${r.rating} ★</span>
                  <strong>${r.name}</strong>
                  <span style="color:var(--green); font-size:12px; font-weight:600;">✓ Verified Buyer</span>
                </div>
                <p>${r.text}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      renderProductGallery(p, 0);
      const similar = products.filter(x => x.id !== p.id).slice(0, 4);
      document.getElementById('similarGrid').innerHTML = similar.map(productCardHTML).join('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function productGalleryItems(p) {
      const uploaded = Array.isArray(p.galleryImages) ? p.galleryImages : [];
      const normalized = uploaded.map((item, index) => {
        if (typeof item === 'string') return { type: 'image', src: item, label: index === 0 ? 'Cover' : `Image ${index + 1}`, alt: p.title };
        return { type: 'image', src: item.src || item.url || '', label: item.label || `Image ${index + 1}`, alt: item.alt || p.title };
      }).filter(item => item.src);

      if (p.coverImage && !normalized.some(item => item.src === p.coverImage)) {
        normalized.unshift({ type: 'image', src: p.coverImage, label: 'Cover', alt: p.title });
      }
      if (normalized.length) return normalized;
      return [
        { type: 'cover', label: 'Cover' },
        { type: 'toc', label: 'Inside' },
        { type: 'spec', label: 'Specs' }
      ];
    }

    function galleryStageHTML(p, item) {
      if (item.type === 'image') {
        return `<img class="pdp-gallery-image" src="${item.src}" alt="${item.alt || p.title}" onclick="openGalleryLightbox(${p.id}, ${JSON.stringify(item.src).replace(/"/g, '&quot;')})" loading="eager">`;
      }
      if (item.type === 'toc') {
        return `<div class="pdp-preview-box"><h4>What's Inside — Preview</h4><ul>${p.chapters.map(c => `<li>${c}</li>`).join('')}</ul><div style="margin-top:auto;font-size:12px;color:var(--muted);">Full downloadable package unlocked after purchase.</div></div>`;
      }
      if (item.type === 'spec') {
        return `<div class="pdp-preview-box"><h4>File &amp; Delivery Specs</h4><ul><li><strong>Format:</strong> ${p.format}</li><li><strong>Pages / Items:</strong> ${p.pages}</li><li><strong>Download Size:</strong> ${p.fileSize}</li><li><strong>Updated:</strong> ${p.updated}</li><li><strong>Compatibility:</strong> Mobile, Tablet, Laptop &amp; Desktop</li></ul></div>`;
      }
      return `<div class="pdp-cover-lg" style="background:${p.coverBg}"><small>${p.coverSub}</small><strong>${p.coverText}</strong><span class="cov-pill">${p.format}</span></div>`;
    }

    function renderProductGallery(p, selectedIndex = 0) {
      const items = productGalleryItems(p);
      const safeIndex = Math.max(0, Math.min(selectedIndex, items.length - 1));
      window.__digitootGallery = { productId: p.id, items, index: safeIndex };
      const thumbs = document.getElementById('pdpThumbs');
      const stage = document.getElementById('pdpStage');
      if (!thumbs || !stage) return;

      thumbs.innerHTML = items.map((item, index) => `
        <button type="button" class="pdp-thumb ${index === safeIndex ? 'active' : ''}" aria-label="Show ${item.label}" aria-pressed="${index === safeIndex}" onclick="selectGalleryImage(${index})">
          ${item.type === 'image'
            ? `<img src="${item.src}" alt="" loading="lazy">`
            : `<span class="pdp-thumb-icon">${item.type === 'cover' ? '📘' : item.type === 'toc' ? '📑' : '⚙️'}</span>`}
          <span>${item.label}</span>
        </button>
      `).join('');

      stage.innerHTML = `
        <button type="button" class="pdp-gallery-nav pdp-gallery-prev" aria-label="Previous image" onclick="moveGalleryImage(-1)" ${items.length < 2 ? 'disabled' : ''}>‹</button>
        <div class="pdp-gallery-stage-content">${galleryStageHTML(p, items[safeIndex])}</div>
        <button type="button" class="pdp-gallery-nav pdp-gallery-next" aria-label="Next image" onclick="moveGalleryImage(1)" ${items.length < 2 ? 'disabled' : ''}>›</button>
        <div class="pdp-gallery-counter">${safeIndex + 1} / ${items.length}</div>
        ${items[safeIndex].type === 'image' ? '<span class="pdp-gallery-hint">Click image to enlarge</span>' : ''}
      `;
    }

    function selectGalleryImage(index) {
      const gallery = window.__digitootGallery;
      if (!gallery) return;
      const p = products.find(x => x.id === gallery.productId);
      if (p) renderProductGallery(p, index);
    }

    function moveGalleryImage(direction) {
      const gallery = window.__digitootGallery;
      if (!gallery || gallery.items.length < 2) return;
      const next = (gallery.index + direction + gallery.items.length) % gallery.items.length;
      selectGalleryImage(next);
    }

    function openGalleryLightbox(productId, src) {
      if (!src) return;
      let lightbox = document.getElementById('digitootGalleryLightbox');
      if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.id = 'digitootGalleryLightbox';
        lightbox.className = 'pdp-lightbox';
        lightbox.innerHTML = '<button type="button" class="pdp-lightbox-close" aria-label="Close image preview" onclick="closeGalleryLightbox()">×</button><img class="pdp-lightbox-image" alt="Product image preview">';
        lightbox.addEventListener('click', event => { if (event.target === lightbox) closeGalleryLightbox(); });
        document.body.appendChild(lightbox);
      }
      lightbox.querySelector('img').src = src;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeGalleryLightbox() {
      const lightbox = document.getElementById('digitootGalleryLightbox');
      if (lightbox) lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    // Expose gallery handlers for the inline HTML event attributes.
    // These functions are declared inside the storefront IIFE, so they must
    // be explicitly attached to window for onclick="..." to resolve.
    window.selectGalleryImage = selectGalleryImage;
    window.moveGalleryImage = moveGalleryImage;
    window.openGalleryLightbox = openGalleryLightbox;
    window.closeGalleryLightbox = closeGalleryLightbox;
    function switchStage(el, id, tab) {
      const p = products.find(x => x.id === id);
      if (!p) return;
      const items = productGalleryItems(p);
      const index = items.findIndex(item => item.type === tab);
      renderProductGallery(p, index < 0 ? 0 : index);
    }

    function showHome() {
      document.getElementById('pdpView').style.display = 'none';
      document.getElementById('homeView').style.display = 'flex';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function filterByCategory(cat) {
      activeCategory = cat;
      showHome();
      renderCategories();
      renderProducts();
    }

    function resetFilters() {
      activeCategory = 'E-books';
      searchQuery = '';
      document.getElementById('searchInput').value = '';
      renderCategories();
      renderProducts();
    }

    function toggleWish(id) {
      if (wishlist.has(id)) {
        wishlist.delete(id);
        showToast('Removed from wishlist');
      } else {
        wishlist.add(id);
        showToast('Saved to wishlist');
      }
      renderProducts();
    }

    // Cart
    function saveCart() {
      localStorage.setItem('digitoot_cart', JSON.stringify(cart));
      updateCartUI();
    }

    function addToCart(id, openAfter) {
      const existing = cart.find(i => i.id === id);
      if (existing) existing.qty += 1;
      else cart.push({ id, qty: 1 });
      saveCart();
      if (openAfter) openCart();
      else showToast('Added to cart!');
    }

    function changeQty(id, delta) {
      const item = cart.find(i => i.id === id);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
      saveCart();
    }

    function removeItem(id) {
      cart = cart.filter(i => i.id !== id);
      saveCart();
    }

    function updateCartUI() {
      const qty = cart.reduce((s, i) => s + i.qty, 0);
      document.getElementById('cartCount').textContent = qty;
      document.getElementById('drawerCount').textContent = qty;

      const body = document.getElementById('cartItems');
      if (!cart.length) {
        body.innerHTML = `<div style="text-align:center; padding:48px 16px; color:#878787;">Your cart is empty.<br><br>Click any product to explore details & add it!</div>`;
        document.getElementById('cartMrp').textContent = '₹0';
        document.getElementById('cartDiscount').textContent = '-₹0';
        document.getElementById('cartTotal').textContent = '₹0';
        return;
      }

      let mrp = 0, total = 0;
      body.innerHTML = cart.map(entry => {
        const p = products.find(x => x.id === entry.id);
        mrp += p.mrp * entry.qty;
        total += p.price * entry.qty;
        return `
          <div class="cart-item">
            <h4>${p.title}</h4>
            <div style="font-size:14px; font-weight:700;">₹${p.price * entry.qty} <span style="font-weight:400; color:#878787; text-decoration:line-through; font-size:12px;">₹${p.mrp * entry.qty}</span></div>
            <div class="qty-row">
              <button class="qty-btn" onclick="changeQty(${p.id}, -1)">-</button>
              <span style="font-size:13px; font-weight:700;">${entry.qty}</span>
              <button class="qty-btn" onclick="changeQty(${p.id}, 1)">+</button>
              <button class="remove-btn" onclick="removeItem(${p.id})">REMOVE</button>
            </div>
          </div>`;
      }).join('');

      document.getElementById('cartMrp').textContent = `₹${mrp}`;
      document.getElementById('cartDiscount').textContent = `-₹${mrp - total}`;
      document.getElementById('cartTotal').textContent = `₹${total}`;
    }

    function openCart() {
      document.getElementById('cartDrawer').classList.add('open');
      document.getElementById('drawerBackdrop').classList.add('open');
    }

    function closeCart() {
      document.getElementById('cartDrawer').classList.remove('open');
      document.getElementById('drawerBackdrop').classList.remove('open');
    }

    function handleCheckout() {
      if (!cart.length) return showToast('Your cart is empty');
      cart = [];
      saveCart();
      closeCart();
      showToast('Order placed! Instant download links sent.');
    }

    // Banner slider
    const track = document.getElementById('bannerTrack');
    function goSlide(idx) {
      slideIndex = (idx + 3) % 3;
      track.style.transform = `translateX(-${slideIndex * 100}%)`;
    }
    document.getElementById('prevSlide').onclick = () => goSlide(slideIndex - 1);
    document.getElementById('nextSlide').onclick = () => goSlide(slideIndex + 1);
    setInterval(() => goSlide(slideIndex + 1), 5000);

    // Search & sort
    document.getElementById('searchInput').addEventListener('input', e => {
      searchQuery = e.target.value.trim().toLowerCase();
      showHome();
      renderProducts();
    });
    document.getElementById('searchBtn').onclick = () => {
      searchQuery = document.getElementById('searchInput').value.trim().toLowerCase();
      showHome();
      renderProducts();
    };
    document.querySelectorAll('.sort-btn').forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeSort = btn.dataset.sort;
        renderProducts();
      };
    });

    document.getElementById('openCartBtn').onclick = openCart;
    document.getElementById('closeCartBtn').onclick = closeCart;
    document.getElementById('drawerBackdrop').onclick = closeCart;

    let toastTimer;
    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
    }

    renderCategories();
    renderProducts();
    updateCartUI();
  
  Object.assign(window, {
    showHome, showToast, openProductDetail, filterByCategory, resetFilters,
    toggleWish, addToCart, changeQty, removeItem, openCart, closeCart,
    handleCheckout, switchStage
  });
})();
