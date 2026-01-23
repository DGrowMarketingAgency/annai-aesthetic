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

/* ================= ABOUT SECTION ================= */

const aboutSection = document.querySelector(".about-section");
if (aboutSection) {
  new IntersectionObserver(
    ([entry]) => {
      aboutSection.classList.toggle("active", entry.isIntersecting);
    },
    { threshold: 0.35, rootMargin: "0px 0px -80px 0px" },
  ).observe(aboutSection);
}

/* ================= TEAM SLIDER ================= */

const track = document.querySelector(".team-track");
const cards = document.querySelectorAll(".team-card");

if (track && cards.length) {
  let sliderIndex = 0;
  let sliderInterval;
  const gap = 30;
  const getCardWidth = () => cards[0].offsetWidth + gap;
  let cardWidth = getCardWidth();

  const updatePosition = () => {
    track.style.transform = `translateX(-${sliderIndex * cardWidth}px)`;
  };

  const slideNext = () => {
    sliderIndex++;
    const maxIndex = cards.length / 2;
    if (sliderIndex > maxIndex) sliderIndex = 0;
    updatePosition();
  };

  const startSlider = () => {
    sliderInterval = setInterval(slideNext, 4000);
  };

  const stopSlider = () => clearInterval(sliderInterval);

  window.addEventListener("resize", () => {
    cardWidth = cards[0].offsetWidth + gap;
    updatePosition();
  });
  // window.addEventListener("resize", () => {
  //   cardWidth = getCardWidth();
  //   updatePosition();
  // });

  startSlider();
  track.addEventListener("mouseenter", stopSlider);
  track.addEventListener("mouseleave", startSlider);
}

/* ================= STATIC COUNTER ================= */

const staticSection = document.querySelector(".static-section");
const staticNumbers = document.querySelectorAll(".static-number");

if (staticSection && staticNumbers.length) {
  let counted = false;

  const startCount = () => {
    staticNumbers.forEach((num) => {
      const target = +num.dataset.target;
      const suffix = num.dataset.suffix || "";
      let count = 0;
      const step = target / 80;

      const update = () => {
        count += step;
        if (count < target) {
          num.textContent = Math.floor(count) + suffix;
          requestAnimationFrame(update);
        } else {
          num.textContent = target + suffix;
        }
      };
      update();
    });
  };

  new IntersectionObserver(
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
        staticNumbers.forEach(
          (num) => (num.textContent = "0" + (num.dataset.suffix || "")),
        );
      }
    },
    { threshold: 0.4 },
  ).observe(staticSection);
}

/* ================= APPOINTMENT SECTION ================= */

const appointmentSection = document.querySelector(".appointment-section");
if (appointmentSection) {
  new IntersectionObserver(
    ([entry]) => {
      appointmentSection.classList.toggle("active", entry.isIntersecting);
    },
    { threshold: 0.35 },
  ).observe(appointmentSection);
}

/* ================= FOOTER ================= */

const footer = document.querySelector(".footer-section");
if (footer) {
  new IntersectionObserver(
    ([entry]) => {
      footer.classList.toggle("active", entry.isIntersecting);
    },
    { threshold: 0.2 },
  ).observe(footer);
}

/* ================= CONTACT PAGE ================= */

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
document.addEventListener("DOMContentLoaded", () => {
  const faqSection = document.querySelector(".faqsections-section");
  if (!faqSection) return;

  /* Scroll Animation */
  new IntersectionObserver(
    ([entry]) => {
      faqSection.classList.toggle("faqsections-active", entry.isIntersecting);
    },
    { threshold: 0.35 },
  ).observe(faqSection);

  /* FAQ Accordion */
  document.querySelectorAll(".faqsections-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      item.classList.toggle("active");
    });
  });
});
/* ================= SERVICE SECTION ANIMATION ================= */
const serviceSection = document.querySelector(".servicesectionpage");
const serviceCards = document.querySelectorAll(".servicesectionpage-card");

if (serviceSection && serviceCards.length) {
  const isMobile = window.innerWidth <= 768;

  const serviceObserver = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        serviceCards.forEach((card, index) => {
          setTimeout(() => {
            card.classList.add("active");
          }, index * 120);
        });
      } else if (!isMobile) {
        // Only remove on desktop
        serviceCards.forEach((card) => {
          card.classList.remove("active");
        });
      }
    },
    {
      threshold: isMobile ? 0.05 : 0.25,
      rootMargin: isMobile ? "0px" : "0px 0px -80px 0px",
    },
  );

  serviceObserver.observe(serviceSection);
}

/* ================= WHY SECTION ================= */
const whySection = document.querySelector(".servicewhy");
const whyCards = document.querySelectorAll(".servicewhy-card");

if (whySection && whyCards.length) {
  const whyObserver = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        whyCards.forEach((card, index) => {
          setTimeout(() => {
            card.classList.add("active");
          }, index * 150);
        });
      } else {
        whyCards.forEach((card) => {
          card.classList.remove("active");
        });
      }
    },
    {
      threshold: 0.25,
      rootMargin: "0px 0px -80px 0px",
    },
  );

  whyObserver.observe(whySection);
}

/* ================= MOBILE MENU ================= */
const menuBtn = document.querySelector(".mobile-menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");
const menuOverlay = document.querySelector(".mobile-menu-overlay");
const closeBtn = document.querySelector(".mobile-menu-close");

if (menuBtn && mobileMenu && menuOverlay && closeBtn) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.add("active");
    menuOverlay.classList.add("active");
  });

  closeBtn.addEventListener("click", closeMenu);
  menuOverlay.addEventListener("click", closeMenu);
}

function closeMenu() {
  mobileMenu.classList.remove("active");
  menuOverlay.classList.remove("active");
}

// ================= ABOUT PAGE ANIMATION ================= */
// ================= ABOUT PAGE ANIMATION ================= */
// ================= ABOUT PAGE ANIMATION ================= */
const aboutSection1 = document.querySelector(".aboutpagesection1");
const aboutItems1 = document.querySelectorAll(".aboutpagesection1-anim");

if (aboutSection1) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        aboutItems1.forEach((el, i) => {
          setTimeout(() => el.classList.add("active"), i * 200);
        });
      } else {
        aboutItems1.forEach((el) => el.classList.remove("active"));
      }
    },
    { threshold: 0.3 },
  );

  observer.observe(aboutSection1);
}
//
// TAB SWITCHING
const vTabs = document.querySelectorAll(".visionsction-tab");
const vPanels = document.querySelectorAll(".visionsction-panel");

vTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    vTabs.forEach((t) => t.classList.remove("active"));
    vPanels.forEach((p) => p.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

// SCROLL ANIMATION (SAFE)
const visionSection = document.querySelector(".visionsction");

if (visionSection) {
  new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        visionSection.classList.add("active");
      }
    },
    { threshold: 0.3 },
  ).observe(visionSection);
}
document.addEventListener("DOMContentLoaded", () => {
  const chromeLoader = document.querySelector(".infinityChrome");
  const fallback = document.querySelector(".infinityFallback");

  const supportsOffset = CSS.supports("offset-path", "path('M0 0 L1 1')");

  if (!supportsOffset) {
    chromeLoader.style.display = "none";
    fallback.style.display = "block";
  }
});

window.addEventListener("load", () => {
  const loader = document.getElementById("page-loader");
  loader.style.opacity = "0";
  loader.style.transition = "opacity .6s ease";
  setTimeout(() => loader.remove(), 600);
});
