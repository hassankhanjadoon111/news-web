document.addEventListener('DOMContentLoaded', () => {
    let path = window.location.pathname.split('/').pop().replace('.html', '');
    if (!path) return;

    const map = {
        'breaking': 'Breaking News',
        'conflicts': 'World Conflicts'
    };

    let catName = map[path] || (path.charAt(0).toUpperCase() + path.slice(1));

    const feed = document.getElementById('categoryNewsFeed');
    const headerTitle = document.getElementById('categoryHeaderTitle');

    if (feed && headerTitle) {
        headerTitle.textContent = catName + " News";

        // Minimum 25-35 news cards requirement
        let news = window.NewsData.getByCategory(catName);

        if (news.length < 25) {
            // Fill up with other news to simulate deep scrollable data
            const moreNews = window.NewsData.all.filter(n => n.category !== catName).slice(0, 30 - news.length);
            news = [...news, ...moreNews];
        }

        feed.innerHTML = news.map(n => createNewsCard(n)).join('');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-up');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.news-card').forEach(card => observer.observe(card));
    }
});
