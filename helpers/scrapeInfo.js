// Sources to collect news from. RSS feeds are preferred because they change far
// less often than page layouts. siteID must match helpers/siteInfo.js
//
// Not collected (checked December 2026):
//   Nation News (1)             - refuses automated requests
//   Loop News (2)               - site no longer resolves to working pages
//   Barbados Advocate (3)       - invalid security certificate
//   Barbados ICT (5)            - domain now redirects to an unrelated site
//   The Broad Street Journal (10) - site does not respond
module.exports = [
  {
    siteName: "Barbados Today",
    siteID: 0,
    type: "rss",
    url: "https://barbadostoday.bb/category/local-news/feed/",
  },
  {
    siteName: "Barbados Intl Business Assoc",
    siteID: 4,
    type: "rss",
    url: "https://biba.bb/feed/",
  },
  {
    siteName: "Business Barbados",
    siteID: 6,
    type: "businessBarbados",
    url: "https://businessbarbados.com/",
  },
  {
    siteName: "Government Info Service",
    siteID: 7,
    type: "rss",
    url: "https://gisbarbados.gov.bb/feed/",
  },
  {
    siteName: "CBC News",
    siteID: 8,
    type: "rss",
    url: "https://www.cbc.bb/category/local-news/feed/",
  },
  {
    siteName: "Barbados Reporter",
    siteID: 9,
    type: "rss",
    url: "https://www.bajanreporter.com/category/new/feed/",
  },
  // Only the main feed is open to automated requests on this site, and it
  // refuses to let other sites display its pictures
  {
    siteName: "Starcom Network News",
    siteID: 11,
    type: "rss",
    url: "https://starcomnetwork.net/feed/",
    hasImages: false,
  },
  // Sports feeds: the feeds above carry mostly local news
  {
    siteName: "Barbados Today (sports)",
    siteID: 0,
    category: "sports",
    type: "rss",
    url: "https://barbadostoday.bb/category/sports/feed/",
  },
  {
    siteName: "CBC News (sports)",
    siteID: 8,
    category: "sports",
    type: "rss",
    url: "https://www.cbc.bb/category/sports/feed/",
  },
  {
    siteName: "Barbados Reporter (sports)",
    siteID: 9,
    category: "sports",
    type: "rss",
    url: "https://www.bajanreporter.com/category/sports/feed/",
  },
];
