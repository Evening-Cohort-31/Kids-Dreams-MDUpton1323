import { getChildren, getCelebrities } from "./database.js";

const kids = getChildren();
const celebrities = getCelebrities();

const findCelebrityMatch = (kid, celebritiesArray) => {
  let kidsCelebrity = null;

  for (const celebrity of celebritiesArray) {
    if (celebrity.id === kid.celebrityId) {
      kidsCelebrity = celebrity;
    }
  }

  return kidsCelebrity;
};

export const Pairings = () => {
  let html = "";
  html = "<ul>";

  for (const kid of kids) {
    const kidsStar = findCelebrityMatch(kid, celebrities);
    html += `
            <li>
                ${kid.name} will be making memories with ${kidsStar.name}, a ${kidsStar.sport} star, by ${kid.wish}
            </li>
        `;
  }

  html += "</ul>";

  return html;
};
