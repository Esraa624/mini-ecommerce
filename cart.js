
  const cartItems = document.getElementById("cartItems");
  const totalPriceElement = document.getElementById("totalPrice");

  function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach((product, index) => {
      total += product.price;
      cartItems.innerHTML += `
        <div class="col-12 col-sm-6 col-lg-4">
          <div class="card shadow-sm h-100">
            <img src="${product.image}" class="card-img-top" alt="${product.name}">
            <div class="card-body">
              <h5 class="card-title">${product.name}</h5>
              <p class="card-text text-muted">$${product.price}</p>
              <button class="btn btn-danger w-100" onclick="removeFromCart(${index})">Remove</button>
            </div>
          </div>
        </div>
      `;
    });

    totalPriceElement.textContent = total.toFixed(2);
  }

  function removeFromCart(index) {
    Swal.fire({
      title: "Are you sure?",
      text: "Remove this product from cart?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, remove it",
      cancelButtonText: "Cancel"
    }).then((result) => {
      if (result.isConfirmed) {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        displayCart();
      }
    });
  }

  displayCart();
