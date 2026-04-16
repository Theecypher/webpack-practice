import loadAbout from "./About";
import loadHome from "./Home";
import loadMenu from "./Menu";
import "./style.css";

const content = document.querySelector("#content");

function loadPage(pageFunction) {
  content.innerHTML = "";
  content.appendChild(pageFunction());
}

const homeBtn = document.querySelector(".home");
const aboutBtn = document.querySelector(".about");
const menuBtn = document.querySelector(".menu");

homeBtn.addEventListener("click", () => {
  loadPage(loadHome);
});
aboutBtn.addEventListener("click", () => {
  loadPage(loadAbout);
});
menuBtn.addEventListener("click", () => {
  loadPage(loadMenu);
});



// load home on first visit
loadPage(loadHome);
