// MELT website interactions
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

// Product filters: show only cards matching the selected category.
const filterButtons = document.querySelectorAll(".filter");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    productCards.forEach((card) => {
      const matches = selectedCategory === "all" ||
        card.dataset.category === selectedCategory;
      card.hidden = !matches;
    });
  });
});

// EDIT THESE TWO VALUES BEFORE PUBLISHING THE WEBSITE.
const WHATSAPP_NUMBER = "91XXXXXXXXXX"; // Country code + number, digits only.
const BUSINESS_CITY = "[YOUR CITY]";

document.querySelector("#delivery-city").textContent = `Within ${BUSINESS_CITY}`;
const whatsappLink = document.querySelector("#whatsapp-link");

if (WHATSAPP_NUMBER !== "91XXXXXXXXXX") {
  const message = encodeURIComponent("Hi MELT! I'd like to enquire about placing an order.");
  whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
} else {
  whatsappLink.href = "https://wa.me/";
  whatsappLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Please add MELT's WhatsApp number in script.js first.");
  });
}

document.querySelector("#year").textContent = new Date().getFullYear();
