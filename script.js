let careIndex = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    dots[i].classList.remove("active");
  });
  slides[index].classList.add("active");
  dots[index].classList.add("active");
}
function nextSlide() {
  careIndex = (careIndex + 1) % slides.length;
  showSlide(careIndex);
}
function prevSlide() {
  careIndex = (careIndex - 1 + slides.length) % slides.length;
  showSlide(careIndex);
}

function currentSlid(index) {
  careIndex = index;
  showSlide(careIndex);
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => currentSlid(index));
});

setInterval(function () {
  nextSlide();
}, 5000);
