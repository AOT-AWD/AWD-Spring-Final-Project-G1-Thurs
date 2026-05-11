const categories = [
  "beauty",
  "fragrances",
  "mens-shirts",
  "mens-shoes",
  "mens-watches",
  "skin-care",
  "sunglasses",
  "tops",
  "womens-bags",
  "womens-dresses",
  "womens-jewellery",
  "womens-shoes",
  "womens-watches",
];

const fetchProducts = async () => {
  try {
    const productsContainer = document.querySelector("#products-container");
    const fragrancesContainer = document.querySelector("#fragrances-container");

    const res = await fetch("https://dummyjson.com/products?limit=100");
    const data = await res.json();
    const products = data.products.filter((p) =>
      categories.includes(p.category),
    );

    if (productsContainer) {
      const mainProducts = products
        .filter((p) => p.category !== "fragrances")
        .slice(0, 12);
      renderMainProducts(mainProducts);
    }

    if (fragrancesContainer) {
      const fragrances = products
        .filter((p) => p.category === "fragrances")
        .slice(0, 8);
      renderFragrances(fragrances);
    }
  } catch (error) {
    console.log(error);
  }
};

const productsContainer = document.querySelector("#products-container");
const fragrancesContainer = document.querySelector("#fragrances-container");

if (productsContainer || fragrancesContainer) {
  fetchProducts();
}

function renderMainProducts(products) {
  const productsContainer = document.querySelector("#products-container");
  if (!productsContainer) return;
  productsContainer.innerHTML = products
    .map(
      (product) => `
        <div class="col-md-3">
          <div class="product-card">
            <img src="${product.thumbnail}" alt="${product.title}">
            <h3>${product.title}</h3>
            <div class="price">$${product.price.toFixed(2)}</div>
            <div class="rating">⭐ ${product.rating}</div>
            <p class="description">${product.description.substring(0, 60)}...</p>
            <button class="btn-add add-to-cart" data-id="${product.id}">Add to Cart</button>
          </div>
        </div>
      `,
    )
    .join("");
}

function renderFragrances(products) {
  const fragrancesContainer = document.querySelector("#fragrances-container");
  if (!fragrancesContainer) return;
  fragrancesContainer.innerHTML = products
    .map(
      (product) => `
        <div class="product-card">
          <img src="${product.thumbnail}" alt="${product.title}">
          <h3>${product.title}</h3>
          <div class="price">$${product.price.toFixed(2)}</div>
          <div class="rating">⭐ ${product.rating}</div>
          <p class="description">${product.description.substring(0, 60)}...</p>
          <button class="btn-add add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
      `,
    )
    .join("");
}

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("add-to-cart")) {
    const productId = e.target.getAttribute("data-id");
    addToCart(productId);
  }
});

async function addToCart(productId) {
  try {
    const res = await fetch(`https://dummyjson.com/products/${productId}`);
    const product = await res.json();

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`${product.title} added to cart!`);
  } catch (error) {
    console.log(error);
  }
}
