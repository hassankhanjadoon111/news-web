// UI Components & Core Functionality Injector

const BRAND_NAMES = ["DailySync", "AuraNews", "The Global Ledger", "Vanguard Times", "Pulse Press", "Epoch News"];
const CURRENT_BRAND = BRAND_NAMES[Math.floor(Math.random() * BRAND_NAMES.length)];
const BRAND_FIRST = CURRENT_BRAND.split(' ')[0];
const BRAND_REST = CURRENT_BRAND.split(' ').slice(1).join(' ');

function injectHeader() {
    const headerHtml = `
        <header class="header" id="mainHeader">
            <div class="container header-inner">
                <button class="hamburger-btn" id="mobileMenuToggle" aria-label="Toggle Menu">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                </button>
                <a href="index.html" class="brand"><span>${BRAND_FIRST}</span>${BRAND_REST ? ' ' + BRAND_REST : ''}</a>
                <nav>
                    <ul class="nav-links" id="mainNavLinks">
                        <li><a href="index.html" class="nav-item">Home</a></li>
                        <li><a href="breaking.html" class="nav-item">Breaking News</a></li>
                        <li><a href="pakistan.html" class="nav-item">Pakistan</a></li>
                        <li><a href="international.html" class="nav-item">International</a></li>
                        <li><a href="politics.html" class="nav-item">Politics</a></li>
                        <li><a href="economy.html" class="nav-item">Economy</a></li>
                        <li><a href="technology.html" class="nav-item">Technology</a></li>
                    </ul>
                </nav>
                <div class="header-actions">
                    <div class="live-indicator">
                        <div class="pulse-dot"></div>
                        Live News
                    </div>
                    <div class="search-wrapper">
                        <input type="text" class="search-input" id="searchInput" placeholder="Search news..." autocomplete="off">
                        <svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                        <div class="search-results" id="searchResults"></div>
                    </div>
                    <button class="theme-toggle" id="themeToggle" aria-label="Toggle Dark Mode">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="moon-icon"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
                    </button>
                </div>
            </div>
        </header>
    `;
    document.body.insertAdjacentHTML('afterbegin', headerHtml);
    initHeaderLogic();
}

function injectFooter() {
    const footerHtml = `
        <footer class="footer">
            <div class="container">
                <div class="footer-grid">
                    <div class="footer-col-main">
                        <div class="footer-brand"><span>${BRAND_FIRST}</span>${BRAND_REST ? ' ' + BRAND_REST : ''}</div>
                        <p class="footer-desc">This is placeholder text representing the editorial policy and robust mission statement of an enterprise-grade global news organization. Dedicated to unbiased, world-class journalism, we strive to bring clarity to an increasingly complex world through deep analysis and factual reporting.</p>
                        <div class="social-icons">
                            <!-- Dummy Icons -->
                            <span style="display:inline-block; margin-right: 15px; cursor: pointer;">Fb</span>
                            <span style="display:inline-block; margin-right: 15px; cursor: pointer;">Tw</span>
                            <span style="display:inline-block; margin-right: 15px; cursor: pointer;">In</span>
                        </div>
                    </div>
                    <div class="footer-col">
                        <h4>Categories</h4>
                        <ul class="footer-links">
                            <li><a href="breaking.html">Breaking News</a></li>
                            <li><a href="politics.html">Politics</a></li>
                            <li><a href="economy.html">Economy</a></li>
                            <li><a href="technology.html">Technology</a></li>
                            <li><a href="conflicts.html">World Conflicts</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4>Platform</h4>
                        <ul class="footer-links">
                            <li><a href="about.html">About Us</a></li>
                            <li><a href="contact.html">Contact</a></li>
                            <li><a href="privacy.html">Privacy Policy</a></li>
                            <li><a href="analysis.html">Expert Analysis</a></li>
                        </ul>
                    </div>
                    <div class="footer-col">
                        <h4>Daily Newsletter</h4>
                        <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1rem;">Get the latest updates drafted by AI editors directly into your inbox.</p>
                        <form class="newsletter-form" onsubmit="event.preventDefault(); alert('Subscribed!')">
                            <input type="email" placeholder="Email Address" class="newsletter-input" required>
                            <button type="submit" class="newsletter-btn">Subscribe</button>
                        </form>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p>&copy; ${new Date().getFullYear()} ${CURRENT_BRAND}. All rights reserved.</p>
                    <p>Designed for excellence in digital journalism.</p>
                </div>
            </div>
        </footer>
    `;
    document.body.insertAdjacentHTML('beforeend', footerHtml);
}

