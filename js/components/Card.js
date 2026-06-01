// js/components/Card.js

export function Card({ title, price }) {
  return `
    <article class="product-card" tabindex="0">
      <div class="img-placeholder"></div>
      <h4>${title}</h4>
      <p>${price} грн</p>
    </article>
  `;
}
