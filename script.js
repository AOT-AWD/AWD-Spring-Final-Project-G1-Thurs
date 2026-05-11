const allProducts = [];

async function fetchProductsByCategory(category) {
  try {
    const response = await fetch(
      "https://dummyjson.com/products/category/" + category,
    );
    const data = await response.json();

    for (const item of data.products) {
      allProducts.push(item);
    }
    displayProducts();
  } catch (error) {
    console.log("Error fetching category:", error);
  }
}

function displayProducts() {
  const mainContainer =
    document.querySelector("#men-products") ||
    document.querySelector("#women-products");

  if (mainContainer) {
    let mainHtml = "";
    for (const item of allProducts) {
      mainHtml += `
        <div class="col-md-3">
          <div class="product-card">
            <img src="${item.thumbnail}" alt="${item.title}">
            <h3>${item.title}</h3>
            <div class="price">$${item.price.toFixed(2)}</div>
            <div class="rating">⭐ ${item.rating}</div>
            <p class="description">${item.description.substring(0, 60)}...</p>
            <button class="btn-add add-to-cart" data-id="${item.id}">Add to Cart</button>
          </div>
        </div>
      `;
    }
    mainContainer.innerHTML = mainHtml;
  }
}

function loadProducts() {
  if (document.querySelector("#women-products")) {
    fetchProductsByCategory("womens-dresses");
    fetchProductsByCategory("womens-bags");
    fetchProductsByCategory("beauty");
  } else if (document.querySelector("#men-products")) {
    fetchProductsByCategory("mens-shirts");
    fetchProductsByCategory("mens-shoes");
    fetchProductsByCategory("mens-watches");
  }
}

document.addEventListener("click", async function (event) {
  if (event.target.classList.contains("add-to-cart")) {
    const id = event.target.getAttribute("data-id");

    try {
      const res = await fetch("https://dummyjson.com/products/" + id);
      const product = await res.json();

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      let item = cart.find(function (x) {
        return x.id == product.id;
      });

      if (item) {
        item.quantity = item.quantity + 1;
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
      console.log("Error adding to cart:", error);
    }
  }
});

loadProducts();
