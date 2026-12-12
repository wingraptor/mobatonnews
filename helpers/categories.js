// Topic filters shown on the home page. News sites tag their stories
// differently, so stories are sorted by the words in the headline and summary.
const categories = [
  {
    slug: "business",
    name: "Business",
    title: "Business & Economy",
    words:
      "business(es)?|econom(y|ic)|bank(s|ing)?|invest(ing|ment|ments|ors?)?|trade|tax(es)?|compan(y|ies)|financ(e|ial)|industry|entrepreneurs?|insurance|revenue|employment|jobs",
  },
  {
    slug: "politics",
    name: "Politics",
    title: "Government & Politics",
    words:
      "government|govt|minister|parliament|elections?|opposition|senat(e|or)|policy|Mottley|DLP|BLP|cabinet|ambassador",
  },
  {
    slug: "sports",
    name: "Sports",
    title: "Sports",
    words:
      "sports?|cricket(ers?)?|football(ers?)?|netball|athlet(e|es|ic|ics)|tournament|championships?|wickets?|innings|Olympics?|T20|golf|volleyball|basketball|swimm(ers?|ing)",
  },
  {
    slug: "health",
    name: "Health",
    title: "Health",
    words:
      "health|healthcare|hospital|QEH|doctors?|nurses?|disease|medical|clinic|obesity|dengue|patients?|vaccin(e|es|ation)",
  },
  {
    slug: "crime",
    name: "Crime & Courts",
    title: "Crime & Courts",
    words:
      "court|police|charged|remand(ed)?|murder(ed)?|shooting|robbery|bail|jail(ed)?|crime|accused|magistrate|theft|stabb(ed|ing)|arrest(ed)?",
  },
  {
    slug: "culture",
    name: "Culture",
    title: "Culture & Entertainment",
    words:
      "cultur(e|al)|festival|music(al|ians?)?|artists?|arts|Crop Over|calypso(nians?)?|films?|movies?|heritage|concert|theatre|NCF|dance(rs?)?|literary|entertainment",
  },
];

categories.forEach((category) => {
  category.pattern = new RegExp(`\\b(${category.words})\\b`, "gi");
});

// A word in the headline is enough; in the summary alone it takes two,
// so that a passing mention does not file a story under a topic
function inCategory(article, category) {
  const count = (text) => ((text || "").match(category.pattern) || []).length;
  return (
    article.category === category.slug ||
    count(article.headline) * 2 + count(article.summary) >= 2
  );
}

module.exports = { categories, inCategory };
