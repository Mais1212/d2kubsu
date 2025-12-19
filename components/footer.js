class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background-color: #1a1a2e;
                    color: white;
                    padding: 2rem 1rem;
                    text-align: center;
                }
                .footer-content {
                    max-width: 1200px;
                    margin: 0 auto;
                }
                .footer-links {
                    display: flex;
                    justify-content: center;
                    gap: 1.5rem;
                    margin-bottom: 1.5rem;
                }
                .footer-links a {
                    color: white;
                    text-decoration: none;
                    transition: color 0.3s;
                }
                .footer-links a:hover {
                    color: #e94560;
                }
                .copyright {
                    margin-top: 1rem;
                    color: #a1a1aa;
                    font-size: 0.875rem;
                }
            </style>
            <footer>
                <div class="footer-content">
                    <div class="footer-links">
                        <a href="#about">О турнире</a>
                        <a href="#rules">Правила</a>
                        <a href="#register">Регистрация</a>
                        <a href="#winners">Победители</a>
                        <a href="#contacts">Контакты</a>
</div>
                    <div class="copyright">
                        © 2024 Dota 2 Турнир КубГУ. Все права защищены.
                    </div>
                </div>
            </footer>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);