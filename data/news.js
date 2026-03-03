// 200+ News Articles Data Generator
const NEWS_CATEGORIES = [
    'Breaking News',
    'Pakistan',
    'International',
    'Politics',
    'Economy',
    'Technology',
    'World Conflicts',
    'Analysis'
];

const SAMPLE_HEADLINES = [
    "New Global Trade Agreement Shakes Markets",
    "Tech Giants Unveil Quantum Breakthroughs",
    "Election Turmoil: Candidates Clash in Final Debate",
    "Mars Rover Discovers Subsurface Anomalies",
    "Economic Policies Shift Amid Inflation Fears",
    "Historic Peace Treaty Signed in Geneva",
    "Artificial Intelligence Regulation Talks Stagnate",
    "Renewable Energy Investments Hit Record Highs",
    "Major Cybersecurity Breach Affects Millions",
    "Global Stock Markets Rally Following Central Bank Move",
    "Escalating Tensions in Key Strategic Region",
    "Breakthrough in Medical Research Could Cure Rare Disease",
    "Space Tourism Set to Launch Next Year",
    "Central Bank Hikes Interest Rates Yet Again",
    "Wildfires Devastate Thousands of Acres in Coastal Region",
    "New Startup Promises to Revolutionize Public Transport",
    "Cryptocurrency Markets Experience Sudden Crash",
    "International Coalition Forms for Climate Action",
    "Protests Erupt After Controversial Court Ruling",
    "Massive Infrastructure Bill Passes Through Congress",
    "Global Supply Chain Issues Persist",
    "Tech CEOs Testify Before Congress",
    "Historic Labor Strike Disrupted Key Industries",
    "Significant Scientific Discovery Alters Physics Theories",
    "Major Expansion Announced for Bullet Train Networks"
];

const SAMPLE_LOCATIONS = [
    'Washington D.C.', 'Beijing', 'London', 'Islamabad', 'Tokyo',
    'Paris', 'Berlin', 'New York', 'Geneva', 'Brussels',
    'Moscow', 'Kyiv', 'Dubai', 'Sydney', 'Toronto', 'Singapore'
];

const paragraphTemplate = "This is placeholder article content demonstrating layout, spacing, and readability. It ensures the article body is full and scrollable. Repeat as needed. This is placeholder article content demonstrating layout, spacing, and readability. It ensures the article body is full and scrollable. Repeat as needed. This allows the user to carefully verify the rendering of long text on mobile devices.";

function generateDummyContent(id) {
    const headings = ["Background", "Latest Developments", "Situation Overview", "Further Details"];
    let content = "";

    headings.forEach((heading, idx) => {
        content += `<h3>${heading}</h3>\n`;
        content += `<p>${paragraphTemplate}</p>\n<p>${paragraphTemplate}</p>\n`;

        // Add image and exactly 2 paragraphs following it
        const imgUrl = `https://picsum.photos/seed/news_in_${id}_${idx}/800/450`;
        content += `<img src="${imgUrl}" loading="lazy" class="article-content-img" alt="Editorial Content Image">\n`;
        content += `<p>${paragraphTemplate}</p>\n<p>${paragraphTemplate}</p>\n\n`;
    });

    return content;
}

const newsData = [];

for (let i = 1; i <= 250; i++) {
    const categoryName = NEWS_CATEGORIES[Math.floor(Math.random() * NEWS_CATEGORIES.length)];
    const headline = SAMPLE_HEADLINES[Math.floor(Math.random() * SAMPLE_HEADLINES.length)];
    const location = SAMPLE_LOCATIONS[Math.floor(Math.random() * SAMPLE_LOCATIONS.length)];

    // Create random past time
    const pastMinutes = Math.floor(Math.random() * 4320); // up to 3 days
    const dateObj = new Date(Date.now() - pastMinutes * 60000);
    const timeString = pastMinutes < 60 ? `${pastMinutes} mins ago` : pastMinutes < 1440 ? `${Math.floor(pastMinutes / 60)} hours ago` : `${dateObj.toLocaleDateString()}`;

    // We use a high quality seed for Picsum that generates beautiful abstract/editorial photos
    const imageUrl = `https://picsum.photos/seed/news_${i}/800/600`;

    newsData.push({
        id: i.toString(),
        headline: `${headline} - Update ${i}`,
        summary: `A comprehensive overview detailing the implications and long-term effects of the recent developments concerning the ${categoryName.toLowerCase()} sector.`,
        category: categoryName,
        time: timeString,
        dateObj: dateObj,
        location: location,
        imageUrl: imageUrl,
        content: generateDummyContent(i), // passing ID to guarantee unique images
        isBreaking: Math.random() > 0.9 // 10% chance to be globally breaking
    });
}

// Sort by date descending
newsData.sort((a, b) => b.dateObj - a.dateObj);

// Helper functions to get data
const getNewsByCategory = (cat) => newsData.filter(n => n.category.toLowerCase() === cat.toLowerCase());
const getNewsById = (id) => newsData.find(n => n.id === id.toString());
const getLatestNews = (count) => newsData.slice(0, count);
const searchNews = (query) => newsData.filter(n => n.headline.toLowerCase().includes(query.toLowerCase()) || n.summary.toLowerCase().includes(query.toLowerCase()));

// Export for usage
window.NewsData = {
    all: newsData,
    categories: NEWS_CATEGORIES,
    getByCategory: getNewsByCategory,
    getById: getNewsById,
    getLatest: getLatestNews,
    search: searchNews
};
