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

const fetchRandomPicks = async function () {
  try {
    const res = await fetch("https://dummyjson.com/products?limit=100");
    const data = await res.json();

    const filteredProducts = data.products.filter(function (p) {
      return categories.includes(p.category);
    });

    const selected = [];

    while (selected.length < 3) {
      const randomItem =
        filteredProducts[Math.floor(Math.random() * filteredProducts.length)];
      if (!selected.includes(randomItem)) {
        selected.push(randomItem);
      }
    }

    renderPicks(selected);
  } catch (error) {
    console.log(error);
  }
};

function renderPicks(products) {
  const container = document.querySelector("#random-picks-container");
  if (!container) return;

  container.innerHTML = products
    .map(function (product) {
      return `
        <div class="col-md-4">
          <div class="product-card">
            <img src="${product.thumbnail}" alt="${product.title}">
            <h3>${product.title}</h3>
            <div class="price">$${product.price.toFixed(2)}</div>
            <div class="rating">⭐ ${product.rating}</div>
            <p class="description">${product.description.substring(0, 80)}...</p>
            <button class="btn-add add-to-cart" data-id="${product.id}">Add to Cart</button>
          </div>
        </div>
      `;
    })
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
    const existingItem = cart.find(function (item) {
      return item.id === product.id;
    });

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
    alert(product.title + " added to cart!");
  } catch (error) {
    console.log(error);
  }
}

fetchRandomPicks();
