// js/pages/BlogPage.js

import { CardList } from "../components/CardList.js";

export function BlogPage() {
  return `
    <section class="blog-section">
        <h1>Блог про девайси</h1>
        <div id="blog-container">
            <div class="loader">Завантаження статей...</div>
        </div>
    </section>
  `;
}

export function renderBlogPosts(posts) {
  const container = document.getElementById("blog-container");
  container.innerHTML = CardList(posts, "posts");
}
