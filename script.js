const products = [
  {
    id: 1,
    name: 'Alias Oversized Tee',
    category: 'oversized',
    price: 48,
    oldPrice: 64,
    rating: 4.9,
    badge: 'Best Seller',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Heavyweight oversized tee cut for a relaxed silhouette with a premium washed feel.',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 2,
    name: 'Chaos Graphic Tee',
    category: 'graphic',
    price: 54,
    oldPrice: 72,
    rating: 4.8,
    badge: 'New',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Bold print, soft cotton blend, and a relaxed street fit for everyday wear.',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 3,
    name: 'Slate Essential Tee',
    category: 'essentials',
    price: 39,
    oldPrice: 52,
    rating: 4.7,
    badge: 'Daily Wear',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Minimal, comfortable, and versatile basic tee built for daily rotation.',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 4,
    name: 'Hype Cap',
    category: 'accessories',
    price: 26,
    oldPrice: 34,
    rating: 4.6,
    badge: 'Limited',
    sizes: ['One Size'],
    description: 'Structured cap made for all-day wear and city-ready styling.',
    image: 'https://images.unsplash.com/photo-1521369909026-2afc1c7c1b7c?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 5,
    name: 'Riot Box Tee',
    category: 'graphic',
    price: 58,
    oldPrice: 76,
    rating: 4.9,
    badge: 'Hot',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Statement graphic tee with premium cotton and a structured, modern drape.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 6,
    name: 'Drifter Oversized Tee',
    category: 'oversized',
    price: 52,
    oldPrice: 68,
    rating: 4.8,
    badge: 'Trending',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Relaxed oversized silhouette with premium weight and clean finishing.',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 7,
    name: 'Noir Basic Tee',
    category: 'essentials',
    price: 36,
    oldPrice: 48,
    rating: 4.5,
    badge: 'Core',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'An everyday essential with soft-touch comfort and a clean cut.',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 8,
    name: 'Frame Sling Bag',
    category: 'accessories',
    price: 44,
    oldPrice: 58,
    rating: 4.7,
    badge: 'Street',
    sizes: ['One Size'],
    description: 'Compact crossbody sling built for movement, essentials, and everyday carry.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80'
  }
];

const cart = [];
let selectedProductId = null;
let selectedSize = 'M';
let selectedQty = 1;

const productGrid = document.getElementById('productGrid');
const filterGroup = document.getElementById('filterGroup');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartPanel = document.getElementById('cartPanel');
const searchInput = document.getElementById('searchInput');
const toast = document.getElementById('toast');
const checkoutForm = document.getElementById('checkoutForm');

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(value);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => {
    toast.classList.remove('show');
  }, 1800);
}

