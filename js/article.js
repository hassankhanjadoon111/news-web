document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    let articleId = urlParams.get('id');

    // Fallback to random if no ID provided or invalid
    let article = null;
    if (articleId) {
        article = window.NewsData.getById(articleId);
    }

    if (!article) {
        article = window.NewsData.all[Math.floor(Math.random() * window.NewsData.all.length)];
        articleId = article.id;
        // Optionally update URL to match
        // window.history.replaceState(null, '', `?id=${articleId}`);
    }

    if (article) {
        document.title = `${article.headline} - Global News`;
        document.getElementById('artCategory').textContent = article.category;
        document.getElementById('artHeadline').textContent = article.headline;
        document.getElementById('artTime').textContent = article.time;
        document.getElementById('artLocation').textContent = article.location;

        const img = document.getElementById('artImage');
        img.src = article.imageUrl;
        img.style.display = 'block';

        // Set the 15 paragraphs of dummy text content
        // Set the structured paragraphs with images
        document.getElementById('artBody').innerHTML = article.content;

        // Populate Breadcrumbs
        const breadcrumbs = document.getElementById('artBreadcrumbs');
        if (breadcrumbs) {
            breadcrumbs.innerHTML = `
                <a href="index.html">Home</a>
                <span>/</span>
                <a href="${article.category.toLowerCase().replace(' ', '')}.html">${article.category}</a>
                <span>/</span>
                <span style="color: var(--text-primary); text-transform: none;">${article.headline}</span>
            `;
        }

        // Populate Related News
        const relatedFeed = document.getElementById('relatedNewsFeed');
        if (relatedFeed && window.NewsData) {
            const related = window.NewsData.getByCategory(article.category)
                .filter(n => n.id !== article.id)
                .slice(0, 3); // 3 related articles

            relatedFeed.innerHTML = related.map(n => createNewsCard(n)).join('');
        }
    }
});
