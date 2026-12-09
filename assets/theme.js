document.documentElement.classList.remove('no-js');

class MenuDrawer extends HTMLElement {
  connectedCallback() {
    this.trigger = this.querySelector('[data-menu-open]');
    this.panel = this.querySelector('[data-menu-panel]');
    this.closeButton = this.querySelector('[data-menu-close]');
    this.rootMenu = this.querySelector('[data-menu-root]');
    this.querySelectorAll('[data-submenu-open]').forEach((button) => {
      button.addEventListener('click', () => {
        this.activeSubmenuTrigger = button;
        this.rootMenu.hidden = true;
        const submenu = document.getElementById(button.dataset.submenuOpen);
        submenu.hidden = false;
        button.setAttribute('aria-expanded', 'true');
        submenu.querySelector('[data-submenu-back]').focus();
      });
    });
    this.querySelectorAll('[data-submenu-back]').forEach((button) => button.addEventListener('click', () => this.back()));
    this.panel?.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab' || !this.hasAttribute('open')) return;
      const items = [...this.panel.querySelectorAll('a[href],button,input,select,[tabindex="0"]')].filter(el => el.getClientRects().length && !el.disabled);
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    });
    this.trigger?.addEventListener('click', () => this.open());
    this.closeButton?.addEventListener('click', () => this.close());
    this.panel?.addEventListener('click', (event) => {
      if (event.target === this.panel) this.close();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && this.hasAttribute('open')) this.close();
    });
  }
  open() {
    this.setAttribute('open', '');
    this.trigger?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('overflow-hidden');
    this.closeButton?.focus();
  }
  close() {
    this.back(false);
    this.removeAttribute('open');
    this.trigger?.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('overflow-hidden');
    this.trigger?.focus();
  }
  back(focus = true) {
    this.querySelectorAll('[data-submenu]').forEach(el => { el.hidden = true; });
    if (this.rootMenu) this.rootMenu.hidden = false;
    this.activeSubmenuTrigger?.setAttribute('aria-expanded', 'false');
    if (focus) this.activeSubmenuTrigger?.focus();
  }
}
customElements.define('menu-drawer', MenuDrawer);

class FacetDrawer extends HTMLElement {
  connectedCallback() {
    this.querySelector('[data-facet-open]')?.addEventListener('click', () => this.setAttribute('open', ''));
    this.querySelector('[data-facet-close]')?.addEventListener('click', () => this.removeAttribute('open'));
  }
}
customElements.define('facet-drawer', FacetDrawer);

class ProductGallery extends HTMLElement {
  connectedCallback() {
    this.querySelectorAll('[data-gallery-thumb]').forEach((thumb) => {
      thumb.addEventListener('click', () => this.selectMedia(thumb.dataset.mediaTarget));
    });
  }
  selectMedia(targetId) {
    this.querySelectorAll('[data-media-panel]').forEach((panel) => {
      panel.hidden = panel.id !== targetId;
      if (panel.hidden) panel.querySelectorAll('video').forEach((video) => video.pause());
    });
    this.querySelectorAll('[data-gallery-thumb]').forEach((item) => {
      item.setAttribute('aria-pressed', String(item.dataset.mediaTarget === targetId));
      if (item.dataset.mediaTarget === targetId) item.setAttribute('aria-current', 'true');
      else item.removeAttribute('aria-current');
    });
  }
  selectMediaById(mediaId) {
    const panel = [...this.querySelectorAll('[data-media-panel]')].find((item) => item.dataset.mediaId === mediaId);
    if (panel) this.selectMedia(panel.id);
  }
}
customElements.define('product-gallery', ProductGallery);

