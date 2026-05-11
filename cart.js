function renderCart() {
  const cartItemsContainer = document.querySelector("#cartItemsContainer");
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const subtotalElement = document.querySelector("#subtotal");
  const totalElement = document.querySelector("#total");

  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML =
      '<p class="text-center py-5">Your cart is empty.</p>';
    if (subtotalElement) subtotalElement.textContent = "$0.00";
    if (totalElement) totalElement.textContent = "$0.00";
    return;
  }

  let total = 0;
  cartItemsContainer.innerHTML = cart
    .map((item) => {
      const itemTotal = item.price * item.quantity;
      total += itemTotal;
      return `
            <div class="d-flex align-items-center mb-4 pb-4 border-bottom">
                <img src="${item.thumbnail}" alt="${item.title}" style="width: 80px; height: 80px; object-fit: cover;" class="rounded">
                <div class="ms-3 flex-grow-1">
                    <h6 class="mb-0 text-primary">${item.title}</h6>
                    <small class="text-muted">$${item.price} x ${item.quantity}</small>
                </div>
                <div class="text-end">
                    <div class="fw-bold">$${itemTotal}</div>
                    <button class="btn btn-sm text-danger remove-item" data-id="${item.id}">Remove</button>
                </div>
            </div>
        `;
    })
    .join("");

  if (subtotalElement) subtotalElement.textContent = `$${total.toFixed(2)}`;
  if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
}

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("remove-item")) {
    const productId = e.target.getAttribute("data-id");
    removeFromCart(parseInt(productId));
  }
});

function removeFromCart(productId) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart = cart.filter((item) => item.id !== productId);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

renderCart();

const checkoutForm = document.querySelector("#checkoutForm");
if (checkoutForm) {
  checkoutForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Order completed successfully!");
    localStorage.removeItem("cart");
    window.location.href = "home.html";
  });
}
