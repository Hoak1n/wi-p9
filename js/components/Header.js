// js/components/Header.js

export function Header() {
  return `
    <div class="menu-container">
        <div class="menu-icon" role="button" aria-label="Відкрити меню" tabindex="0">☰</div>
    </div>
    <nav aria-label="Головна навігація">
        <ul>
            <li><a href="/" data-link>Головна сторінка</a></li>
            <li><a href="/about" data-link>Про нас</a></li>
            <li><a href="/blog" data-link>Блог</a></li>
            <li><a href="/contacts" data-link>Контакти</a></li>
        </ul>
    </nav>
    <h1><a href="/" class="logo" data-link>Click & Type</a></h1>
    <div class="header-icons">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" role="img" aria-label="Пошук">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" role="img" aria-label="Кошик">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
    </div>
  `;
}
