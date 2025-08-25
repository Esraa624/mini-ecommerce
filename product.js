
const defaultProducts = [
  { name: "Men's Fashon", price: 1200, image: "images/im1.jpeg" },
  { name: "Men's Fashon", price: 200, image: "images/im2.jpeg" },
  { name: "Men's Fashon", price: 300, image: "images/im4.jpeg" },
  { name: "Men's Fashon", price: 500, image: "images/im7.jpeg" },
  { name: "Men's Fashon", price: 600, image: "images/im13.jpeg" },
  { name: "Men's Fashon", price: 700, image: "images/im6.jpeg" },
  { name: "Electronics", price: 800, image: "images/he1.jpeg" },
  { name: "Electronics", price: 1200, image: "images/he2.jpeg" },
  { name: "Electronics", price: 2000, image: "images/he3.jpeg" },
  { name: "woman's Fashon", price: 900, image: "images/im10.jpeg" },
  { name: "woman's Fashon", price: 200, image: "images/im11.jpeg" },
  { name: "woman's Fashon", price: 800, image: "images/im12.jpeg" }
];


let products = [...defaultProducts, ...(JSON.parse(localStorage.getItem("extraProducts")) || [])];

const productList = document.getElementById("productList");
const searchInput = document.getElementById("productSearch");

function displayProducts(items) {
  productList.innerHTML = "";
  items.forEach((product, index) => {
    productList.innerHTML += `
      <div class="col-12 col-sm-6 col-lg-4">
        <div class="card shadow-sm h-100">
          <img src="${product.image}" class="card-img-top" alt="${product.name}">
          <div class="card-body">
            <h5 class="card-title">${product.name}</h5>
            <p class="card-text text-muted">$${product.price}</p>
            <button class="btn btn-success mb-2 w-100" onclick="addToCart(${index})">Add to Cart</button>
            <button class="btn btn-danger w-100" onclick="confirmRemove(${index})">Remove</button>
          </div>
        </div>
      </div>
    `;
  });
}

displayProducts(products);

searchInput.addEventListener("input", () => {
  const searchValue = searchInput.value.toLowerCase();
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchValue)
  );
  displayProducts(filteredProducts);
});

function addToCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(products[index]);
  localStorage.setItem("cart", JSON.stringify(cart));
  Swal.fire({
    icon: 'success',
    title: 'Added to Cart!',
    showConfirmButton: false,
    timer: 1500
  });
}

function confirmRemove(index) {
  Swal.fire({
    title: 'Are you sure?',
    text: "This will remove the product.",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, remove it!'
  }).then((result) => {
    if (result.isConfirmed) {
      products.splice(index, 1);
      
      const updatedExtra = products.slice(defaultProducts.length);
      localStorage.setItem("extraProducts", JSON.stringify(updatedExtra));
      displayProducts(products);
      Swal.fire('Removed!', 'Product has been removed.', 'success');
    }
  });
}


window.addNewProduct = function(newProduct) {
  products.push(newProduct);

  
  const extraProducts = JSON.parse(localStorage.getItem("extraProducts")) || [];
  extraProducts.push(newProduct);
  localStorage.setItem("extraProducts", JSON.stringify(extraProducts));

  displayProducts(products);
};