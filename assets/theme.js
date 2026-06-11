// Theme JavaScript

// Update cart count
function updateCartCount() {
  fetch('/cart.js')
    .then(response => response.json())
    .then(cart => {
      const cartCount = document.querySelector('.nav-cart');
      if (cartCount) {
        cartCount.textContent = `Cart (${cart.item_count})`;
      }
    });
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
});