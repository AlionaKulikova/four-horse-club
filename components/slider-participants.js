const members = [
  { name: "Хозе-Рауль Капабланка", role: "Чемпион мира по шахматам" },
  { name: "Эммануил Ласкер", role: "Чемпион мира по шахматам" },
  { name: "Александр Алехин", role: "Чемпион мира по шахматам" },

  { name: "Арон Нимцович", role: "Чемпион мира по шахматам" },
  { name: "Рихард Рети", role: "Чемпион мира по шахматам" },
  { name: "Остап Бендер", role: "Гроссмейстер" },

  { name: "Арон Нимцович", role: "Чемпион мира по шахматам" },
  { name: "Рихард Рети", role: "Чемпион мира по шахматам" },
  { name: "Остап Бендер", role: "Гроссмейстер" },

  { name: "Хозе-Рауль Капабланка", role: "Чемпион мира по шахматам" },
  { name: "Эммануил Ласкер", role: "Чемпион мира по шахматам" },
  { name: "Александр Алехин", role: "Чемпион мира по шахматам" },
];

const cardsPerView = 3;
const totalCards = members.length;

const trackA = document.getElementById("track1");
const trackB = document.getElementById("track2");
const template = document.getElementById("participant-card");
const currentSpan = document.getElementById("current");
const totalSpan = document.getElementById("total");
const participantsContainer = document.getElementById("participants-btn");
const backBtn = participantsContainer.querySelector(".carousel-btn.prev");
const nextBtn = participantsContainer.querySelector(".carousel-btn.next");

backBtn.setAttribute("disabled", "");

const createTrack = (firsrContainer, secondContainer) => {
  members.forEach((member, index) => {
    const clone = template.content.cloneNode(true);
    const card = clone.querySelector(".participant-card");
    card.querySelector("h3").textContent = member.name;
    card.querySelector("p").textContent = member.role;
    if (index < members.length / 2) {
      firsrContainer.appendChild(clone);
    } else {
      secondContainer.appendChild(clone);
    }
  });
};

createTrack(trackA, trackB);

const carouselCard = document.querySelector(".participant-card");

const computedWidth = window.getComputedStyle(carouselCard).width;
const widthInPixels = parseInt(computedWidth, 10);
const TIME_DELAY_STEP = 4000;
let timer;
let version = "computer";
let cardWidth = widthInPixels;
let slideStep = cardWidth + 20;
let fullSlide = slideStep * 6;
let currentStep = 0;
const totalSteps = 6;
let offsetXA = 0;
let offsetXB = 0;
let moveStep = slideStep;

function checkWindowSize() {
  const currentWidth = window.innerWidth;

  if (currentWidth < 1240) {
    version = "mobile";
    cardWidth = 335;
    slideStep = cardWidth + 20;
    moveStep = slideStep;
  } else {
    version = "computer";
    cardWidth = 394;
    slideStep = cardWidth + 20;
    moveStep = slideStep;
  }
}

checkWindowSize();

window.addEventListener("resize", checkWindowSize);

function runStep(step) {
  timer = setTimeout(() => {
    switch (step) {
      case 0:
        backBtn.removeAttribute("disabled", "");
        nextBtn.removeAttribute("disabled", "");

        trackA.style.transform = `translateX(${-moveStep}px)`;
        offsetXA = -moveStep;
        trackB.style.transform = `translateX(${-moveStep}px)`;
        offsetXB = -moveStep;
        break;
      case 1:
        backBtn.removeAttribute("disabled", "");
        nextBtn.removeAttribute("disabled", "");

        trackB.style.zIndex = 1;
        trackB.style.opacity = 1;

        trackA.style.transform = `translateX(${-moveStep * 2}px)`;
        offsetXA = -moveStep * 2;
        trackB.style.transform = `translateX(${-moveStep * 2}px)`;
        offsetXB = -moveStep * 2;
        break;
      case 2:
        if (version === "mobile") {
          nextBtn.removeAttribute("disabled", "");
        } else {
          nextBtn.setAttribute("disabled", "");
        }
        backBtn.removeAttribute("disabled", "");

        trackA.style.transform = `translateX(${-moveStep * 3}px)`;
        offsetXA = -moveStep * 3;
        trackB.style.transform = `translateX(${-moveStep * 3}px)`;
        offsetXB = -moveStep * 3;
        break;
      case 3:
        backBtn.removeAttribute("disabled", "");
        nextBtn.removeAttribute("disabled", "");

        trackA.style.zIndex = 0;
        trackA.style.opacity = 0;

        trackA.style.transform = `translateX(${moveStep * 2}px)`;
        offsetXA = moveStep * 2;
        trackB.style.transform = `translateX(${-moveStep * 4}px)`;
        offsetXB = -moveStep * 4;
        break;
      case 4:
        if (version === "mobile") {
          nextBtn.setAttribute("disabled", "");
        } else {
          nextBtn.removeAttribute("disabled", "");
        }
        backBtn.removeAttribute("disabled", "");

        trackA.style.zIndex = 1;
        trackA.style.opacity = 1;

        trackA.style.transform = `translateX(${moveStep}px)`;
        offsetXA = moveStep;
        trackB.style.transform = `translateX(${-moveStep * 5}px)`;
        offsetXB = -moveStep * 5;
        break;
      case 5:
        backBtn.removeAttribute("disabled", "");
        nextBtn.removeAttribute("disabled", "");

        trackA.style.transform = `translateX(${0}px)`;
        offsetXA = 0;
        trackB.style.transform = `translateX(${-moveStep * 6}px)`;
        offsetXB = -moveStep * 6;
        break;
    }

    if (version === "computer") {
      currentSpan.textContent =
        currentStep < 3 ? 3 + currentStep + 1 : currentStep - 2;
    } else {
      currentSpan.textContent = currentStep === 5 ? 1 : currentStep + 2;
    }

    currentStep = (currentStep + 1) % totalSteps;

    if (currentStep === 0) {
      trackB.style.zIndex = 0;
      trackB.style.opacity = 0;
      backBtn.setAttribute("disabled", "");
    }

    if (currentStep === 3) {
      trackA.style.zIndex = 0;
      trackA.style.opacity = 0;
    }

    runStep(currentStep);
  }, TIME_DELAY_STEP);
}

