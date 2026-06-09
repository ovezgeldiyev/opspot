let marqueeTween;
let container = document.querySelector(".uhero__inner-tags");
let originalHTML = container.innerHTML;

function initMarquee() {
  const isMobileLocal = window.matchMedia("(max-width: 750px)").matches;

  if (marqueeTween) {
    marqueeTween.kill();
    marqueeTween = null;
  }

  container.innerHTML = originalHTML;

  if (isMobileLocal) {
    container.innerHTML += container.innerHTML;

    const totalWidth = container.scrollWidth / 2;

    container.addEventListener("touchstart", () => gsap.globalTimeline.pause());
    container.addEventListener("touchend", () => gsap.globalTimeline.resume());

    marqueeTween = gsap.to(container, {
      x: -totalWidth,
      duration: 20,
      ease: "none",
      repeat: -1,
    });
  } else {
    container.style.removeProperty("transform");
  }
}

initMarquee();
window.addEventListener("resize", initMarquee);

/* ================================
   GSAP SETUP
================================ */

gsap.registerPlugin(ScrollTrigger);

let isMobile = window.matchMedia("(max-width: 750px)").matches;

/* ================================
   DASH ITEMS (UNCHANGED)
================================ */

let chartPlayed = false;

const dashTL = gsap.timeline({
  scrollTrigger: {
    trigger: ".udash",
    start: () => (isMobile ? "bottom bottom" : "top bottom"),
    end: () => (isMobile ? "bottom 95%" : "top 10%"),
    scrub: 1,

    onLeave: () => {
      if (!chartPlayed) {
        chartPlayed = true;
        chartTL.restart();
      }
    },

    onEnterBack: () => {
      chartPlayed = false;
      chartTL.pause(0);
    },
  },
});

dashTL
  .from(
    ".udashItem.photo",
    {
      x: "-34vh",
      y: "-86vh",
      scale: 0.85,
      ease: "none",
    },
    0.1
  )
  .from(
    ".udashItem.card",
    {
      x: "64vh",
      y: "-52vh",
      scale: 0.8,
      ease: "none",
    },
    0.05
  )
  .from(
    ".udashItem.list",
    {
      x: "30vh",
      y: "-56vh",
      scale: 0.8,
      ease: "none",
    },
    0.07
  );

/* ================================
   CHART PREP
================================ */

function prepareLine(line, dots) {
  const len = line.getTotalLength();

  gsap.set(line, {
    strokeDasharray: len,
    strokeDashoffset: len,
  });

  gsap.set(dots, {
    opacity: 0,
    scale: 0,
    transformOrigin: "center",
  });
}

const greenLine = document.querySelector("#green-line");
const blueLine = document.querySelector("#blue-line");

const greenDots = document.querySelectorAll(".green-dot");
const blueDots = document.querySelectorAll(".blue-dot");

prepareLine(greenLine, greenDots);
prepareLine(blueLine, blueDots);

/* ================================
   CHART TIMELINE (UNCHANGED)
================================ */

const chartTL = gsap.timeline({ paused: true });

chartTL
  .to(greenLine, {
    strokeDashoffset: 0,
    duration: 1.4,
    ease: "power2.out",
  })
  .to(
    blueLine,
    {
      strokeDashoffset: 0,
      duration: 1.4,
      ease: "power2.out",
    },
    0.15
  )
  .to(
    greenDots,
    {
      opacity: 1,
      scale: 1,
      duration: 0.25,
      stagger: 0.15,
      ease: "back.out(1.7)",
    },
    0.4
  )
  .to(
    blueDots,
    {
      opacity: 1,
      scale: 1,
      duration: 0.25,
      stagger: 0.15,
      ease: "back.out(1.7)",
    },
    0.55
  );

/* ================================
   SCHEDULE LIST (UNCHANGED)
================================ */

const scheduleItems = gsap.utils.toArray(".udashItem__list");

gsap.set(scheduleItems, { yPercent: -100 });

ScrollTrigger.create({
  trigger: ".udash",
  start: () => (isMobile ? "top 85%" : "top bottom"),
  end: () => (isMobile ? "top 40%" : "top 5%"),
  scrub: 1,

  onUpdate(self) {
    if (self.progress > 0.92) {
      gsap.to(scheduleItems, {
        yPercent: 0,
        duration: 0.3,
        ease: "power3.out",
      });
    } else {
      gsap.to(scheduleItems, {
        yPercent: -100,
        duration: 0.3,
        ease: "power3.in",
      });
    }
  },
});

/* ================================
   RESIZE: UPDATE isMobile
================================ */

window.addEventListener("resize", () => {
  isMobile = window.matchMedia("(max-width: 750px)").matches;
  ScrollTrigger.refresh();
});