function getCategoryLabel(category) {
  return category
    .split(' ')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function getSubtotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function renderProducts(filter = 'all', query = '') {
  const filteredProducts = products.filter((product) => {
    const matchesFilter = filter === 'all' || product.category === filter;
    const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  if (!filteredProducts.length) {
    productGrid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1; background: white; border: 1px solid var(--border); border-radius: 22px; padding: 48px; text-align: center; color: var(--muted);">
        No items match your search.
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filteredProducts
    .map(
      (product) => `
        <article class="product-card" data-id="${product.id}">
          <div class="product-media">
            <span class="product-badge">${product.badge}</span>
            <img src="${product.image}" alt="${product.name}" />
          </div>
          <div class="product-body">
            <div class="product-top">
              <span class="product-category">${getCategoryLabel(product.category)}</span>
              <span class="rating"><i class="fa-solid fa-star"></i>${product.rating}</span>
            </div>
            <h3>${product.name}</h3>
            <div class="product-price-row">
              <div class="product-pricing">
                <span class="price">${formatCurrency(product.price)}</span>
                <span class="old-price">${formatCurrency(product.oldPrice)}</span>
              </div>
              <div class="product-actions">
                <button class="view-btn" data-view="${product.id}">View</button>
                <button class="add-btn" data-add="${product.id}" aria-label="Add ${product.name} to cart">
                  <span class="add-btn-label">Add to cart</span>
                </button>
              </div>
            </div>
          </div>
        </article>
      `
    )
    .join('');
}

function updateCart() {
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  cartCount.textContent = String(itemCount);

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    cartTotal.textContent = '$0.00';
    document.getElementById('checkoutSubtotal').textContent = '$0.00';
    document.getElementById('checkoutTotal').textContent = '$0.00';
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div class="cart-item-details">
            <h4>${item.name}</h4>
            <p>${item.size} · Qty: ${item.quantity}</p>
          </div>
          <div class="cart-item-right">
            <strong>${formatCurrency(item.price * item.quantity)}</strong>
            <div class="inline-qty">
              <button class="qty-adjust" data-action="minus" data-id="${item.id}">-</button>
              <button class="qty-adjust" data-action="plus" data-id="${item.id}">+</button>
              <button class="cart-item-remove" data-remove="${item.id}">Remove</button>
            </div>
          </div>
        </div>
      `
    )
    .join('');

  const subtotal = getSubtotal();
  cartTotal.textContent = formatCurrency(subtotal);
  document.getElementById('checkoutSubtotal').textContent = formatCurrency(subtotal);
  document.getElementById('checkoutTotal').textContent = formatCurrency(subtotal);
}

function addToCart(productId, size = 'M', quantity = 1) {
  const product = products.find((item) => item.id === Number(productId));
  if (!product) return;

  const existingItem = cart.find(
    (item) => item.id === Number(productId) && item.size === size
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ ...product, size, quantity });
  }

  updateCart();
  cartPanel.classList.add('open');
  showToast(`${product.name} added to cart`);
}

function removeFromCart(productId) {
  const itemIndex = cart.findIndex((item) => item.id === Number(productId));
  if (itemIndex === -1) return;

  const item = cart[itemIndex];
  cart.splice(itemIndex, 1);
  showToast(`${item.name} removed from cart`);
  updateCart();
}

function adjustCartItem(productId, action) {
  const item = cart.find((entry) => entry.id === Number(productId));
  if (!item) return;

  if (action === 'plus') {
    item.quantity += 1;
  } else if (action === 'minus') {
    item.quantity -= 1;
    if (item.quantity <= 0) {
      cart.splice(cart.indexOf(item), 1);
    }
  }

  updateCart();
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

function openProductModal(productId) {
  const product = products.find((item) => item.id === Number(productId));
  if (!product) return;

  selectedProductId = product.id;
  selectedSize = product.sizes[0];
  selectedQty = 1;

  document.getElementById('modalProductImage').src = product.image;
  document.getElementById('modalProductImage').alt = product.name;
  document.getElementById('modalCategory').textContent = getCategoryLabel(product.category);
  document.getElementById('modalProductName').textContent = product.name;
  document.getElementById('modalProductPrice').textContent = formatCurrency(product.price);
  document.getElementById('modalProductOldPrice').textContent = formatCurrency(product.oldPrice);
  document.getElementById('modalProductDescription').textContent = product.description;
  document.getElementById('modalQtyValue').textContent = String(selectedQty);

  const sizeButtons = product.sizes
    .map(
      (size) => `
        <button type="button" class="size-option ${size === selectedSize ? 'selected' : ''}" data-size="${size}">${size}</button>
      `
    )
    .join('');

  document.getElementById('modalSizes').innerHTML = sizeButtons;
  document.getElementById('productModal').classList.add('open');
  document.getElementById('productModal').setAttribute('aria-hidden', 'false');
}

filterGroup.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;

  document.querySelectorAll('.filter-btn').forEach((btn) => btn.classList.remove('active'));
  button.classList.add('active');

  const filter = button.dataset.filter;
  const search = searchInput.value.trim();
  renderProducts(filter, search);
});

searchInput.addEventListener('input', (event) => {
  const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
  renderProducts(activeFilter, event.target.value.trim());
});

productGrid.addEventListener('click', (event) => {
  const addButton = event.target.closest('[data-add]');
  if (addButton) {
    addToCart(addButton.dataset.add, 'M', 1);
    return;
  }

  const viewButton = event.target.closest('[data-view]');
  if (viewButton) {
    openProductModal(viewButton.dataset.view);
  }
});

cartItems.addEventListener('click', (event) => {
  const removeButton = event.target.closest('[data-remove]');
  if (removeButton) {
    removeFromCart(removeButton.dataset.remove);
    return;
  }

  const actionButton = event.target.closest('[data-action]');
  if (actionButton) {
    adjustCartItem(actionButton.dataset.id, actionButton.dataset.action);
  }
});

document.getElementById('cartToggle').addEventListener('click', () => {
  cartPanel.classList.toggle('open');
});

document.getElementById('closeCart').addEventListener('click', () => {
  cartPanel.classList.remove('open');
});

document.querySelector('.continue-btn').addEventListener('click', () => {
  cartPanel.classList.remove('open');
  showToast('Continuing to shopping');
});

document.querySelector('.checkout-btn').addEventListener('click', () => {
  if (!cart.length) {
    showToast('Your cart is empty. Add products before checkout.');
    return;
  }

  document.getElementById('checkoutModal').classList.add('open');
  document.getElementById('checkoutModal').setAttribute('aria-hidden', 'false');
  const subtotal = getSubtotal();
  document.getElementById('checkoutSubtotal').textContent = formatCurrency(subtotal);
  document.getElementById('checkoutTotal').textContent = formatCurrency(subtotal);
});

document.querySelectorAll('[data-close-modal]').forEach((button) => {
  button.addEventListener('click', () => {
    const target = button.dataset.closeModal;
    closeModal(`${target}Modal`);
  });
});

document.getElementById('modalSizes').addEventListener('click', (event) => {
  const sizeButton = event.target.closest('.size-option');
  if (!sizeButton) return;

  selectedSize = sizeButton.dataset.size;
  document.querySelectorAll('.size-option').forEach((button) => {
    button.classList.toggle('selected', button === sizeButton);
  });
});

document.getElementById('increaseQty').addEventListener('click', () => {
  selectedQty += 1;
  document.getElementById('modalQtyValue').textContent = String(selectedQty);
});

document.getElementById('decreaseQty').addEventListener('click', () => {
  if (selectedQty <= 1) return;
  selectedQty -= 1;
  document.getElementById('modalQtyValue').textContent = String(selectedQty);
});

document.getElementById('modalAddToCart').addEventListener('click', () => {
  if (!selectedProductId) return;
  addToCart(selectedProductId, selectedSize, selectedQty);
  closeModal('productModal');
});

checkoutForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('customerName').value.trim();
  const email = document.getElementById('customerEmail').value.trim();
  const address = document.getElementById('customerAddress').value.trim();

  if (!name || !email || !address) {
    showToast('Please complete the checkout form.');
    return;
  }

  cart.length = 0;
  updateCart();
  closeModal('checkoutModal');
  checkoutForm.reset();
  showToast('Order placed successfully!');
  cartPanel.classList.remove('open');
});

document.querySelector('.newsletter-form').addEventListener('submit', (event) => {
  event.preventDefault();

  const emailInput = event.currentTarget.querySelector('input');
  const email = emailInput.value.trim();

  if (!email || !email.includes('@')) {
    showToast('Please enter a valid email address.');
    emailInput.focus();
    return;
  }

  emailInput.value = '';
  emailInput.placeholder = 'Thanks for subscribing!';
  showToast('Subscribed successfully');
});

renderProducts();
updateCart();