class ProductForm extends HTMLElement {
  connectedCallback() {
    this.form = this.querySelector('form');
    this.idInput = this.querySelector('[name="id"]');
    this.price = this.querySelector('[data-product-price]');
    this.comparePrice = this.querySelector('[data-compare-price]');
    this.availability = this.querySelector('[data-product-availability]');
    this.submit = this.querySelector('[type="submit"]');
    this.variants = JSON.parse(this.querySelector('[data-variants]').textContent);
    this.quantityRules = JSON.parse(this.querySelector('[data-quantity-rules]')?.textContent || '{}');
    this.form.addEventListener('submit', event => this.addToBag(event));
    this.querySelectorAll('[data-option-select]').forEach((select) => select.addEventListener('change', () => this.updateVariant()));
    this.querySelectorAll('[data-option-value]').forEach((button) => {
      button.addEventListener('click', () => {
        const select = this.querySelector(`[data-option-select][data-option-index="${button.dataset.optionIndex}"]`);
        if (!select) return;
        select.value = button.dataset.optionValue;
        select.dispatchEvent(new Event('change', { bubbles: true }));
      });
    });
    this.querySelectorAll('[data-quantity-change]').forEach((button) => {
      button.addEventListener('click', () => this.changeQuantity(button.dataset.quantityChange));
    });
    this.querySelector('[name="quantity"]')?.addEventListener('change', (event) => this.normalizeQuantity(event.currentTarget));
    const initialVariant = this.variants.find(item => String(item.id) === this.idInput.value);
    if (initialVariant?.featured_media?.id) {
      this.closest('.product-layout')?.querySelector('product-gallery')?.selectMediaById(String(initialVariant.featured_media.id));
    }
  }
  updateVariant() {
    const options = [...this.querySelectorAll('[data-option-select]')].map((select) => select.value);
    this.querySelectorAll('[data-option-value]').forEach((button) => {
      const selected = options[Number(button.dataset.optionIndex)] === button.dataset.optionValue;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    options.forEach((value, index) => {
      const current = this.querySelector(`[data-option-current="${index}"]`);
      if (current) current.textContent = value;
    });
    const variant = this.variants.find((item) => item.options.every((value, index) => value === options[index]));
    if (!variant) {
      this.idInput.value = '';
      this.idInput.disabled = true;
      this.submit.disabled = true;
      this.submit.textContent = 'Unavailable';
      if (this.availability) {
        this.availability.textContent = 'Unavailable';
        this.availability.classList.add('is-unavailable');
      }
      return;
    }
    this.idInput.disabled = false;
    this.idInput.value = variant.id;
    this.submit.disabled = !variant.available;
    this.submit.textContent = variant.available ? 'Add to Bag' : 'Sold out';
    const style = this.querySelector('[data-selected-style]');
    if (style) style.textContent = variant.title;
    if (this.availability) {
      this.availability.textContent = variant.available ? 'Available' : 'Sold out';
      this.availability.classList.toggle('is-unavailable', !variant.available);
    }
    this.price.textContent = this.formatMoney(variant.price);
    if (variant.compare_at_price > variant.price) {
      this.comparePrice.textContent = this.formatMoney(variant.compare_at_price);
      this.comparePrice.hidden = false;
    } else {
      this.comparePrice.hidden = true;
    }
    const featuredMediaId = variant.featured_media?.id || variant.featured_image?.id;
    if (featuredMediaId) this.closest('.product-layout')?.querySelector('product-gallery')?.selectMediaById(String(featuredMediaId));
    this.updateQuantityRules(this.quantityRules[variant.id]);
    const url = new URL(location.href);
    url.searchParams.set('variant', variant.id);
    if (history.replaceState) history.replaceState({}, '', url);
  }
  async addToBag(event) {
    if (event.submitter && event.submitter !== this.submit) return;
    event.preventDefault();
    if (this.adding || this.submit.disabled || !this.idInput.value) return;
    this.adding = true;
    this.submit.disabled = true;
    this.submit.textContent = 'Adding…';
    const status = this.querySelector('[data-cart-status]');
    status.textContent = '';
    const data = new FormData(this.form);
    const root = window.Shopify?.routes?.root || '/';
    let added = false;
    try {
      const response = await fetch(root + 'cart/add.js', { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      const result = await response.json();
      if (!response.ok) throw new Error(result.description || 'Could not add this item.');
      added = true;
      status.textContent = 'Added to Bag.';
      const cartResponse = await fetch(root + 'cart.js', { headers: { Accept: 'application/json' } });
      if (!cartResponse.ok) throw new Error('Cart count could not be refreshed.');
      const cart = await cartResponse.json();
      document.querySelectorAll('[data-cart-count]').forEach(el => {
        el.textContent = cart.item_count;
        if (el.classList.contains('cart-count')) el.hidden = cart.item_count === 0;
      });
      document.querySelectorAll('.cart-link').forEach(el => el.setAttribute('aria-label', `Cart with ${cart.item_count} items`));
      document.querySelector('cart-drawer')?.open(cart);
    } catch (error) {
      status.textContent = added ? 'Added to Bag. Open your bag to see the updated total.' : (error.message || 'Could not add this item. Please check your bag before retrying.');
    } finally {
      this.adding = false;
      const variant = this.variants.find(v => String(v.id) === this.idInput.value);
      this.submit.disabled = !variant?.available;
      this.submit.textContent = added && String(data.get('id')) === this.idInput.value ? 'Added to Bag' : (variant?.available ? 'Add to Bag' : 'Unavailable');
    }
  }
  changeQuantity(direction) {
    const input = this.querySelector('[name="quantity"]');
    if (!input) return;
    const step = Number(input.step) || 1;
    input.value = Number(input.value || input.min || step) + (direction === 'increase' ? step : -step);
    this.normalizeQuantity(input);
  }
  normalizeQuantity(input) {
    const min = Number(input.min) || 1;
    const max = input.max ? Number(input.max) : Infinity;
    const step = Number(input.step) || 1;
    const requested = Number(input.value) || min;
    const validMax = Number.isFinite(max) ? min + Math.floor((max - min) / step) * step : Infinity;
    input.value = Math.min(validMax, Math.max(min, min + Math.round((requested - min) / step) * step));
  }
  updateQuantityRules(rule) {
    const input = this.querySelector('[name="quantity"]');
    if (!input || !rule) return;
    input.min = rule.min || 1;
    input.step = rule.increment || 1;
    if (rule.max) input.max = rule.max;
    else input.removeAttribute('max');
    this.normalizeQuantity(input);
  }
  formatMoney(cents) {
    return new Intl.NumberFormat(document.documentElement.lang || 'en-US', { style: 'currency', currency: this.dataset.currency }).format(cents / 100);
  }
}
customElements.define('product-form', ProductForm);

class FavoriteToggle extends HTMLElement {
  static saved = new Set();
  connectedCallback() {
    try { FavoriteToggle.saved = new Set(JSON.parse(localStorage.getItem('buttercup-favorites') || '[]')); } catch {}
    this.button = this.querySelector('button');
    this.sync();
    this.button.addEventListener('click', () => {
      const id = this.dataset.productId;
      if (FavoriteToggle.saved.has(id)) FavoriteToggle.saved.delete(id);
      else FavoriteToggle.saved.add(id);
      try { localStorage.setItem('buttercup-favorites', JSON.stringify([...FavoriteToggle.saved])); } catch {}
      document.querySelectorAll('favorite-toggle').forEach(el => el.sync());
    });
  }
  sync() {
    this.button?.setAttribute('aria-pressed', String(FavoriteToggle.saved.has(this.dataset.productId)));
  }
}
customElements.define('favorite-toggle', FavoriteToggle);

class CartDrawer extends HTMLElement {
  connectedCallback() {
    this.itemsEl = this.querySelector('[data-cart-items]');
    this.subtotalEl = this.querySelector('[data-cart-subtotal]');
    this.shipEl = this.querySelector('[data-cart-shipping]');
    this.querySelectorAll('[data-cart-close]').forEach((el) => el.addEventListener('click', () => this.close()));
    document.querySelectorAll('.cart-link').forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        this.open();
      });
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !this.hidden) this.close();
    });
  }
  formatMoney(cents) {
    return new Intl.NumberFormat(document.documentElement.lang || 'en-US', {
      style: 'currency',
      currency: this.dataset.currency || 'USD',
    }).format((cents || 0) / 100);
  }
  async open(prefetchedCart) {
    this.hidden = false;
    document.body.classList.add('overflow-hidden');
    const cart = prefetchedCart || await this.fetchCart();
    if (cart) this.renderCart(cart);
  }
  close() {
    this.hidden = true;
    document.body.classList.remove('overflow-hidden');
  }
  async fetchCart() {
    const root = window.Shopify?.routes?.root || '/';
    const res = await fetch(root + 'cart.js', { headers: { Accept: 'application/json' } });
    return res.ok ? res.json() : null;
  }
  async updateQuantity(line, quantity) {
    const root = window.Shopify?.routes?.root || '/';
    const res = await fetch(root + 'cart/change.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ line, quantity }),
    });
    if (res.ok) this.renderCart(await res.json());
  }
  renderCart(cart) {
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = cart.item_count;
      if (el.classList.contains('cart-count')) el.hidden = cart.item_count === 0;
    });
    if (this.subtotalEl) this.subtotalEl.textContent = this.formatMoney(cart.total_price);
    if (this.shipEl) {
      const remaining = Math.max(0, 7500 - cart.total_price);
      const pct = Math.min(100, Math.round((cart.total_price / 7500) * 100));
      this.shipEl.innerHTML = (remaining === 0
        ? '&#10003; You unlocked complimentary shipping (orders $75+)'
        : `Add ${this.formatMoney(remaining)} more for complimentary shipping`)
        + `<div class="buttercup-cart-drawer__bar"><span style="width:${pct}%"></span></div>`;
    }
    if (!this.itemsEl) return;
    if (!cart.items || cart.items.length === 0) {
      this.itemsEl.innerHTML = '<div class="buttercup-cart-drawer__empty"><p>Your bag is currently empty.</p><a class="button" href="/collections/all">Explore Products &rarr;</a></div>';
      return;
    }
    this.itemsEl.innerHTML = cart.items.map((item, idx) => `
      <div class="buttercup-cart-item">
        ${item.image ? `<img src="${item.image}" alt="${item.product_title}" width="78" height="78">` : ''}
        <div class="buttercup-cart-item__info">
          <div class="buttercup-cart-item__brand">${item.vendor || ''}</div>
          <a class="buttercup-cart-item__title" href="${item.url}">${item.product_title}</a>
          ${item.variant_title ? `<div class="buttercup-cart-item__variant">${item.variant_title}</div>` : ''}
          <div class="buttercup-cart-item__row">
            <div class="buttercup-cart-qty">
              <button type="button" data-qty-line="${idx + 1}" data-qty-next="${Math.max(0, item.quantity - 1)}" aria-label="Decrease quantity">&minus;</button>
              <span>${item.quantity}</span>
              <button type="button" data-qty-line="${idx + 1}" data-qty-next="${item.quantity + 1}" aria-label="Increase quantity">+</button>
            </div>
            <strong>${this.formatMoney(item.final_line_price)}</strong>
          </div>
        </div>
      </div>
    `).join('');
    this.itemsEl.querySelectorAll('[data-qty-line]').forEach((btn) => {
      btn.addEventListener('click', () => this.updateQuantity(Number(btn.dataset.qtyLine), Number(btn.dataset.qtyNext)));
    });
  }
}
customElements.define('cart-drawer', CartDrawer);

(() => {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const stickyTarget = header.closest('.shopify-section') || header;
  stickyTarget.classList.add('site-header-sticky');
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    stickyTarget.classList.toggle('is-elevated', y > 24);
    if (y <= 110) {
      stickyTarget.classList.remove('is-hidden');
    } else if (y > lastY + 6) {
      stickyTarget.classList.add('is-hidden');
    } else if (y < lastY - 4) {
      stickyTarget.classList.remove('is-hidden');
    }
    lastY = y;
  }, { passive: true });
})();
