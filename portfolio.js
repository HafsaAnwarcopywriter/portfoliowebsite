document.addEventListener("DOMContentLoaded", function () {
  var slider = document.querySelector(".testimonial-slider");
  if (!slider) return;

  var slidesEl = slider.querySelector(".slides");
  var slides = slidesEl ? slidesEl.querySelectorAll(".slide") : null;
  var prevBtn = slider.querySelector(".arrow.prev");
  var nextBtn = slider.querySelector(".arrow.next");

  if (!slidesEl || !slides || slides.length === 0 || !prevBtn || !nextBtn)
    return;

  var index = 0;

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    slidesEl.style.transform = "translateX(-" + index * 100 + "%)";
  }

  prevBtn.addEventListener("click", function () {
    goTo(index - 1);
  });

  nextBtn.addEventListener("click", function () {
    goTo(index + 1);
  });

  goTo(0);
});
