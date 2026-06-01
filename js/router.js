import { HomePage } from "./pages/HomePage.js";
import { AboutPage } from "./pages/AboutPage.js";
import { ContactsPage } from "./pages/ContactsPage.js";
import { BlogPage, renderBlogPosts } from "./pages/BlogPage.js";
import { setState } from "./store/state.js";
import { initFormLogic } from "./formHandler.js";
import { fetchPosts } from "./services/api.js";

// function to create a router
export function createRouter() {
  const render = (path) => {
    const root = document.getElementById("app");
    const repoName = "/wi-p7";
    let cleanPath = path.replace(repoName, "");

    // designate the page content based on the path
    let pageKey;
    if (cleanPath === "" || cleanPath === "/" || cleanPath === "/index.html") {
      pageKey = "home";
    } else {
      pageKey = cleanPath.replace("/", "");
    }

    // routes mapping page keys
    const routes = {
      home: HomePage,
      about: AboutPage,
      contacts: ContactsPage,
      blog: BlogPage,
    };

    // render the page content if it exists, otherwise show 404
    if (routes[pageKey]) {
      root.innerHTML = routes[pageKey]();
      if (pageKey === "blog") loadBlogData();
      if (pageKey === "contacts") initFormLogic();
    } else {
      root.innerHTML = `
    <div class="error-page">
      <h1>404 - Сторінка не знайдена</h1>
      <p>Спробуйте повернутися на головну</p>
    </div>
  `;
    }
  };

  const navigate = (path) => {
    window.history.pushState({}, "", path);
    setState("currentPage", path);
    render(path);
  };

  window.addEventListener("click", (e) => {
    const link = e.target.closest("[data-link]");
    if (link) {
      e.preventDefault();
      navigate(link.getAttribute("href"));
    }
  });

  window.addEventListener("popstate", () => {
    render(window.location.pathname);
  });

  render(window.location.pathname);
}

// function to load blog data and render it
async function loadBlogData() {
  try {
    const posts = await fetchPosts();
    renderBlogPosts(posts);
  } catch (error) {
    document.getElementById("blog-container").innerHTML = `
    <div class="error-container">
      <p> Вибачте, сталася помилка при завантаженні блогу.</p>
      <span class="error-details">${error.message}</span>
    </div>
    `;
  }
}
