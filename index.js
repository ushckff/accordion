const headers = document.querySelectorAll(".accordion__header");

headers.forEach((header) => {
  header.addEventListener("click", () => {
    const item = header.closest(".accordion__item");
    const content = item.querySelector(".accordion__content");

    if (content.classList.contains("active")) {
      content.classList.remove("active");
    } else {
      content.classList.add("active");
    }
  });
});
