document.addEventListener("DOMContentLoaded", () => {

  // ================= LOADER (SAFE) =================
  const loader = document.getElementById("loader");

  if (loader) {
    setTimeout(() => {
      loader.style.opacity = "0";

      setTimeout(() => {
        loader.style.display = "none";
      }, 800);

    }, 2000);
  }

  // ================= NAVBAR SCROLL =================
  const header = document.getElementById("header");

  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("active", window.scrollY > 50);
    });
  }

  // ================= SMOOTH SCROLL =================
  const links = document.querySelectorAll("nav a");

  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      const targetID = link.getAttribute("href");
      const target = document.querySelector(targetID);

      if (!target) return;

      const offset = header ? header.offsetHeight : 70;

      window.scrollTo({
        top: target.offsetTop - offset,
        behavior: "smooth"
      });
    });
  });

});// ================= LOGO CLICK = RELOAD PAGE =================
document.addEventListener("DOMContentLoaded", () => {
  const logo = document.getElementById("logoBtn");

  if (logo) {
    logo.addEventListener("click", () => {
      location.reload(); // ini yang bikin intro muncul lagi
    });
  }
});let lastScrollY = window.scrollY;
const header = document.getElementById("header");

window.addEventListener("scroll", () => {

  const current = window.scrollY;

  if (current > lastScrollY && current > 80) {
    header.classList.add("hide");
  } else {
    header.classList.remove("hide");
  }

  lastScrollY = current;
});const carousel = document.getElementById("carousel");
const rightBtn = document.getElementById("rightBtn");
const leftBtn = document.getElementById("leftBtn");

rightBtn.addEventListener("click", () => {
  carousel.scrollBy({
    left: 300,
    behavior: "smooth"
  });
});

leftBtn.addEventListener("click", () => {
  carousel.scrollBy({
    left: -300,
    behavior: "smooth"
  });
});