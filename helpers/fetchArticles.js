const cheerio = require("cheerio");
const moment = require("moment");

// Identify ourselves honestly to the sites we collect from
const USER_AGENT = "mobatonnews-aggregator/1.0";
const TIMEOUT_MS = 20000;
const SUMMARY_LENGTH = 300;

async function download(url) {
  const response = await fetch(url, {
    headers: { "user-agent": USER_AGENT },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} from ${url}`);
  }
  return response.text();
}

// Only allow ordinary web addresses through to the pages and emails
function webURL(value, base) {
  if (!value) return undefined;
  try {
    const url = new URL(value.trim(), base);
    return /^https?:$/.test(url.protocol) ? url.href : undefined;
  } catch (error) {
    return undefined;
  }
}

function plainText(html) {
  const $ = cheerio.load(html || "");
  // WordPress footer: "The post X appeared first on Y."
  $("p")
    .filter((i, p) => /appeared first on/.test($(p).text()))
    .remove();
  return $.root()
    .text()
    // Keep a sign that the feed cut the text short
    .replace(/\[(…|\.\.\.)\]/g, "…")
    .replace(/\s+/g, " ")
    .trim()
    .substring(0, SUMMARY_LENGTH);
}

// Barbados is UTC-4 all year round
function barbadosDay(date) {
  return moment(date).utcOffset(-4).format("YYYY-MM-DD");
}

function parseRSS(xml) {
  const $ = cheerio.load(xml, { xmlMode: true });
  return $("item")
    .toArray()
    .map((element) => {
      const item = $(element);
      const description = item.children("description").text();
      const content = item.children("content\\:encoded").text();
      const published = new Date(item.children("pubDate").text());
      const image =
        item.find("media\\:content[medium='image']").attr("url") ||
        item.find("media\\:thumbnail").attr("url") ||
        cheerio.load(content || description)("img").attr("src");

      return {
        headline: item.children("title").text().trim(),
        link: webURL(item.children("link").text()),
        summary: plainText(description),
        imgURL: webURL(image),
        published: isNaN(published) ? new Date() : published,
      };
    });
}

// Business Barbados has no feed, so read the latest news list on its home page
function parseBusinessBarbados(html, baseURL) {
  const $ = cheerio.load(html);
  return $(".news-links")
    .toArray()
    .map((element) => {
      const item = $(element);
      const date = moment(item.find(".tag.date").text().trim(), "MMMM D, YYYY");

      return {
        // Some headlines start with an invisible zero-width character
        headline: item.find(".news_headline").text().replace(/‍/g, "").trim(),
        link: webURL(item.attr("href"), baseURL),
        published: date.isValid() ? date.hour(12).toDate() : new Date(),
      };
    });
}

const parsers = { rss: parseRSS, businessBarbados: parseBusinessBarbados };

async function fetchSite(site) {
  const body = await download(site.url);
  return parsers[site.type](body, site.url)
    .filter((article) => article.headline && article.link)
    .map((article) => ({
      ...article,
      date: barbadosDay(article.published),
      siteID: site.siteID,
      category: site.category,
      imgURL: site.hasImages === false ? undefined : article.imgURL,
    }));
}

// Collect from every site; one site failing does not stop the others.
// Returns articles oldest first so the newest are saved (and shown) last.
async function fetchArticles(sites) {
  const results = await Promise.allSettled(sites.map(fetchSite));
  const articles = [];

  results.forEach((result, i) => {
    const { siteName } = sites[i];
    if (result.status === "rejected") {
      console.log(`${siteName}: ${result.reason.message}`);
    } else {
      console.log(`${siteName}: ${result.value.length} articles found`);
      articles.push(...result.value);
    }
  });

  return articles.sort((a, b) => a.published - b.published);
}

module.exports = fetchArticles;
