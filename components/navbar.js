class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                nav {
                    background: rgba(0,0,0,0.6);
                    color: #f8fafc;
                    padding: 1rem;
                    position: sticky;
                    top: 0;
                    z-index: 100;
                    backdrop-filter: blur(6px);
                }
                .nav-container {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    max-width: 1200px;
                    margin: 0 auto;
                }
                .logo {
                    font-size: 1.5rem;
                    font-weight: 700;
                    color: #f8fafc;
                }
                .nav-links {
                    display: flex;
                    gap: 1.5rem;
                }
                .nav-links a {
                    color: #e6eef6;
                    text-decoration: none;
                    transition: color 0.2s;
                }
                .nav-links a:hover {
                    color: #9ca3af;
                }
                .burger {
                    display: none;
                    cursor: pointer;
                    padding: 8px;
                    color: #f8fafc;
                }
                .mobile-menu {
                    display: none;
                    flex-direction: column;
                    gap: 1rem;
                    padding: 1rem;
                    background-color: #050505;
                    position: absolute;
                    top: 100%;
                    left: 0;
                    right: 0;
                    z-index: 1000;
                    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.6);
                }
                .mobile-menu a {
                    padding: 0.5rem 1rem;
                    border-radius: 4px;
                    color: #e6eef6;
                    text-decoration: none;
                }
                .mobile-menu a:hover {
                    background-color: rgba(255,255,255,0.02);
                }
            @media (max-width: 768px) {
                    .nav-links {
                        display: none;
                    }
                    .burger {
                        display: block;
                    }
                    .mobile-menu.open {
                        display: flex;
                    }
                }
            </style>
            <nav>
                <div class="nav-container">
                    <a href="/" class="logo">Dota 2 KubSU</a>
                    <div class="nav-links">
                        <a href="#about">О турнире</a>
                        <a href="#rules">Правила</a>
                        <a href="#register">Регистрация</a>
                        <a href="#winners">Победители</a>
                        <a href="#contacts">Контакты</a>
                    </div>
                    <div class="burger" id="burger" aria-label="Меню">
                        <i data-feather="menu"></i>
                    </div>
                </div>
                <div class="mobile-menu" id="mobileMenu">
                    <a href="#about">О турнире</a>
                    <a href="#rules">Правила</a>
                    <a href="#register">Регистрация</a>
                    <a href="#winners">Победители</a>
                    <a href="#contacts">Контакты</a>
                </div>
            </nav>
        `;

        const burger = this.shadowRoot.getElementById('burger');
        const mobileMenu = this.shadowRoot.getElementById('mobileMenu');
        const self = this;

        burger.addEventListener('click', function() {
            const isOpen = mobileMenu.classList.toggle('open');
            // Change burger icon based on menu state
            if (isOpen) {
                burger.innerHTML = '<i data-feather="x"></i>';
            } else {
                burger.innerHTML = '<i data-feather="menu"></i>';
            }
            if (window.feather) window.feather.replace();
        });

        // Close menu when clicking outside (works with shadow DOM)
        document.addEventListener('click', (e) => {
            const path = e.composedPath ? e.composedPath() : (e.path || []);
            if (!path.includes(self.shadowRoot) && mobileMenu.classList.contains('open')) {
                mobileMenu.classList.remove('open');
                burger.innerHTML = '<i data-feather="menu"></i>';
                if (window.feather) window.feather.replace();
            }
        });

        // Initialize feather icons inside the page context
        if (window.feather) {
            window.feather.replace();
        } else {
            const featherScript = document.createElement('script');
            featherScript.src = 'https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js';
            document.head.appendChild(featherScript);
            featherScript.onload = function() { if (window.feather) window.feather.replace(); };
        }
    }
}

customElements.define('custom-navbar', CustomNavbar);