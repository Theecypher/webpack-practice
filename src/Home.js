export default function loadHome() {
  // 1. Create a container for the page
  const homePage = document.createElement("div");
  homePage.classList.add("homepage");

  // 2. Create elements
  const title = document.createElement("h1");
  title.textContent = "The Home for Food Lovers";
  title.classList.add("main-text");

  const description = document.createElement("p");
  description.textContent =
    "From Ofada to Jollof, pasta to pounded yam—enjoy authentic African and international meals served with heart.";
  description.classList.add("subtext");

  const button = document.createElement("button");
  button.textContent = "Order Now";
  button.classList.add("homeBtn", "btn");

  // 3. Append elements into the container
  homePage.append(title, description, button);

  // 4. RETURN the fully built page
  return homePage;
}