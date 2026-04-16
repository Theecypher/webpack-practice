export default function loadAbout() {
  const AboutPage = document.createElement("div");
  AboutPage.classList.add("aboutpage");

  const AboutMainText = document.createElement("h3");
  AboutMainText.textContent = "About Us";
  const AboutDescription = document.createElement("p");
  AboutDescription.classList.add("aboutsubtext");
  AboutDescription.textContent =
    " Experience Quality Food and Exceptional Service at The Place! Foundedin 2006 in the heart of Ikeja GRA, The Place has grown into a renowned brand, celebrated for its delicious and consistently high-quality Nigerian and continental cuisine. Our passion for great food and exceptional service ensures that every visit is a memorable experience. Beyond dining, we have expanded to offer a unique blend of hospitality and entertainment, with select locations featuring hotels, nightclubs, and stylish bar/lounge areas. Whether you're stopping by for a flavorful meal, a vibrant night out, or a relaxing stay, The Place is your ultimate destination for great food, comfort, and unforgettable experiences.";

  AboutPage.append(AboutMainText, AboutDescription);

  return AboutPage;
}
