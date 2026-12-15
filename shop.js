const filters = document.querySelector("[data-filters]");

if (filters) {
  const buttons = [...filters.querySelectorAll("[data-filter]")];
  const cards = [...document.querySelectorAll("#catalog [data-group]")];
  const count = filters.querySelector("[data-count]");
  filters.hidden = false;

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;
      for (const option of buttons) {
        option.setAttribute("aria-pressed", String(option === button));
      }
      for (const card of cards) {
        card.hidden = selected !== "all" && selected !== card.dataset.group;
      }
      const number = cards.filter(card => !card.hidden).length;
      count.textContent = number + (number === 1 ? " collection" : " collections");
    });
  }
}

const menu = document.querySelector(".mobile-menu");
menu?.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});

for (const gallery of document.querySelectorAll(".source-photo.detail-gallery")) {
  const stage = gallery.querySelector(".source-photo-stage");
  const scenes = gallery.querySelector(".photo-scenes");

  if (!stage || !scenes) {
    continue;
  }

  const buttons = scenes.querySelectorAll("button[data-scene-choice]");
  scenes.hidden = false;
  for (const button of buttons) {
    button.addEventListener("click", () => {
      stage.dataset.scene = button.dataset.sceneChoice;
      for (const choice of buttons) {
        choice.setAttribute("aria-pressed", String(choice === button));
      }
    });
  }
}