function createNewsCard(newsItem) {
    return `
        <article class="news-card animate-fade-up">
            <a href="article.html?id=${newsItem.id}" style="display: contents;">
                <div class="news-card-img-wrapper">
                    <span class="news-card-tag">${newsItem.category}</span>
                    <img src="${newsItem.imageUrl}" alt="News Image" class="news-card-img" loading="lazy">
                </div>
                <div class="news-card-content">
                    <div class="news-card-meta">
                        <span>${newsItem.time}</span>
                        <span>${newsItem.location}</span>
                    </div>
                    <h3 class="news-card-title">${newsItem.headline}</h3>
                    <p class="news-card-summary">${newsItem.summary}</p>
                </div>
            </a>
        </article>
    `;
}

function getAiInsightHtml() {
    return `
        <div class="ai-insight">
            <div class="ai-header">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                <h3>AI Editorial Insight</h3>
            </div>
            <p style="font-size: 0.95rem; margin-bottom: 1rem; color: var(--text-primary);">
                This is a dynamically generated summary mimicking advanced machine learning capabilities summarizing global events in real-time. The insight box serves as a premium contextual feature.
            </p>
            <div class="ai-content">
                <ul>
                    <li>Global markets continue to show high volatility following tech earnings.</li>
                    <li>Geopolitical strain in the eastern hemisphere affects supply chains.</li>
                    <li>Central banks are signaling a potential pause on rate hikes next quarter.</li>
                    <li>Renewable energy adoption hits unexpected milestones in emerging markets.</li>
                </ul>
            </div>
        </div>
    `;
}

function initHeaderLogic() {
    // Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mainNavLinks = document.getElementById('mainNavLinks');
    if (mobileMenuToggle && mainNavLinks) {
        mobileMenuToggle.addEventListener('click', () => {
            mainNavLinks.classList.toggle('mobile-active');
        });
    }

    // Active Nav State Indicator
    const path = window.location.pathname.split('/').pop() || 'index.html';
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        if (item.getAttribute('href') === path) {
            item.classList.add('active');
        }
    });

    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    const root = document.documentElement;
    const isDark = localStorage.getItem('theme') === 'dark';

    if (isDark) root.setAttribute('data-theme', 'dark');

    themeToggle.addEventListener('click', () => {
        const currentTheme = root.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            root.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        } else {
            root.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
    });

    // Sticky Scroll Effect
    const header = document.getElementById('mainHeader');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('shrink');
        } else {
            header.classList.remove('shrink');
        }
    });

    // Search Logic
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim();
        if (query.length > 2) {
            const results = window.NewsData.search(query).slice(0, 5); // top 5
            if (results.length > 0) {
                searchResults.innerHTML = results.map(item => `
                    <a href="article.html?id=${item.id}" class="search-item" style="display:flex;">
                        <img src="${item.imageUrl}" alt="img">
                        <div class="search-item-content">
                            <h4>${item.headline}</h4>
                            <span>${item.category} • ${item.time}</span>
                        </div>
                    </a>
                `).join('');
                searchResults.classList.add('active');
            } else {
                searchResults.innerHTML = `<div style="padding: 1rem; text-align:center; color: var(--text-secondary);">No results found</div>`;
                searchResults.classList.add('active');
            }
        } else {
            searchResults.classList.remove('active');
        }
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-wrapper')) {
            searchResults.classList.remove('active');
        }
    });
}

function initGlobalScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-up');
                observer.unobserve(entry.target); // Play once
            }
        });
    }, { threshold: 0.1 });

    // Select all paragraphs, headings, footer columns, sections, and article images
    const elementsToAnimate = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, .footer-col, section, .article-content-img, .news-card, .home-massive-article img');

    elementsToAnimate.forEach(el => {
        // Only observe if it's not already visible or animated
        if (!el.classList.contains('animate-fade-up')) {
            el.style.opacity = '0';
            observer.observe(el);
        }
    });

    // Also observe dynamically added elements using MutationObserver
    const mutationObserver = new MutationObserver((mutations) => {
        mutations.forEach(mutation => {
            mutation.addedNodes.forEach(node => {
                if (node.nodeType === 1) { // ELEMENT_NODE
                    if (node.matches('p, h1, h2, h3, h4, h5, h6, .footer-col, section, .article-content-img, .news-card, .home-massive-article img')) {
                        if (!node.classList.contains('animate-fade-up')) {
                            node.style.opacity = '0';
                            observer.observe(node);
                        }
                    }
                    // Check children
                    node.querySelectorAll('p, h1, h2, h3, h4, h5, h6, .footer-col, section, .article-content-img, .news-card, .home-massive-article img').forEach(child => {
                        if (!child.classList.contains('animate-fade-up')) {
                            child.style.opacity = '0';
                            observer.observe(child);
                        }
                    });
                }
            });
        });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });
}

// Global initializer
document.addEventListener('DOMContentLoaded', () => {
    // Ensure we have data
    if (typeof window.NewsData !== 'undefined') {
        injectHeader();
        injectFooter();
    }

    // Initialize required scroll-reveal animations globally
    initGlobalScrollReveal();
});
