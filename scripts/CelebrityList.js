import { getCelebrities } from "./database.js";

const celebrities = getCelebrities();

document.addEventListener("click", (clickEvent) => {
  const itemClicked = clickEvent.target;

  if (itemClicked.dataset.type === "celebrity") {
    window.alert(
      `${itemClicked.dataset.celebrity} is a ${itemClicked.dataset.sport}.`
    );
  }
});

export const Celebrities = () => {
  let html = "<ol>";

  for (const celebrity of celebrities) {
    html += `<li data-type="celebrity"
                 data-celebrity="${celebrity.name}"
                 data-celebrityid="${celebrity.id}" data-sport="${celebrity.sport}" id="star--${celebrity.id}">
                    ${celebrity.name}
                </li>`;
  }

  html += "</ol>";
  return html;
};
