// js/pages/HomePage.js

import { CardList } from "../components/CardList.js";

const products = [
  { name: "Wooting 60HE+", price: 7200 },
  { name: "SteelSeries Apex Pro", price: 6800 },
  { name: "Razer Huntsman V3", price: 7500 },
  { name: "Keychron Q1 HE", price: 8200 },
  { name: "DrunkDeer A75", price: 5400 },
  { name: "Akko MOD007B HE", price: 6100 },
  { name: "Varmilo Victory", price: 7900 },
  { name: "Arbiter Studio 65", price: 6300 },
];

export function HomePage() {
  return `
    <section class="hero">
        <div class="banner-container">
            <div class="banner-img"></div>
            <div class="hero-content">
                <h2>Магнітні клавіатури з Rapid Trigger</h2>
                <button>До каталогу</button>
            </div>
        </div>
    </section>
    <section class="popular">
        <h3>Популярні моделі</h3>
        <div class="product-grid">
            ${CardList(products, "products")}
        </div>
    </section>
  `;
}
