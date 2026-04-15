import loadHome from "./Home";
import "./style.css";

const content = document.querySelector("#content");

function loadPage(pageFunction) {
  content.innerHTML = "";
  content.appendChild(pageFunction());
}

const homeBtn = document.querySelector('[data-tab="home"]');

homeBtn.addEventListener("click", () => {
  loadPage(loadHome);
});

// load home on first visit
loadPage(loadHome);
