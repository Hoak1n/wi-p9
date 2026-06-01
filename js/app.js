import { createRouter } from "./router.js";
import { Header } from "./components/Header.js";
import { Footer } from "./components/Footer.js";

document.addEventListener("DOMContentLoaded", () => {
  // Render header and footer
  document.querySelector("header").innerHTML = Header();
  document.querySelector("footer").innerHTML = Footer();

  // Initialize the router
  createRouter();

  // Mobile menu toggle
  const menuIcon = document.querySelector(".menu-icon");
  const navMenu = document.querySelector("nav");
  const navLinks = document.querySelectorAll("nav a");

  if (menuIcon && navMenu) {
    menuIcon.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
      });
    });
  }
});
