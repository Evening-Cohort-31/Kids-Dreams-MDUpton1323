import { getChildren } from "./database.js";

const children = getChildren();

document.addEventListener("click", (clickEvent) => {
  const whatWasClickeOn = clickEvent.target;

  if (whatWasClickeOn.dataset.type === "child") {
    window.alert(
      `${whatWasClickeOn.dataset.child}'s wish is ${whatWasClickeOn.dataset.wish}`
    );
  }
});

export const Kids = () => {
  let html = "<ol>";

  for (const child of children) {
    html += `<li data-type="child" data-child="${child.name}" data-id="${child.id}" data-wish="${child.wish}">${child.name}</li>`;
  }

  html += "</ol>";
  return html;
};
