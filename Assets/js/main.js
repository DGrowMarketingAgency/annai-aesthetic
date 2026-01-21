/* ================= HERO CONTENT CHANGE ================= */

const heroData = [
  {
    subtitle: "For Your Best Skincare",
    title: "Revolutionize More <span>Beauty</span> And Your Skincare Norms",
    img: "./Assets/images/hero-img.png",
  },
  {
    subtitle: "Welcome to Annai Aesthetics",
    title: "Discover Your <br/> <span>Glow Rising Skincare</span> Secrets",
    img: "./Assets/images/hero-img-2.png",
  },
];

let heroIndex = 0;

const subtitle = document.querySelector(".subtitle");
const title = document.querySelector(".title");
const heroImg = document.querySelector(".hero-img img");
const heroBtn = document.querySelector(".hero-btn");

function changeHero() {
  if (!subtitle || !title || !heroImg || !heroBtn) return;

  subtitle.classList.add("fade-out");
  title.classList.add("fade-out");
  heroImg.classList.add("fade-out");
  heroBtn.classList.add("fade-out");

  setTimeout(() => {
    heroIndex = (heroIndex + 1) % heroData.length;

    subtitle.innerHTML = `<img src="./Assets/images/i-c-1.png" /> ${heroData[heroIndex].subtitle}`;
    title.innerHTML = heroData[heroIndex].title;
    heroImg.src = heroData[heroIndex].img;

    subtitle.classList.remove("fade-out");
    title.classList.remove("fade-out");
    heroImg.classList.remove("fade-out");
    heroBtn.classList.remove("fade-out");
  }, 900);
}

setInterval(changeHero, 8000);

/* ================= ABOUT SECTION SCROLL ================= */

const aboutSection = document.querySelector(".about-section");

if (aboutSection) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      aboutSection.classList.toggle("active", entry.isIntersecting);
    },
    { threshold: 0.35, rootMargin: "0px 0px -80px 0px" },
  );

  observer.observe(aboutSection);
}

/* ================= TEAM SLIDER + FREE HAND DRAG ================= */

const track = document.querySelector(".team-track");
const cards = document.querySelectorAll(".team-card");

if (track && cards.length) {
  let sliderIndex = 0;
  let sliderInterval;
  let cardWidth = 0;
  const gap = 30;

  function calculateWidth() {
    cardWidth = cards[0].offsetWidth + gap;
    track.style.transform = `translateX(-${sliderIndex * cardWidth}px)`;
  }

  function slideNext() {
    sliderIndex++;
    const maxIndex = cards.length / 2;

    if (sliderIndex > maxIndex) {
      track.style.transition = "none";
      sliderIndex = 1;
      track.style.transform = "translateX(0)";

      requestAnimationFrame(() => {
        track.style.transition = "transform 0.8s ease";
        track.style.transform = `translateX(-${sliderIndex * cardWidth}px)`;
      });
    } else {
      track.style.transform = `translateX(-${sliderIndex * cardWidth}px)`;
    }
  }

  function startSlider() {
    clearInterval(sliderInterval);
    sliderInterval = setInterval(slideNext, 4000);
  }

  function stopSlider() {
    clearInterval(sliderInterval);
  }

  window.addEventListener("load", () => {
    calculateWidth();
    startSlider();
  });

  window.addEventListener("resize", calculateWidth);

  track.addEventListener("mouseenter", stopSlider);
  track.addEventListener("mouseleave", startSlider);

  /* ===== FREE HAND DRAG ===== */

  let isDragging = false;
  let startX = 0;
  let currentTranslate = 0;
  let prevTranslate = 0;
  let animationID;

  function getTranslateX() {
    const style = window.getComputedStyle(track);
    const matrix = new WebKitCSSMatrix(style.transform);
    return matrix.m41;
  }

  function dragStart(e) {
    isDragging = true;
    startX = e.type.includes("mouse") ? e.pageX : e.touches[0].clientX;
    prevTranslate = getTranslateX();
    stopSlider();
    track.style.transition = "none";
    animationID = requestAnimationFrame(dragAnimation);
  }

  function dragMove(e) {
    if (!isDragging) return;
    const currentX = e.type.includes("mouse") ? e.pageX : e.touches[0].clientX;
    currentTranslate = prevTranslate + (currentX - startX);
  }

  function dragEnd() {
    isDragging = false;
    cancelAnimationFrame(animationID);

    const movedBy = currentTranslate - prevTranslate;

    if (movedBy < -80) sliderIndex++;
    if (movedBy > 80) sliderIndex--;

    const maxIndex = cards.length / 2;
    sliderIndex = Math.max(0, Math.min(sliderIndex, maxIndex));

    track.style.transition = "transform 0.6s ease";
    track.style.transform = `translateX(-${sliderIndex * cardWidth}px)`;

    startSlider();
  }

  function dragAnimation() {
    if (isDragging) {
      track.style.transform = `translateX(${currentTranslate}px)`;
      requestAnimationFrame(dragAnimation);
    }
  }

  track.addEventListener("mousedown", dragStart);
  window.addEventListener("mousemove", dragMove);
  window.addEventListener("mouseup", dragEnd);

  track.addEventListener("touchstart", dragStart, { passive: true });
  track.addEventListener("touchmove", dragMove, { passive: true });
  track.addEventListener("touchend", dragEnd);
}
const staticSection = document.querySelector(".static-section");
const staticNumbers = document.querySelectorAll(".static-number");

let counted = false;

/* Number Counter */
function startCount() {
  staticNumbers.forEach((num) => {
    const target = +num.dataset.target;
    const suffix = num.dataset.suffix || "";
    let count = 0;
    const speed = target / 80;

    const update = () => {
      count += speed;
      if (count < target) {
        num.textContent = Math.floor(count) + suffix;
        requestAnimationFrame(update);
      } else {
        num.textContent = target + suffix;
      }
    };
    update();
  });
}

/* Intersection Observer */
const observer = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting) {
      staticSection.classList.add("active");

      if (!counted) {
        startCount();
        counted = true;
      }
    } else {
      staticSection.classList.remove("active");
      counted = false;

      staticNumbers.forEach((num) => {
        num.textContent = "0" + (num.dataset.suffix || "");
      });
    }
  },
  {
    threshold: 0.4,
  },
);

observer.observe(staticSection);
const appointmentSection = document.querySelector(".appointment-section");

const appointmentObserver = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting) {
      appointmentSection.classList.add("active");
    } else {
      appointmentSection.classList.remove("active");
    }
  },
  { threshold: 0.35 },
);

appointmentObserver.observe(appointmentSection);

const footer = document.querySelector(".footer-section");

const footerObserver = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting) {
      footer.classList.add("active");
    } else {
      footer.classList.remove("active");
    }
  },
  { threshold: 0.2 },
);

footerObserver.observe(footer);

document.addEventListener("DOMContentLoaded", () => {
  const contactpageSection = document.querySelector(".contactpage-section");
  if (!contactpageSection) return;

  new IntersectionObserver(
    ([entry]) => {
      contactpageSection.classList.toggle(
        "contactpage-active",
        entry.isIntersecting,
      );
    },
    { threshold: 0.35 },
  ).observe(contactpageSection);
});
