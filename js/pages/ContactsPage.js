// js/pages/ContactsPage.js

export function ContactsPage() {
  return `
    <section class="feedback">
        <h2>Зв'яжіться з нами</h2>
        <form id="feedback-form" class="feedback-form">
            <label for="user-name">Ваше ім'я</label>
            <input type="text" id="user-name" placeholder="Ваше ім'я" required />
            
            <div class="input-wrapper">
                <label for="user-email">Ваш email</label>
                <input type="email" id="user-email" placeholder="Email" required />
                <span id="email-error" class="error-msg">Невірний формат email</span>
            </div>

            <label for="user-message">Повідомлення</label>
            <textarea id="user-message" placeholder="Повідомлення" required></textarea>
            <button type="submit" id="submit-btn">Відправити</button>
        </form>
        <div id="comments-container" class="comments-list"></div>
    </section>
  `;
}
