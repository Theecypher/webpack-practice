// index.js
import "./style.css";
import { greeting } from "./greeting.js";
import odinImage from "./assets/aboutUsParallaxImg.png";

const Img = document.createElement("img");

Img.src = odinImage;

document.body.appendChild(Img);

console.log(greeting);

