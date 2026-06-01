// js/components/CardList.js

import { Card } from "./Card.js";
import { PostCard } from "./PostCard.js";

export function CardList(items, type) {
  return items
    .map((item) => {
      if (type === "products") return Card({ title: item.name, price: item.price });
      if (type === "posts") return PostCard({ title: item.title, body: item.body });
    })
    .join("");
}
