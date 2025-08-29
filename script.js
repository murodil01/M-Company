document.addEventListener("DOMContentLoaded", function () {
  // ===== Sidebar =====
  const menuBtn = document.getElementById("menuBtn");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  const closeBtn = document.getElementById("closeBtn");
  const header = document.querySelector("header");

  if (menuBtn && sidebar && overlay) {
    menuBtn.addEventListener("click", () => {
      sidebar.classList.add("active");
      overlay.classList.add("active");
    });
  }

  if (closeBtn && sidebar && overlay) {
    closeBtn.addEventListener("click", () => {
      sidebar.classList.remove("active");
      overlay.classList.remove("active");
    });
  }

  if (overlay && sidebar) {
    overlay.addEventListener("click", () => {
      sidebar.classList.remove("active");
      overlay.classList.remove("active");
    });
  }

  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });
  }
});

const customSelect = document.querySelector(".custom-select");

if (customSelect) {
  const selected = customSelect.querySelector(".selected");
  const options = customSelect.querySelectorAll(".select-options li");

  selected.addEventListener("click", () => {
    customSelect.classList.toggle("open");
  });

  options.forEach((option) => {
    option.addEventListener("click", () => {
      selected.textContent = option.textContent;
      customSelect.classList.remove("open");
    });
  });

  // Tashqariga bosilsa yopish
  document.addEventListener("click", (e) => {
    if (!customSelect.contains(e.target)) {
      customSelect.classList.remove("open");
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const cardsWrapper = document.querySelector(".cards-wrapper");
  const cards = document.querySelectorAll(".card__item");
  const progressSteps = document.querySelectorAll(".progress-step");
  const progressLine = document.querySelector(".progress-line");
  const prevBttn = document.querySelector(".prev-bttn");
  const nextBttn = document.querySelector(".next-bttn");

  if (!cardsWrapper || cards.length === 0) return;

  let currentIndex = 0;
  let cardsPerView = 3;
  const totalCards = cards.length;

  function updateSlider() {
    const cardWidth = cards[0].offsetWidth;
    let translateXValue = -currentIndex * cardWidth;

    if (cardsPerView === 1) {
      const containerWidth =
        document.querySelector(".cards-container").offsetWidth;
      const cardOffset = (containerWidth - cardWidth) / 2;
      translateXValue = -currentIndex * cardWidth + cardOffset;
    }

    // Chegarani aniqlash
    const maxTranslate = -(totalCards - cardsPerView) * cardWidth;
    if (translateXValue < maxTranslate) translateXValue = maxTranslate;
    if (translateXValue > 0) translateXValue = 0;

    cardsWrapper.style.transform = `translateX(${translateXValue}px)`;

    // Progress bar
    if (progressSteps.length > 0) {
      progressSteps.forEach((step, i) => {
        step.classList.remove("active", "passed");
        if (i < currentIndex) step.classList.add("passed");
        if (i >= currentIndex && i < currentIndex + cardsPerView)
          step.classList.add("active");
      });

      const container =
        document.querySelector(".progress") || progressLine.parentElement;
      const containerRect = container.getBoundingClientRect();
      const idx = Math.min(currentIndex, progressSteps.length - 1);
      const marker = progressSteps[idx];
      const markerRect = marker.getBoundingClientRect();
      const markerCenter = markerRect.left + markerRect.width / 2;
      let percent =
        ((markerCenter - containerRect.left) / containerRect.width) * 100;
      percent = Math.max(0, Math.min(100, percent));
      progressLine.style.setProperty("--progress-width", `${percent}%`);
    }
  }

  function nextSlide() {
    if (currentIndex < totalCards - 1) currentIndex++;
    else currentIndex = 0;
    updateSlider();
  }

  function prevSlide() {
    if (currentIndex > 0) currentIndex--;
    else currentIndex = totalCards - 1;
    updateSlider();
  }

  nextBttn?.addEventListener("click", nextSlide);
  prevBttn?.addEventListener("click", prevSlide);

  progressSteps.forEach((step, index) => {
    step.addEventListener("click", () => {
      currentIndex = index;
      updateSlider();
    });
  });

  let autoSlide = setInterval(nextSlide, 5000);
  const sliderContainer = document.querySelector(".cards-container");
  sliderContainer?.addEventListener("mouseenter", () =>
    clearInterval(autoSlide)
  );
  sliderContainer?.addEventListener("mouseleave", () => {
    autoSlide = setInterval(nextSlide, 5000);
  });

  function handleResize() {
    if (window.innerWidth < 768) cardsPerView = 1;
    else if (window.innerWidth < 992) cardsPerView = 2;
    else cardsPerView = 3;

    updateSlider();
  }

  window.addEventListener("resize", handleResize);
  handleResize();
  updateSlider();
});

document.addEventListener("DOMContentLoaded", function () {
  const sliderWrapper = document.querySelector(".slider__wrapper");
  const slides = document.querySelectorAll(".slider-card");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  // Agar slider mavjud bo'lsa, ishlatamiz
  if (sliderWrapper && slides.length > 0) {
    let currentSlide = 0;
    const slideCount = slides.length;

    // Slider navigatsiyasi
    function goToSlide(index) {
      if (index < 0) index = slideCount - 1;
      if (index >= slideCount) index = 0;

      sliderWrapper.style.transform = `translateX(-${index * 100}%)`;
      currentSlide = index;
    }

    // Tugmalarga hodisa qo'shish
    if (prevBtn && nextBtn) {
      prevBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
      nextBtn.addEventListener("click", () => goToSlide(currentSlide + 1));
    }

    // Avtomatik aylanish (ixtiyoriy)
    let autoSlide = setInterval(() => goToSlide(currentSlide + 1), 5000);

    // Slider ustida sichqoncha bo'lsa, avtomatik aylanishni to'xtatish
    const sliderContainer = document.querySelector(".slider-container");
    if (sliderContainer) {
      sliderContainer.addEventListener("mouseenter", () =>
        clearInterval(autoSlide)
      );
      sliderContainer.addEventListener("mouseleave", () => {
        autoSlide = setInterval(() => goToSlide(currentSlide + 1), 5000);
      });

      // Touch events for mobile swipe
      let startX = 0;
      let endX = 0;

      sliderWrapper.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
      });

      sliderWrapper.addEventListener("touchend", (e) => {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
      });

      function handleSwipe() {
        const threshold = 50; // Minimal siljish masofasi

        if (startX - endX > threshold) {
          // Chapga siljitish - keyingi slide
          goToSlide(currentSlide + 1);
        } else if (endX - startX > threshold) {
          // O'nga siljitish - oldingi slide
          goToSlide(currentSlide - 1);
        }
      }
    }
  }
});
