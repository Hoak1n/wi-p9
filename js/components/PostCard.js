// js/components/PostCard.js

export function PostCard({ title, body }) {
  return `
    <div class="post-card">
      <h3>${title}</h3>
      <p>${body.substring(0, 100)}...</p>
      <button class="read-more">Читати далі</button>
    </div>
  `;
}
