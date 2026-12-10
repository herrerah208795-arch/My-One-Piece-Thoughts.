console.log ("JavaScript is connected!");

const nav= document.querySelector("nav");

nav.addEventListener("mouseover", () => {
    nav.style.transform = "scale(1.25)";
    nav.style.transition = "transform 0.5s ease";
});
nav.addEventListener("mouseout", () => {
    nav.style.transform = "scale(1)";
    nav.style.transition = "transform 0.5s ease";
});