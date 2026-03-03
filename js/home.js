document.addEventListener('DOMContentLoaded', () => {
    // 1. Setup Hero Slider
    const heroSlider = document.getElementById('heroSlider');
    const allNews = window.NewsData.all;

    // Get 5 breaking news for hero
    const heroNews = allNews.filter(n => n.isBreaking).slice(0, 5);

    // Fallback if not enough breaking news
    if (heroNews.length < 5) {
        heroNews.push(...allNews.slice(0, 5 - heroNews.length));
    }

    heroSlider.innerHTML = heroNews.map((news, index) => `
        <div class="hero-slide ${index === 0 ? 'active' : ''}">
            <img src="${news.imageUrl}" class="hero-image" alt="Hero Image">
            <div class="hero-overlay">
                <div class="hero-content">
                    <div class="hero-category">${news.category}</div>
                    <a href="article.html?id=${news.id}"><h1 class="hero-headline">${news.headline}</h1></a>
                    <div class="hero-meta">
                        <span>${news.location}</span>
                        <span>${news.time}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Start Hero Slider Interval
    let currentSlide = 0;
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length > 0) {
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 6000);
    }

    // 2. Setup AI Insight
    const aiContainer = document.getElementById('aiInsightContainer');
    if (aiContainer) {
        aiContainer.innerHTML = getAiInsightHtml();
    }

    // 3. Setup Conflict Tracker Map Markers
    const mapContainer = document.getElementById('conflictMap');
    const mapLocations = [
        { name: 'Kyiv', top: '35%', left: '55%', id: '34' },
        { name: 'Taipei', top: '45%', left: '82%', id: '45' },
        { name: 'Khartoum', top: '55%', left: '55%', id: '67' },
        { name: 'Gaza', top: '42%', left: '56%', id: '89' },
        { name: 'Myanmar', top: '52%', left: '72%', id: '91' }
    ];

    mapContainer.innerHTML += mapLocations.map(loc => `
        <div class="conflict-marker" style="top: ${loc.top}; left: ${loc.left};" onclick="window.location.href='article.html?id=${loc.id}'">
            <div class="marker-tooltip">Flashpoint: ${loc.name}</div>
        </div>
    `).join('');

    // 4. Populate Latest News Feed
    const homeFeed = document.getElementById('homeNewsFeed');
    if (homeFeed) {
        // Load Exactly 3 Images from top news
        const top3News = allNews.slice(5, 8);
        homeFeed.style.display = 'block'; // Remove grid display for text flow

        homeFeed.innerHTML = top3News.map(news => `
            <div class="home-massive-article animate-fade-up" style="margin-bottom: 4rem;">
                <img src="${news.imageUrl}" alt="Editorial News Image" style="width: 100%; height: auto; border-radius: 8px; box-shadow: var(--shadow-sm); margin-bottom: 2rem;">
                <div class="article-body">
                    <p>This is placeholder content demonstrating layout, spacing, and readability. Repeat as needed to fill space after each image. This is placeholder content demonstrating layout, spacing, and readability. Repeat as needed to fill space after each image. This ensures compliance with the strict structural layout requirements.</p>
                    <p>This is placeholder content demonstrating layout, spacing, and readability. Repeat as needed to fill space after each image. The goal is to fully populate the homepage without generating empty sections, creating a rich scrolling experience that matches premium enterprise platforms.</p>
                </div>
            </div>
        `).join('');
    }
});
