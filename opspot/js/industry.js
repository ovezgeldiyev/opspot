// tab start
const ctabBtns = document.querySelectorAll(".ctabBtn");
const ctabEvents = document.querySelectorAll(".ctabEvent");
ctabBtns.forEach((e) => {
  onTabClick(ctabBtns, ctabEvents, e);
});
function onCTabClick(tabBtns, tabItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(tabId);
    if (currentBtn.classList.contains("active")) {
      const faq = currentBtn.parentElement.querySelector(".ctabEvent");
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
const companyItems = document.querySelectorAll(".companyItem");
companyItems.forEach((companyItem) => {
  const cfaqBtn = companyItem.querySelectorAll(".cfaqBtn");
  const cfaqEvent = companyItem.querySelectorAll(".cfaqEvent");
  cfaqBtn.forEach((e) => {
    onFaqClick(cfaqBtn, cfaqEvent, e);
  });
  function onFaqClick(faqBtn, faqItems, item) {
    item.addEventListener("click", function (e) {
      let currentBtn = item;
      let faqId = currentBtn.getAttribute("data-faq");
      let currentTab = companyItem.querySelector(faqId);
      if (currentBtn.classList.contains("active")) {
        const faq = currentBtn.parentElement.querySelector(".cfaqEvent");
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
});
