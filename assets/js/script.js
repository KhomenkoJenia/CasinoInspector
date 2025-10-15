function showPopup() {
  $(".popup-wrapper").fadeIn(300);
  $("#popup").fadeIn(300);
  $("body").addClass("no-scroll");
}

function hidePopup() {
  $("#popup").fadeOut(300);
  $(".popup-wrapper").fadeOut(300);
  $("body").removeClass("no-scroll");
}
$(document).ready(function () {
  $(".open-popup").on("click", function () {
    showPopup();
  });

  $(".close-popup").on("click", function () {
    hidePopup();
  });

  $(".popup-wrapper").on("click", function () {
    hidePopup();
  });
});

window.addEventListener("load", function () {
  const loader = document.getElementById("preloader");
  loader.style.opacity = "0";
  setTimeout(() => {
    loader.style.display = "none";
  }, 500);
});

(function () {
  const scroller = document.getElementById("tableScroll");
  const prevBtn = document.querySelector(".scroll-btn.prev");
  const nextBtn = document.querySelector(".scroll-btn.next");

  function step() {
    return Math.max(120, Math.floor(scroller.clientWidth * 0.8));
  }

  function clampButtons() {
    const max = scroller.scrollWidth - scroller.clientWidth;

    prevBtn.disabled = scroller.scrollLeft <= 2;
    nextBtn.disabled = scroller.scrollLeft >= max - 2;
  }

  nextBtn.addEventListener("click", () => {
    scroller.scrollBy({ left: step(), behavior: "smooth" });
  });
  prevBtn.addEventListener("click", () => {
    scroller.scrollBy({ left: -step(), behavior: "smooth" });
  });

  scroller.addEventListener("scroll", clampButtons, { passive: true });
  window.addEventListener("resize", clampButtons);

  clampButtons();
})();
