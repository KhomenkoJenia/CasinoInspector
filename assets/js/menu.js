document.addEventListener("DOMContentLoaded", () => {
  const navToggler = document.querySelector(".nav-toggler");
  const navMenu = document.querySelector(".menu__list");

  const menuClose = document.querySelector(".menu__close");

  function openMenu() {
    navMenu.classList.add("open");
  }

  function closeMenu() {
    navMenu.classList.remove("open");
  }

  navToggler.addEventListener("click", () => {
    const isOpen = navMenu.classList.contains("open");
    isOpen ? closeMenu() : openMenu();
  });

  menuClose?.addEventListener("click", closeMenu);

  document.querySelectorAll(".menu-scroll").forEach((link) => {
    link.addEventListener("click", () => {
      menuClose?.click();
    });
  });
});
