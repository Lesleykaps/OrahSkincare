let cartCount = localStorage.getItem('cartCount') ? parseInt(localStorage.getItem('cartCount')) : 0;
const cartCounter = document.getElementById('cart-counter');
const mobileCartCounter = document.getElementById('mobile-cart-counter');
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const backToTopBtn = document.getElementById("backToTopBtn");

function updateCartDisplay() {
  cartCounter.textContent = cartCount;
  if (mobileCartCounter) mobileCartCounter.textContent = cartCount;
}

updateCartDisplay();

addToCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    cartCount++;
    localStorage.setItem('cartCount', cartCount);
    updateCartDisplay();
    alert("Product added to cart!");
  });
});

// 🟢 Correct placement for mobile menu toggle
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuToggle && mobileMenu) {
  mobileMenuToggle.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.toggle('hidden');
    mobileMenuToggle.setAttribute('aria-expanded', !isHidden);
  });
}

// ✅ Correct placement for "Back to Top" behavior
window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backToTopBtn.classList.remove("hidden");
  } else {
    backToTopBtn.classList.add("hidden");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function toggleAccordion(header) {
    const content = header.nextElementSibling;
    const isOpen = !content.classList.contains("hidden");

    document.querySelectorAll("section div > div > div").forEach((section) => {
      const body = section.querySelector("div");
      const icon = section.querySelector("span");
      if (body && icon) {
        body.classList.add("hidden");
        icon.textContent = "＋";
      }
    });

    if (!isOpen) {
      content.classList.remove("hidden");
      header.querySelector("span").textContent = "✕";
    }
  }