// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
};
window.onclick = function (event) {
  if (event.target == menu) {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
  }
};
// menu end

// scroll start
let header = document.getElementById("header");
function scrollFunc() {
  if (window.scrollY >= 60) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
window.onscroll = function () {
  scrollFunc();
};
// scroll end
// tab start
const tabBtn = document.querySelectorAll(".tabBtn");
const tabEvent = document.querySelectorAll(".tabEvent");
tabBtn.forEach((e) => {
  onTabClick(tabBtn, tabEvent, e);
});
function onTabClick(tabBtns, tabItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(tabId);
    if (currentBtn.classList.contains("active")) {
      const faq = currentBtn.parentElement.querySelector(".tabEvent");
      if (faq) {
        faq.classList.remove("active");
        currentBtn.classList.remove("active");
        currentBtn.parentElement.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      tabBtns.forEach(function (item) {
        item.classList.remove("active");
        item.parentElement.classList.remove("active");
      });

      tabItems.forEach(function (item) {
        item.classList.remove("active");
        item.parentElement.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
      currentBtn.parentElement.classList.add("active");
    }
  });
}
// tab end
// faq start
const faqBtn = document.querySelectorAll(".faqBtn");
const faqEvent = document.querySelectorAll(".faqEvent");
faqBtn.forEach((e) => {
  onFaqClick(faqBtn, faqEvent, e);
});
function onFaqClick(faqBtns, faqItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let faqId = currentBtn.getAttribute("data-faq");
    let currentTab = document.querySelector(faqId);
    if (currentBtn.classList.contains("active")) {
      const faq = currentBtn.parentElement.querySelector(".faqEvent");
      if (faq) {
        faq.classList.remove("active");
        currentBtn.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      faqBtn.forEach(function (item) {
        item.classList.remove("active");
      });

      faqItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
    }
  });
}
// faq end
// sliders
$(function () {
  $(".hero__inner-slider").slick({
    dots: false,
    infinite: true,
    centerMode: false,
    arrows: false,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 4000,
    vertical: true,
    verticalSwiping: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    asNavFor: ".hero__inner-swiper",
  });
});
$(function () {
  $(".hero__inner-swiper").slick({
    dots: false,
    infinite: true,
    centerMode: false,
    arrows: false,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 4000,
    vertical: true,
    verticalSwiping: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    asNavFor: ".hero__inner-slider",
    draggable: false,
  });
});
$(function () {
  $(".field__inner-slider").slick({
    dots: false,
    infinite: false,
    centerMode: false,
    arrows: false,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 750,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 540,
        settings: {
          slidesToShow: 1.1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
$(function () {
  $(".resource__inner-slider").slick({
    dots: false,
    infinite: false,
    centerMode: false,
    arrows: false,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 930,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 650,
        settings: {
          slidesToShow: 1.1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});

/*mobile slider */
function mobileOnlySlider() {
  $(".slider").slick({
    infinite: true,
    speed: 400,
    slidesToShow: 1,
    adaptiveHeight: false,
    arrows: false,
    dots: true,
    fade: true,
  });
}
if (window.innerWidth < 751) {
  mobileOnlySlider();
}
function resizeListener(e) {
  if (window.innerWidth < 751) {
    $(".slider").addClass("sliderMob");
    if (!$(".slider").hasClass("slick-initialized")) {
      mobileOnlySlider();
    }
  } else {
    $(".slider").removeClass("sliderMob");
    if ($(".slider").hasClass("slick-initialized")) {
      $(".slider").slick("unslick");
    }
  }
}
resizeListener();
$(window).resize(resizeListener);

// counter start
const counter = (EL) => {
  const duration = 1000;
  const start = parseInt(EL.textContent, 10);
  const end = parseInt(EL.dataset.counter, 10);

  if (start === end) return;

  const range = end - start;
  const timeStart = Date.now();

  const loop = () => {
    let elapsed = Date.now() - timeStart;
    if (elapsed > duration) elapsed = duration;

    const value = start + (elapsed / duration) * range;
    EL.textContent = Math.trunc(value);

    if (elapsed < duration) requestAnimationFrame(loop);
  };

  requestAnimationFrame(loop);
};

const numbersSection = document.getElementById("numbers");
const counters = document.querySelectorAll("[data-counter]");

if (numbersSection) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          counters.forEach(counter);
        } else {
          counters.forEach((el) => {
            el.textContent = "0";
          });
        }
      });
    },
    {
      threshold: 0.4, // section must be 40% visible
    }
  );

  observer.observe(numbersSection);
}

// counter end
// video start
const playBtn = document.getElementById("play");
if (playBtn) {
  const banner = document.getElementById("banner");
  playBtn.addEventListener("click", function () {
    if (video.paused == true) {
      video.play();

      playBtn.classList.toggle("active");
      banner.classList.toggle("active");
    } else {
      video.pause();

      playBtn.classList.remove("active");
      banner.classList.remove("active");
    }
  });

  video.onclick = function () {
    if (video.paused == true) {
      video.play();

      playBtn.classList.toggle("active");
      banner.classList.toggle("active");
    } else {
      video.pause();

      playBtn.classList.remove("active");
      banner.classList.remove("active");
    }
  };
}
// video end

const pricingCheck = document.getElementById("pricingCheck");

if (pricingCheck) {
  const pricingMonthly = document.getElementById("pricingMonthly");
  const pricingAnnual = document.getElementById("pricingAnnual");
  const compareMonthly = document.getElementById("compareMonthly");
  const compareAnnual = document.getElementById("compareAnnual");

  const checkInput = pricingCheck.querySelector("input");
  checkInput.onchange = () => {
    if (checkInput.checked) {
      pricingAnnual.classList.add("active");
      pricingMonthly.classList.remove("active");
      pricingCheck.classList.add("active");
      compareMonthly.classList.remove("active");
      compareAnnual.classList.add("active");
    } else {
      pricingMonthly.classList.add("active");
      pricingAnnual.classList.remove("active");
      pricingCheck.classList.remove("active");
      compareMonthly.classList.add("active");
      compareAnnual.classList.remove("active");
    }
  };
}

// tooltip

const pricing = document.getElementById("pricing");
if (pricing) {
  const tools = document.querySelectorAll(".tool");
  tools.forEach((tool) => {
    const toolBtn = tool.querySelector(".tool__btn");
    const toolTip = tool.querySelector(".tool__tip");
    toolBtn.onclick = () => {
      const toolTip = toolBtn.parentElement.querySelector(".tool__tip");
      toolTip.classList.toggle("active");
      toolBtn.classList.toggle("active");
    };
    window.addEventListener("click", function (e) {
      if (e.target !== toolBtn && e.target !== toolTip) {
        toolTip.classList.remove("active");
        toolBtn.classList.remove("active");
      }
    });
  });
}

// compare start
const compareMonthly = document.getElementById("compareMonthly");
if (compareMonthly) {
  const compareBtns = document.querySelectorAll(".compareBtn");

  compareBtns.forEach((compareBtn) => {
    compareBtn.onclick = () => {
      const parentElement = compareBtn.parentNode;
      parentElement.querySelector(".compare").classList.toggle("active");
      compareBtn.classList.toggle("active");
    };
  });
}
// compare end

// form submit
const applicationForm = document.getElementById("applicationForm");
const submitBtn = document.getElementById("submitBtn");
if (submitBtn) {
  const validateEmail = (email) => {
    const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,15}$/;
    return emailRegex.test(String(email).toLowerCase());
  };
  const emailValInp = document.querySelector(".emailVal");

  const requiredInputs = document.querySelectorAll(".requiredInput");
  requiredInputs.forEach((input) => {
    input.addEventListener("keyup", function () {
      if (input.value === "") {
        input.parentElement.classList.add("error");
      } else {
        if (input.classList.contains("emailVal")) {
          if (validateEmail(emailValInp.value)) {
            emailValInp.parentElement.classList.remove("error");
          } else {
            emailValInp.parentElement.classList.add("error");
            return;
          }
        }
        input.parentElement.classList.remove("error");
      }
    });
  });
  const requiredSel = document.querySelector(".requiredSel");
  requiredSel.onchange = () => {
    if (requiredSel.value === "0") {
      requiredSel.parentElement.classList.add("error");
    } else {
      requiredSel.parentElement.classList.remove("error");
    }
  };
  submitBtn.onclick = (e) => {
    requiredInputs.forEach((input) => {
      if (input.value === "") {
        input.parentElement.classList.add("error");
      } else {
        if (input.classList.contains("emailVal")) {
          if (validateEmail(emailValInp.value)) {
            emailValInp.parentElement.classList.remove("error");
          } else {
            emailValInp.parentElement.classList.add("error");
            return;
          }
        }
        input.parentElement.classList.remove("error");
      }
    });
    if (requiredSel.value === "0") {
      requiredSel.parentElement.classList.add("error");
    } else {
      requiredSel.parentElement.classList.remove("error");
    }
    const errors = document.querySelectorAll(".error");
    if (errors.length === 0) {
      applicationForm.classList.add("active");
    }
  };
}
// form submit

// utools start
const toolsSec = document.getElementById("toolsSec");
if (toolsSec) {
  const toolItems = document.querySelectorAll(".utoolsItem");
  const toolHeads = document.querySelectorAll(".toolBtn");
  const toolTabs = document.querySelectorAll(".utools__inner-tabs button");

  if (!document.querySelector(".utoolsItem.active") && toolItems.length) {
    toolItems[0].classList.add("active");
  }

  function resetTools() {
    toolItems.forEach((item) => {
      item.classList.remove("active");

      const video = item.querySelector("video");
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    });

    toolTabs.forEach((tab) => tab.classList.remove("active"));
  }

  function activateTool(toolId) {
    const item = document.querySelector(`.utoolsItem[data-tool="${toolId}"]`);
    if (!item) return;

    resetTools();

    item.classList.add("active");

    const tab = document.querySelector(
      `.utools__inner-tabs button[data-tool="${toolId}"]`
    );
    if (tab) tab.classList.add("active");

    const video = item.querySelector("video");
    if (video) {
      video.currentTime = 0;
      video.play();
    }
  }
  function scrollActiveTabIntoView(activeBtn) {
    const tabsContainer = activeBtn.closest(".utools__inner-tabs");
    if (!tabsContainer) return;

    // mobile only
    if (!window.matchMedia("(max-width: 840px)").matches) return;

    const containerLeft = tabsContainer.getBoundingClientRect().left;
    const btnLeft = activeBtn.getBoundingClientRect().left;

    const scrollOffset =
      tabsContainer.scrollLeft + (btnLeft - containerLeft) - 20;

    tabsContainer.scrollTo({
      left: scrollOffset,
      behavior: "smooth",
    });
  }
  toolHeads.forEach((head) => {
    head.addEventListener("click", function () {
      const item = this.closest(".utoolsItem");
      if (item.classList.contains("active")) return;

      activateTool(item.getAttribute("data-tool"));
    });
  });

  toolTabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      activateTool(this.getAttribute("data-tool"));
      scrollActiveTabIntoView(this);
    });
  });
}
// utools end

const ugrow = document.getElementById("ugrow");

if (ugrow) {
  $(function () {
    const AUTOPLAY_SPEED = 3000;

    const $slider = $(".ugrow__inner-slider");
    const $minutes = $(".ugrow__inner-save span");

    $slider
      .on("init", function (event, slick) {
        const $current = $(slick.$slides[0]);

        $current.addClass("is-active");
        $minutes.text($current.data("minutes"));

        $(".slick-dots li").eq(0).addClass("is-progress");
      })

      .on("beforeChange", function () {
        $(".ugrowItemWrap").removeClass("is-active");

        $(".slick-dots li").removeClass("is-progress");
      })

      .on("afterChange", function (event, slick, currentSlide) {
        const $current = $(slick.$slides[currentSlide]);

        $minutes.text($current.data("minutes"));

        $(".slick-dots li").eq(currentSlide).addClass("is-progress");

        requestAnimationFrame(() => {
          $current.addClass("is-active");
        });
      })

      .slick({
        dots: true,
        arrows: false,
        infinite: true,
        speed: 600,
        fade: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: AUTOPLAY_SPEED,
        pauseOnHover: false,
        pauseOnFocus: false,
      });
  });
}

