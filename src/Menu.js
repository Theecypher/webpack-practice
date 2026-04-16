export default function loadMenu() {
  const buttonText = "Order Now";
  const MenuPage = document.createElement("div");
  MenuPage.classList.add("menupage");

  const MenuHeader = document.createElement("div");
  MenuHeader.classList.add("menuheader");
  const MenuHeaderTitle = document.createElement("h3");
  MenuHeaderTitle.classList.add("menu-title");
  MenuHeaderTitle.textContent = "Explore Our Menu";

  const MenuHeaderButton = document.createElement("button");
  MenuHeaderButton.classList.add("btn", "menuheaderbtn");
  MenuHeaderButton.textContent = buttonText;

  MenuHeader.append(MenuHeaderTitle, MenuHeaderButton);
  // const MenuHeader = document.createElement("")

  MenuPage.append(MenuHeader);

  return MenuPage;
}
