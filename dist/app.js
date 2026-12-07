(() => {
  'use strict';
  const { products, categories, image } = UrbanCatalog;
  const page = UrbanSitemap.pageType();
  const main = document.querySelector('#main');
  const params = new URLSearchParams(location.search);
  const debug = params.get('debug') === 'true';
  const lookup = id => products.find(product => product.id === id);
  const selected = page === 'product-detail' ? lookup(params.get('id')) : undefined;
  const track = UrbanEvents.track;
  const currency = 'INR';
  const money = value => new Intl.NumberFormat('en-IN', {
    style: 'currency', currency, maximumFractionDigits: 2, minimumFractionDigits: 0
  }).format(value);
  const escape = value => String(value ?? '').replace(/[&<>"']/g, character =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
  const url = (path, values = {}) => {
    const query = new URLSearchParams(values);
    if (debug) query.set('debug', 'true');
    return path + (query.size ? '?' + query : '');
  };
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem('urbancart.' + key)) ?? fallback; }
    catch { return fallback; }
  };
  const save = (key, value) => localStorage.setItem('urbancart.' + key, JSON.stringify(value));
  const getCart = () => read('cart', []).filter(line => lookup(line.productId));
  const getWishlist = () => read('wishlist', []).filter(lookup);
  const profile = () => read('profile', null);
  // V4: signal before mutation; commit the rotation marker before reloading.
  const identityChanging = () => document.dispatchEvent(new Event('urbancart:identity-changing'));
  const finishIdentityChange = rotate => {
    if (rotate) localStorage.setItem('urbancart.sf.boundary.v4', crypto.randomUUID());
    document.dispatchEvent(new Event('urbancart:identity-changed'));
    location.reload();
  };
  const icons = {
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    bag: '<path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',
    heart: '<path d="M20.8 8.5c0 4-8.8 9.5-8.8 9.5S3.2 12.5 3.2 8.5a4.5 4.5 0 0 1 8.8-1.3 4.5 4.5 0 0 1 8.8 1.3Z"/>',
    user: '<circle cx="12" cy="8" r="3.4"/><path d="M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/>',
    headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="5" height="7" rx="2"/><rect x="16" y="13" width="5" height="7" rx="2"/>',
    shirt: '<path d="M8 4 3 7l2 5 3-1v9h8v-9l3 1 2-5-5-3a4 4 0 0 1-8 0Z"/>',
    shoe: '<path d="M3 17v-5l5 1 3-5 3 4 6 2a2 2 0 0 1 1 2v3H3Z"/><path d="M3 16h18m-8-5-2 3m4-2-1 2"/>',
    home: '<path d="m3 11 9-8 9 8M5 9v11h14V9m-9 11v-6h4v6"/>',
    watch: '<rect x="7" y="7" width="10" height="10" rx="4"/><path d="m9 7 1-4h4l1 4m-6 10 1 4h4l1-4m-3-7v2l2 1"/>'
  };
  const icon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[name] + '</svg>';
  const productData = p => `data-product-id="${p.id}" data-product-name="${escape(p.name)}" data-price="${p.price}" data-currency="${p.currency}" data-category-id="${p.categoryId}" data-category-name="${escape(p.categoryName)}"`;
  const attrs = (p, extra = {}) => ({
    productId: p.id, sku: p.sku, productName: p.name, categoryId: p.categoryId,
    categoryName: p.categoryName, price: p.price, currency: p.currency, ...extra
  });
  const zone = (name, content, classes = '') =>
    `<section id="${name.replaceAll('_', '-')}" data-content-zone="${name}" class="${classes}">${content}</section>`;
  const shopLink = (text = 'Shop all products', values = {}, classes = 'button primary') =>
    `<a class="${classes}" href="${url('products.html', values)}">${text}</a>`;
  const heading = (title, description = '') =>
    `<div class="page-heading"><h1>${title}</h1>${description ? '<p>' + description + '</p>' : ''}</div>`;
  const sectionHead = (title, caption = '', link = '') =>
    `<div class="section-head"><div>${caption ? '<p class="eyebrow">' + caption + '</p>' : ''}<h2>${title}</h2></div>${link}</div>`;
  const price = p => `<span class="product-price" data-price="${p.price}" data-currency="${p.currency}">${money(p.price)}</span> <del>${money(p.originalPrice)}</del>`;
  const addButton = (p, id = '') =>
    `<button type="button" ${id ? 'id="' + id + '"' : ''} class="button primary add-to-cart-button" data-action="add-cart" ${productData(p)} ${p.stock ? '' : 'disabled'}>${p.stock ? 'Add to Cart' : 'Out of stock'}</button>`;
  const wishButton = (p, id = '') => {
    const saved = getWishlist().includes(p.id);
    return `<button type="button" ${id ? 'id="' + id + '"' : ''} class="wishlist-button icon-button" data-action="wishlist" ${productData(p)} aria-pressed="${saved}" aria-label="${saved ? 'Remove from' : 'Add to'} wishlist: ${escape(p.name)}">${icon('heart')}</button>`;
  };
  const picture = (p, src = p.imageUrl) =>
    `<img class="product-image" data-product-id="${p.id}" src="${src}" alt="${escape(p.name)}" loading="lazy" decoding="async">`;
  const card = p => `<article class="product-card" ${productData(p)}>
    <div class="card-image"><a href="${url('product.html', { id: p.id })}">${picture(p)}</a>
      <span class="sale-badge">${p.stock ? '−' + Math.round((1 - p.price / p.originalPrice) * 100) + '%' : 'Sold out'}</span>${wishButton(p)}</div>
    <div class="card-body"><div class="card-meta"><span class="product-category">${escape(p.categoryName)}</span><span class="rating"><span aria-hidden="true">★</span> <span class="sr-only">Rating </span>${p.rating}</span></div>
      <a class="product-name" href="${url('product.html', { id: p.id })}">${escape(p.name)}</a>
      <div class="prices">${price(p)}</div>${addButton(p)}</div>
  </article>`;
  const grid = items => '<div class="product-grid">' + items.map(card).join('') + '</div>';
  const categoryStrip = () => `<div class="category-grid">${categories.map(category =>
    `<a class="category-tile" data-category-id="${category.id}" href="${url('products.html', { category: category.id })}"><span class="category-icon">${icon(category.icon)}</span>${escape(category.name)}</a>`).join('')}</div>`;
  const promo = (id, title, copy, link, label) => `<div class="promo"><div><strong>${title}</strong><p>${copy}</p></div>
    <a class="button secondary" data-promo-id="${id}" href="${link}">${label}</a></div>`;

  function shell() {
    document.querySelector('#site-header').innerHTML = `
      <div id="global-header-banner" data-content-zone="global_header_banner"><a data-promo-id="global-urban10" href="${url('products.html')}">Save 10% on your demo order with <strong>URBAN10</strong></a></div>
      <div class="header-row wrap">
        <a class="logo" href="${url('index.html')}" aria-label="UrbanCart home"><span class="brand-mark">${icon('bag')}</span>Urban<span>Cart</span></a>
        <form id="site-search" class="site-search" role="search"><label class="sr-only" for="search-input">Search UrbanCart</label><input type="search" id="search-input" name="q" placeholder="Search UrbanCart" value="${escape(params.get('q'))}" maxlength="100"><button aria-label="Search" type="submit">${icon('search')}</button></form>
        <div class="header-actions">
          <a class="icon-button" href="${url('login.html')}" aria-label="Account">${icon('user')}</a>
          <a class="icon-button counted" href="${url('wishlist.html')}" aria-label="Wishlist">${icon('heart')}<span id="wishlist-count">0</span></a>
          <a class="icon-button counted" href="${url('cart.html')}" aria-label="Cart">${icon('bag')}<span id="cart-count">0</span></a>
        </div>
      </div>
      <nav class="nav-row wrap" aria-label="Shop categories">
        ${shopLink('Shop all', {}, 'nav-all')}
        ${categories.map(c => `<a data-category-id="${c.id}" href="${url('products.html', { category: c.id })}">${escape(c.name)}</a>`).join('')}
      </nav>`;
    document.querySelector('#site-footer').innerHTML = `<div class="wrap">
      <div class="footer-main"><div><a class="logo" href="${url('index.html')}"><span class="brand-mark">${icon('bag')}</span>Urban<span>Cart</span></a>
      <p>A demo storefront for Salesforce Personalization and Data 360 training.</p></div>
      <div class="footer-links">${shopLink('Shop all', {}, 'text-link')}<a href="${url('login.html')}">Demo account</a><button id="privacy-preferences" class="link-button" type="button">Privacy preferences</button></div>
      <form id="newsletter-form"><label for="newsletter-email">Demo newsletter</label><div class="newsletter-input"><input type="email" id="newsletter-email" placeholder="demo@example.com" required><button class="button primary" type="submit">Subscribe</button></div></form></div>
      <div class="footer-bottom">© ${new Date().getFullYear()} UrbanCart · Training storefront · INR</div></div>`;
  }

  function home() {
    const recent = UrbanConsent.trackingAllowed() ? read('recent', []).map(lookup).filter(Boolean) : [];
    main.innerHTML = `<div class="wrap home">
      ${zone('home_hero_banner', `<div class="hero-copy"><p class="eyebrow">THE URBAN EDIT</p><h1>Made for the<br>everyday.</h1><p>Discover standout tech, wardrobe staples and thoughtful upgrades for home.</p>
      <a class="button primary" data-promo-id="home-hero" href="${url('products.html') }">Explore the collection</a></div>
      <div class="hero-media"><img fetchpriority="high" src="${image('1505740420928-5e560c06d30e', 1450)}" alt="Black wireless headphones on a golden yellow backdrop"><span>Electro Studio Headphones</span></div>`, 'hero')}
      <section class="home-section category-section">${sectionHead('Shop by category')}${categoryStrip()}</section>
      ${zone('home_featured_products', sectionHead('Featured products', 'THE SHORTLIST', shopLink('View all products', {}, 'text-link')) + grid(products.slice(0, 4)), 'home-section')}
      <section class="home-section">${promo('home-urban10', 'A little extra off your basket', 'Use URBAN10 for 10% off merchandise at checkout.', url('products.html'), 'Shop the offer')}</section>
      <section class="home-section" id="home-trending">${sectionHead('Trending now')}${grid(products.slice(4, 8))}</section>
      ${zone('home_recommendations', sectionHead('Recommended for you') + grid(products.slice(8, 12)), 'home-section')}
      ${zone('home_recently_viewed', sectionHead('Recently viewed') + (recent.length ? grid(recent) : '<p class="empty-inline">Products you view with tracking enabled will appear here.</p>'), 'home-section')}
    </div>`;
  }

  let listing = {
    category: categories.some(c => c.id === params.get('category')) ? params.get('category') : '',
    query: (params.get('q') || '').trim().slice(0, 100), max: '', sort: 'featured'
  };
  const currentCategory = () => selected?.categoryId || (page === 'product-listing' ? listing.category : '') || undefined;
  function listingPage() {
    const category = categories.find(c => c.id === listing.category);
    main.innerHTML = `<div class="wrap page-content">
      ${zone('plp_top_banner', heading(category ? escape(category.name) : 'Shop the collection', 'Explore tech, fashion, footwear, home essentials and accessories.'), 'page-banner')}
      <form id="product-filters" class="filter-bar">
        <label for="listing-search">Search products<input id="listing-search" type="search" maxlength="100" value="${escape(listing.query)}" placeholder="Product, brand or SKU"></label>
        <label for="category-filter">Category<select id="category-filter"><option value="">All categories</option>${categories.map(c => `<option value="${c.id}" ${c.id === listing.category ? 'selected' : ''}>${escape(c.name)}</option>`).join('')}</select></label>
        <label for="price-filter">Maximum price<select id="price-filter"><option value="">Any price</option>${[1000, 2500, 5000, 10000].map(max => `<option value="${max}">Up to ${money(max)}</option>`).join('')}</select></label>
        <label for="product-sort">Sort by<select id="product-sort"><option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="rating">Top rated</option><option value="name">Name: A to Z</option></select></label>
        <button type="submit" class="button secondary">Search</button>
      </form>
      <p id="result-count" role="status"></p><div id="product-results"></div>
      ${zone('plp_recommendations', sectionHead('More from UrbanCart') + grid(products.slice(12, 16)), 'home-section')}
    </div>`;
    updateResults();
  }

  function updateResults() {
    const query = listing.query.toLowerCase();
    const matches = products.filter(p =>
      (!listing.category || p.categoryId === listing.category) &&
      (!listing.max || p.price <= Number(listing.max)) &&
      [p.name, p.brand, p.categoryName, p.sku, p.id, p.description].join(' ').toLowerCase().includes(query));
    const sorts = {
      'price-asc': (a, b) => a.price - b.price, 'price-desc': (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating, name: (a, b) => a.name.localeCompare(b.name)
    };
    if (sorts[listing.sort]) matches.sort(sorts[listing.sort]);
    document.querySelector('#result-count').textContent = matches.length + (matches.length === 1 ? ' product' : ' products');
    document.querySelector('#product-results').innerHTML = matches.length ? grid(matches) : '<p class="empty-inline">No products match. Try another search or filter.</p>';
    return matches.length;
  }

  function productPage() {
    const p = selected;
    if (!p) {
      main.innerHTML = `<div class="wrap page-content">${heading('Product unavailable', 'Choose a product from the collection.')}${shopLink()}</div>`;
      return;
    }
    document.title = p.name + ' | UrbanCart';
    const related = products.filter(item => item.id !== p.id && item.categoryId === p.categoryId).slice(0, 4);
    main.innerHTML = `<div class="wrap page-content">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a href="${url('index.html')}">Home</a> / ${shopLink(escape(p.categoryName), { category: p.categoryId }, 'text-link')} / <span>${escape(p.name)}</span></nav>
      <article id="product-detail" class="detail-layout" ${productData(p)} data-sku="${p.sku}" data-stock-status="${p.stockStatus}">
        <div><div id="product-gallery-main" class="detail-image">${picture(p, p.gallery[0].url)}</div>
          <div class="gallery-choices" aria-label="Gallery views">${p.gallery.map((photo, index) =>
            `<button type="button" class="button secondary" data-gallery-index="${index}" aria-pressed="${index === 0}">${photo.label}</button>`).join('')}</div></div>
        <div class="detail-copy"><p id="product-category" class="eyebrow product-category">${escape(p.categoryName)}</p>
          <h1 id="product-name" class="product-name">${escape(p.name)}</h1>
          <p>${escape(p.brand)} · ${p.id} · ${p.sku}</p>
          <p class="rating"><span aria-hidden="true">★</span> ${p.rating} / 5</p>
          <div id="product-price" class="detail-price">${price(p)}</div><p>${escape(p.description)}</p>
          <p class="stock" data-stock-status="${p.stockStatus}">${p.stock ? 'In stock · ' + p.stock + ' available per cart' : 'Out of stock'}</p>
          <label for="product-quantity">Quantity</label>
          <input id="product-quantity" class="product-quantity" data-product-id="${p.id}" type="number" min="1" max="${p.stock || 1}" value="1" ${p.stock ? '' : 'disabled'}>
          <div class="actions">${addButton(p, 'add-to-cart')}${wishButton(p, 'add-to-wishlist')}</div>
        </div>
      </article>
      ${zone('pdp_related_products', sectionHead('Related products') + grid(related), 'home-section')}
      ${zone('pdp_recommendations', sectionHead('You might also like') + grid(products.filter(item => item.categoryId !== p.categoryId).slice(0, 4)), 'home-section')}
    </div>`;
  }

  const shippingOptions = { standard: 0, express: 149 };
  const couponCode = 'URBAN10';
  function totals(lines, shipping = 'standard') {
    const subtotal = lines.reduce((sum, line) => sum + lookup(line.productId).price * line.quantity, 0);
    const discount = read('coupon', '') === couponCode ? Math.round(subtotal * 10) / 100 : 0;
    return { subtotal, discount, shipping: shippingOptions[shipping], total: subtotal - discount + shippingOptions[shipping], currency };
  }
  const empty = (message) => '<div class="empty-inline"><p>' + message + '</p>' + shopLink() + '</div>';
  const summary = (cost) => '<dl class="totals">' + [
    ['Subtotal', cost.subtotal], ['Discount', -cost.discount], ['Shipping', cost.shipping], ['Total', cost.total]
  ].map(([label, value]) => '<div><dt>' + label + '</dt><dd' +
    (label === 'Total' ? ' id="order-total" data-currency="INR" data-order-total="' + value + '"' : '') +
    '>' + money(value) + '</dd></div>').join('') + '</dl>';
  const orderItems = lines => '<ul class="order-items">' + lines.map(line => {
    const p = lookup(line.productId);
    return '<li ' + productData(p) + '><span class="product-name">' + escape(p.name) +
      '</span> <span class="product-quantity" data-quantity="' + line.quantity + '">× ' + line.quantity +
      '</span><strong>' + money(p.price * line.quantity) + '</strong></li>';
  }).join('') + '</ul>';
  const titleWrap = (title, body, description = '') =>
    '<div class="wrap page-content">' + heading(title, description) + body + '</div>';

  function cartPage() {
    const lines = getCart();
    const rows = lines.map(line => {
      const p = lookup(line.productId);
      const quantityId = 'cart-quantity-' + p.id;
      return '<article class="cart-line" ' + productData(p) + '>' + picture(p) +
        '<div><a class="product-name" href="' + url('product.html', { id: p.id }) + '">' + escape(p.name) +
        '</a><div class="prices">' + price(p) + '</div><button type="button" class="link-button remove-from-cart-button" data-action="remove-cart" ' +
        productData(p) + '>Remove</button></div><div><label for="' + quantityId + '">Quantity</label><input id="' +
        quantityId + '" class="product-quantity" type="number" min="1" max="' + p.stock + '" value="' +
        line.quantity + '" data-product-id="' + p.id + '"></div></article>';
    }).join('');
    const body = lines.length ? '<div class="split-layout"><div id="cart-items">' + rows +
      '</div><aside class="panel"><h2>Order summary</h2><form id="coupon-form"><label for="coupon-input">Promo code</label><div class="newsletter-input"><input id="coupon-input" maxlength="24" value="' +
      escape(read('coupon', '')) + '" placeholder="URBAN10"><button class="button secondary">Apply</button></div></form>' +
      (read('coupon', '') ? '<button class="link-button" data-action="remove-coupon">Remove coupon</button>' : '') +
      summary(totals(lines)) + '<a id="checkout-button" class="button primary" href="' + url('checkout.html') +
      '">Proceed to Checkout</a></aside></div>' : empty('Your cart is empty.');
    main.innerHTML = titleWrap('Shopping cart', body +
      zone('cart_promotional_banner', promo('cart-urban10', 'Save with URBAN10', 'Take 10% off merchandise with the demo coupon.', url('products.html'), 'Continue shopping'), 'home-section') +
      zone('cart_cross_sell', sectionHead('A few more picks') + grid(products.filter(p => !lines.some(line => line.productId === p.id)).slice(0, 4)), 'home-section'));
  }
  function wishlistPage() {
    const items = getWishlist().map(lookup);
    main.innerHTML = titleWrap('Wishlist', items.length ? '<div class="product-grid">' + items.map(p =>
      card(p).replace('data-action="add-cart"', 'data-action="move-cart"').replace('>Add to Cart</button>', '>Move to Cart</button>')).join('') +
      '</div>' : empty('Save products you want to revisit.'));
  }
  function loginPage(mode = 'login') {
    const customer = profile();
    main.innerHTML = titleWrap('Demo account', '<div class="panel form-panel">' + (customer ?
      '<h2>Hi, ' + escape(customer.name) + '</h2><p>' + escape(customer.email) +
      '</p><p>Customer ID <strong>' + escape(customer.id) + '</strong></p><button class="button secondary" data-action="logout">Log out</button>' :
      '<div class="actions"><button type="button" class="button ' + (mode === 'login' ? 'primary' : 'secondary') +
      '" data-action="login-mode" data-mode="login">Log in</button><button type="button" class="button ' +
      (mode === 'register' ? 'primary' : 'secondary') + '" data-action="login-mode" data-mode="register">Register</button></div>' +
      '<p>Use a fictional name and email for this training account.</p><form id="login-form" data-mode="' + mode +
      '"><label for="customer-name">Demo name</label><input id="customer-name" name="name" required maxlength="80" autocomplete="off">' +
      '<label for="customer-email">Demo email</label><input id="customer-email" name="email" type="email" required maxlength="120" autocomplete="off">' +
      '<button class="button primary">' + (mode === 'register' ? 'Create demo account' : 'Log in') + '</button></form>') + '</div>');
  }
  function checkoutPage() {
    const lines = getCart();
    const customer = profile();
    main.innerHTML = titleWrap('Checkout', (lines.length ? '<form id="checkout-form" class="split-layout"><div class="panel">' +
      '<h2>Demo customer information</h2><p>Use fictional contact details. Payment is simulated.</p>' +
      '<label for="checkout-name">Demo name</label><input id="checkout-name" required maxlength="80" autocomplete="off" value="' + escape(customer?.name) +
      '"><label for="checkout-email">Demo email</label><input id="checkout-email" type="email" required maxlength="120" autocomplete="off" value="' + escape(customer?.email) +
      '"><label for="shipping-method">Shipping method</label><select id="shipping-method"><option value="standard">Standard (free)</option>' +
      '<option value="express">Express (₹149)</option></select><label for="payment-method">Mock payment method</label>' +
      '<select id="payment-method"><option value="mock-upi">Demo UPI</option><option value="mock-cod">Demo cash on delivery</option></select>' +
      '</div><aside class="panel"><h2>Order summary</h2>' + orderItems(lines) + '<div id="checkout-totals">' +
      summary(totals(lines)) + '</div><button id="place-order" class="button primary">Place Order</button></aside></form>' :
      empty('Add products to your cart before checking out.')) +
      zone('checkout_offer', '<div class="promo"><div><strong>Standard delivery is free</strong><p>Express delivery is available for ₹149.</p></div></div>', 'home-section'));
  }
  function confirmationPage() {
    const order = read('order', null);
    if (!order || (params.has('order') && order.id !== params.get('order'))) {
      main.innerHTML = titleWrap('Order confirmation', empty('No matching demo order was found on this device.'));
      return;
    }
    main.innerHTML = titleWrap('Your order is confirmed', '<div class="panel confirmation-panel"><p>Your demo purchase is complete.</p>' +
      '<p>Order ID <strong id="order-id" data-order-id="' + escape(order.id) + '">' + escape(order.id) +
      '</strong></p><p>Currency <strong>INR</strong></p>' + orderItems(order.lines) +
      summary(order.cost) + shopLink('Continue shopping') + '</div>');
  }

  let toastTimer;
  function notify(message) {
    const toast = document.querySelector('#toast');
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 3200);
  }
  function refreshState() {
    document.querySelector('#cart-count').textContent = getCart().reduce((sum, line) => sum + line.quantity, 0);
    const saved = getWishlist();
    document.querySelector('#wishlist-count').textContent = saved.length;
    document.querySelectorAll('.wishlist-button').forEach(button => {
      const active = saved.includes(button.dataset.productId);
      button.setAttribute('aria-pressed', active);
      button.setAttribute('aria-label', (active ? 'Remove from' : 'Add to') + ' wishlist: ' + button.dataset.productName);
    });
    renderDebug();
  }
  function addToCart(p, requested) {
    const lines = getCart();
    const line = lines.find(item => item.productId === p.id);
    const current = line?.quantity || 0;
    const quantity = Math.min(p.stock - current, Math.max(1, Math.floor(Number(requested) || 1)));
    if (quantity <= 0) { notify('Your cart already contains all available stock.'); return false; }
    if (line) line.quantity += quantity;
    else lines.push({ productId: p.id, quantity });
    save('cart', lines);
    track('Add to Cart', attrs(p, { quantity, cartQuantity: current + quantity }));
    if (page === 'cart') cartPage();
    notify('Added to cart');
    return true;
  }
  function changeWishlist(p, add) {
    const saved = getWishlist().filter(id => id !== p.id);
    if (add) saved.push(p.id);
    save('wishlist', saved);
    track(add ? 'Add to Wishlist' : 'Remove from Wishlist', attrs(p));
    if (page === 'wishlist') wishlistPage();
  }
  function renderDebug() {
    if (!debug) return;
    const latest = UrbanEvents.latest();
    document.querySelector('#debug-state').textContent = JSON.stringify({
      pageType: page, productId: selected?.id || null, category: currentCategory() || null,
      visitorId: UrbanConsent.trackingAllowed() ? UrbanEvents.visitorId() : null,
      customerId: profile()?.id || null, consentStatus: UrbanConsent.status(),
      latestEvent: latest?.eventName || null, eventTimestamp: latest?.timestamp || null,
      eventPayload: latest || null, cart: getCart(), sdkAvailable: UrbanSitemap.sdkAvailable(),
      beaconStatus: UrbanSitemap.beaconStatus()
    }, null, 2);
  }
  const searchEvent = count => track('Product Search', {
    queryLength: listing.query.length, categoryId: listing.category || undefined, resultCount: count
  });
  const categoryEvent = () => {
    const category = categories.find(c => c.id === listing.category);
    if (category) track('Category View', { categoryId: category.id, categoryName: category.name });
  };
  function viewEvents() {
    track('Page View', { path: location.pathname });
    if (page === 'home') track('Home Page View');
    if (page === 'product-listing') {
      const count = updateResults();
      track('Product Listing Page View', { resultCount: count });
      categoryEvent();
      if (listing.query) searchEvent(count);
    }
    if (selected && UrbanConsent.trackingAllowed()) {
      save('recent', [selected.id, ...read('recent', []).filter(id => id !== selected.id)].slice(0, 4));
      track('Product Detail Page View', attrs(selected));
    }
    if (page === 'cart') track('View Cart', { items: getCart(), ...totals(getCart()) });
    if (page === 'checkout' && getCart().length) track('Checkout Started', { items: getCart(), ...totals(getCart()) });
  }

  document.addEventListener('click', event => {
    const target = event.target.closest('button, a');
    if (!target) return;
    if (target.dataset.promoId) track('Promotional Banner Click', { promoId: target.dataset.promoId });
    if (target.id === 'privacy-preferences') UrbanConsent.manage();
    if (target.id === 'clear-event-log') UrbanEvents.clear();
    if (target.hasAttribute('data-gallery-index') && selected) {
      const photo = selected.gallery[Number(target.dataset.galleryIndex)];
      const gallery = document.querySelector('#product-gallery-main');
      gallery.innerHTML = picture(selected, photo.url);
      gallery.classList.toggle('zoomed', Boolean(photo.zoom));
      document.querySelectorAll('[data-gallery-index]').forEach(button => button.setAttribute('aria-pressed', button === target));
    }
    const p = lookup(target.dataset.productId);
    switch (target.dataset.action) {
      case 'add-cart':
      case 'move-cart':
        if (p && addToCart(p, target.id === 'add-to-cart' ? document.querySelector('#product-quantity').value : 1) &&
          target.dataset.action === 'move-cart') changeWishlist(p, false);
        break;
      case 'wishlist':
        if (p) {
          const add = !getWishlist().includes(p.id);
          changeWishlist(p, add);
          notify(add ? 'Saved to wishlist' : 'Removed from wishlist');
        }
        break;
      case 'remove-cart': {
        const lines = getCart();
        const line = lines.find(item => item.productId === p.id);
        save('cart', lines.filter(item => item !== line));
        track('Remove from Cart', attrs(p, { quantity: line.quantity }));
        cartPage();
        notify('Removed from cart');
        break;
      }
      case 'remove-coupon': save('coupon', ''); cartPage(); break;
      case 'login-mode': loginPage(target.dataset.mode); document.querySelector('#customer-name').focus(); break;
      case 'logout':
        track('Customer Logout');
        identityChanging();
        localStorage.removeItem('urbancart.profile');
        finishIdentityChange(true);
        return;
    }
    refreshState();
  });

  document.addEventListener('change', ({ target }) => {
    if (target.matches('#cart-items .product-quantity')) {
      const p = lookup(target.dataset.productId);
      const lines = getCart();
      const line = lines.find(item => item.productId === p.id);
      const previousQuantity = line.quantity;
      line.quantity = Math.min(p.stock, Math.max(1, Math.floor(Number(target.value) || 1)));
      save('cart', lines);
      if (line.quantity !== previousQuantity) track('Update Cart Quantity', attrs(p, { previousQuantity, quantity: line.quantity }));
      cartPage();
      document.getElementById(target.id)?.focus();
    }
    if (target.id === 'category-filter') {
      listing.category = target.value;
      const next = new URL(location.href);
      if (listing.category) next.searchParams.set('category', listing.category);
      else next.searchParams.delete('category');
      history.replaceState(null, '', next);
      document.querySelector('#plp-top-banner h1').textContent = categories.find(c => c.id === listing.category)?.name || 'Shop the collection';
      updateResults();
      categoryEvent();
    }
    if (target.id === 'price-filter') { listing.max = target.value; updateResults(); }
    if (target.id === 'product-sort') { listing.sort = target.value; updateResults(); }
    if (target.id === 'shipping-method') document.querySelector('#checkout-totals').innerHTML = summary(totals(getCart(), target.value));
    refreshState();
  });

  document.addEventListener('submit', event => {
    const { target: form } = event;
    event.preventDefault();
    switch (form.id) {
      case 'site-search':
        location.assign(url('products.html', { q: document.querySelector('#search-input').value.trim() }));
        break;
      case 'product-filters': {
        listing.query = document.querySelector('#listing-search').value.trim();
        const next = new URL(location.href);
        if (listing.query) next.searchParams.set('q', listing.query);
        else next.searchParams.delete('q');
        history.replaceState(null, '', next);
        document.querySelector('#search-input').value = listing.query;
        searchEvent(updateResults());
        break;
      }
      case 'coupon-form':
        if (document.querySelector('#coupon-input').value.trim().toUpperCase() !== couponCode) {
          notify('Try the demo coupon URBAN10.');
          break;
        }
        save('coupon', couponCode); cartPage(); notify('Coupon applied'); break;
      case 'newsletter-form':
        track('Newsletter Subscription', { source: 'footer' });
        form.reset(); notify('Demo subscription recorded.'); break;
      case 'login-form': {
        const data = new FormData(form);
        const name = data.get('name').trim();
        const email = data.get('email').trim().toLowerCase();
        if (!name) { notify('Enter a demo name.'); break; }
        const identities = read('identities', []);
        const known = identities.find(identity => identity.email === email);
        const customer = { name, email, id: known?.id || 'CUST-' + crypto.randomUUID() };
        if (!known) save('identities', [...identities, { email, id: customer.id }]);
        const previous = profile();
        identityChanging();
        save('profile', customer);
        track(form.dataset.mode === 'register' ? 'Customer Registration' : 'Customer Login');
        finishIdentityChange(Boolean(previous?.id && previous.id !== customer.id));
        return;
      }
      case 'checkout-form': {
        const lines = getCart();
        if (!lines.length) { checkoutPage(); break; }
        if (!document.querySelector('#checkout-name').value.trim()) { notify('Enter a demo name.'); break; }
        const shippingMethod = document.querySelector('#shipping-method').value;
        const paymentMethod = document.querySelector('#payment-method').value;
        const order = { id: 'UC-' + crypto.randomUUID(), lines, cost: totals(lines, shippingMethod) };
        save('order', order);
        save('cart', []);
        localStorage.removeItem('urbancart.coupon');
        track('Purchase', { orderId: order.id, items: lines.map(line => attrs(lookup(line.productId), { quantity: line.quantity })),
          ...order.cost, shippingMethod, paymentMethod });
        location.assign(url('confirmation.html', { order: order.id }));
        break;
      }
    }
    refreshState();
  });

  shell();
  if (debug) {
    document.querySelector('#site-footer').insertAdjacentHTML('beforebegin',
      '<details id="developer-debug" class="wrap panel"><summary>Developer debug panel</summary><pre id="debug-state"></pre><button id="clear-event-log" class="button secondary">Clear Event Log</button></details>');
  }
  const routes = { home, 'product-listing': listingPage, 'product-detail': productPage, cart: cartPage,
    wishlist: wishlistPage, login: loginPage, checkout: checkoutPage, confirmation: confirmationPage };
  routes[page]();
  UrbanEvents.setContext(() => ({ pageType: page, productId: selected?.id,
    categoryId: currentCategory(), customerId: profile()?.id }));
  document.addEventListener('urbancart:debug-update', renderDebug);
  document.addEventListener('urbancart:consent', () => {
    if (page === 'home') home();
    if (UrbanConsent.trackingAllowed()) viewEvents();
    refreshState();
  });
  viewEvents();
  refreshState();
})();

