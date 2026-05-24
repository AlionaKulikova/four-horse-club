document.addEventListener("DOMContentLoaded", function () {
  const CARD_WIDTH = 335;
  const PADDING_SLIDER = 20;
  const MAX_COUNT_STEP = 4;
  const SLIDE_WIDTH = CARD_WIDTH + PADDING_SLIDER;

  const track = document.getElementById("track-stages");
  const stagesContainer = document.getElementById("stages-btn");
  const prevBtn = stagesContainer.querySelector(".carousel-btn.prev");
  const nextABtn = stagesContainer.querySelector(".carousel-btn.next");
  const ellipses = document.querySelectorAll(".switch__ellipse");

  let currentSlide = 0;

  function updateButtons() {
    prevBtn.disabled = currentSlide === 0;
    nextABtn.disabled = currentSlide === MAX_COUNT_STEP;
  }

  nextABtn.addEventListener("click", function () {
    if (currentSlide < MAX_COUNT_STEP) {
      ellipses[currentSlide].classList.remove("switch__ellipse_active");
      currentSlide++;
      track.style.transform = `translateX(-${currentSlide * SLIDE_WIDTH}px)`;
      track.style.transition = `0.5s`;
      ellipses[currentSlide].classList.add("switch__ellipse_active");
      updateButtons();
    }
  });

  prevBtn.addEventListener("click", function () {
    if (currentSlide > 0) {
      ellipses[currentSlide].classList.remove("switch__ellipse_active");
      currentSlide--;
      track.style.transform = `translateX(-${currentSlide * SLIDE_WIDTH}px)`;
      track.style.transition = `0.5s`;
      ellipses[currentSlide].classList.add("switch__ellipse_active");
      updateButtons();
    }
  });

  updateButtons();
});
