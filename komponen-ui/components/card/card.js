document.querySelectorAll(".ui-card_button").forEach(btn => {
  btn.addEventListener("click", () => {
    const title = btn.parentElement.querySelector(".ui-card_title").textContent;
    alert("Detail untuk: " + title);
  });
});