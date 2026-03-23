// showMore start
const showMoreWrapper = document.getElementById("showMoreWrapper");
if (showMoreWrapper) {
  const showMoreBtns = document.querySelectorAll(".showMoreBtn");
  showMoreBtns.forEach((showMoreBtn) => {
    showMoreBtn.onclick = () => {
      const parentElement = showMoreBtn.parentNode;
      parentElement.classList.toggle("active");
      showMoreBtn.classList.toggle("active");
    };
  });
}
// showMore end