runStep(currentStep);

backBtn.addEventListener("click", () => {
  clearTimeout(timer);
  backBtn.toggleAttribute("disabled", currentStep === 1);

  const disableNext = currentStep === 4 && version === "computer";
  nextBtn.toggleAttribute("disabled", disableNext);

  switch (currentStep) {
    case 4:
      trackA.style.transform = `translateX(${-moveStep}px)`;
      offsetXA = -moveStep;
      trackB.style.transform = `translateX(${offsetXB + moveStep}px)`;
      offsetXB += moveStep;
      break;
    case 3:
      trackA.style.transform = `translateX(${-moveStep * 2}px)`;
      offsetXA = -moveStep * 2;
      trackB.style.transform = `translateX(${offsetXB + moveStep}px)`;
      offsetXB += moveStep;
      break;
    default:
      trackA.style.transform = `translateX(${offsetXA + moveStep}px)`;
      offsetXA += moveStep;
      trackB.style.transform = `translateX(${offsetXB + moveStep}px)`;
      offsetXB += moveStep;
      break;
  }

  if (currentStep === 2 || currentStep === 3) {
    trackA.style.zIndex = 1;
    trackA.style.opacity = 1;
  }
  runStep(currentStep - 1);

  currentStep--;

  if (version === "computer") {
    currentSpan.textContent =
      currentStep === 0
        ? 3
        : currentStep === 1
          ? 4
          : currentStep === 2
            ? 5
            : currentStep === 3
              ? 6
              : 8;
  } else {
    currentSpan.textContent = currentStep + 1;
  }
});

nextBtn.addEventListener("click", () => {
  clearTimeout(timer);

  switch (currentStep) {
    case 0:
      backBtn.removeAttribute("disabled", "");
      nextBtn.removeAttribute("disabled", "");

      trackA.style.transform = `translateX(${-moveStep}px)`;
      offsetXA = -moveStep;
      trackB.style.transform = `translateX(${-moveStep}px)`;
      offsetXB = -moveStep;

      break;

    case 1:
      backBtn.removeAttribute("disabled", "");
      nextBtn.removeAttribute("disabled", "");
      trackB.style.zIndex = 1;
      trackB.style.opacity = 1;

      trackA.style.transform = `translateX(${-moveStep * 2}px)`;
      offsetXA = -moveStep * 2;
      trackB.style.transform = `translateX(${-moveStep * 2}px)`;
      offsetXB = -moveStep * 2;

      break;

    case 2:
      if (version === "mobile") {
        nextBtn.removeAttribute("disabled", "");
      } else {
        nextBtn.setAttribute("disabled", "");
      }
      backBtn.removeAttribute("disabled", "");

      trackA.style.transform = `translateX(${-moveStep * 3}px)`;
      offsetXA = -moveStep * 3;
      trackB.style.transform = `translateX(${-moveStep * 3}px)`;
      offsetXB = -moveStep * 3;

      break;

    case 3:
      backBtn.removeAttribute("disabled", "");
      nextBtn.removeAttribute("disabled", "");

      trackA.style.zIndex = 0;
      trackA.style.opacity = 0;

      trackA.style.transform = `translateX(${moveStep * 2}px)`;
      offsetXA = moveStep * 2;
      trackB.style.transform = `translateX(${-moveStep * 4}px)`;
      offsetXB = -moveStep * 4;

      break;

    case 4:
      if (version === "mobile") {
        nextBtn.setAttribute("disabled", "");
      } else {
        nextBtn.removeAttribute("disabled", "");
      }
      backBtn.removeAttribute("disabled", "");

      trackA.style.zIndex = 1;
      trackA.style.opacity = 1;

      trackA.style.transform = `translateX(${moveStep}px)`;
      offsetXA = moveStep;
      trackB.style.transform = `translateX(${-moveStep * 5}px)`;
      offsetXB = -moveStep * 5;

      break;

    case 5:
      backBtn.removeAttribute("disabled", "");
      nextBtn.removeAttribute("disabled", "");

      trackA.style.transform = `translateX(${0}px)`;
      offsetXA = 0;
      trackB.style.transform = `translateX(${-moveStep * 6}px)`;
      offsetXB = -moveStep * 6;

      break;
  }

  if (version === "computer") {
    currentSpan.textContent =
      currentStep < 3 ? 3 + currentStep + 1 : currentStep - 2;
  } else {
    currentSpan.textContent = currentStep === 5 ? 1 : currentStep + 2;
  }
  currentStep = (currentStep + 1) % totalSteps;

  if (currentStep === 0) {
    trackB.style.zIndex = 0;
    trackB.style.opacity = 0;
    backBtn.setAttribute("disabled", "");
  }

  if (currentStep === 3) {
    trackA.style.zIndex = 0;
    trackA.style.opacity = 0;
  }

  runStep(currentStep);
});
