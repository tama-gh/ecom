// Load cart from LocalStorage or start empty
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Calculate total from cart
let totalPrice = cart.reduce((sum, item) => sum + Number(item.price), 0);

// DOM elements
const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total-price");

// Add item to cart
function addToCart(name, price) {
    price = Number(price); // ensure number

    cart.push({ name, price });
    totalPrice += price;

    saveCart();
    renderCart();
}

// Save cart to LocalStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Render cart on screen
function renderCart() {
    cartItems.innerHTML = "";

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - $${item.price}`;
        cartItems.appendChild(li);
    });

    totalDisplay.textContent = totalPrice;
}

function clearCart() {
    if (!cart.length) return;

    if (confirm("Are you sure you want to clear your cart?")) {
        cart = [];
        totalPrice = 0;
        localStorage.removeItem("cart");
        renderCart();
    }
}


// Open checkout form
function openCheckout() {
    document.getElementById("checkout").classList.remove("hidden");
}

// Handle checkout submission
document.getElementById("checkout-form").addEventListener("submit", function (e) {
    e.preventDefault();

    alert("Order placed successfully! 💄 Thank you for shopping with SHENNEL Beauty.");

    // Clear cart
    cart = [];
    totalPrice = 0;
    localStorage.removeItem("cart");

    renderCart();
    document.getElementById("checkout").classList.add("hidden");
});

// Initial render when page loads
renderCart();
