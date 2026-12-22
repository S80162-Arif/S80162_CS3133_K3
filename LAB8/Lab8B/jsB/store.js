// Cart data: each entry is { name, price, qty }
const cart = [];

const cartCount = document.getElementById("cartCount");
const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const toastText = document.getElementById("toastText");
const cartToast = bootstrap.Toast.getOrCreateInstance(document.getElementById("cartToast"));

// Redraw the badge, the item list and the total
function renderCart() {
  let count = 0;
  let total = 0;
  cartList.textContent = "";

  cart.forEach(function (item) {
    count += item.qty;
    total += item.price * item.qty;

    const row = document.createElement("li");
    row.className = "list-group-item d-flex justify-content-between";

    const label = document.createElement("span");
    label.textContent = item.name + " x " + item.qty;

    const amount = document.createElement("span");
    amount.textContent = "RM " + (item.price * item.qty).toFixed(2);

    row.append(label, amount);
    cartList.appendChild(row);
  });

  if (cart.length === 0) {
    const empty = document.createElement("li");
    empty.className = "list-group-item text-secondary";
    empty.textContent = "Your cart is empty.";
    cartList.appendChild(empty);
  }

  cartCount.textContent = count;
  cartTotal.textContent = total.toFixed(2);
}

// Add to Cart buttons: update the cart and show a toast
document.querySelectorAll(".add-to-cart").forEach(function (button) {
  button.addEventListener("click", function () {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    const found = cart.find(function (item) { return item.name === name; });

    if (found) {
      found.qty += 1;
    } else {
      cart.push({ name: name, price: price, qty: 1 });
    }

    renderCart();
    toastText.textContent = name + " added to cart.";
    cartToast.show();
  });
});

// Highlight the nav link of the section on screen
const navLinks = document.querySelectorAll(".site-nav .nav-link");

function highlightLink() {
  let current = "home";

  ["products", "contact"].forEach(function (id) {
    if (document.getElementById(id).getBoundingClientRect().top <= 120) {
      current = id;
    }
  });

  // The last section may be too short to reach the top
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
    current = "contact";
  }

  navLinks.forEach(function (link) {
    const isActive = link.getAttribute("href") === "#" + current;
    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", highlightLink);

// Close the mobile menu after a link is tapped
const menu = document.getElementById("menu");
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Contact form validation
const form = document.getElementById("contactForm");
const success = document.getElementById("formSuccess");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (form.checkValidity()) {
    success.classList.remove("d-none");
    form.reset();
    form.classList.remove("was-validated");
  } else {
    success.classList.add("d-none");
    form.classList.add("was-validated");
  }
});

renderCart();