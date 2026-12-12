const express = require("express");
const router = express.Router();
const Archive = require("../models/archive");
const Data = require("../models/dataFeed");
const User = require("../models/user");
const newestFirst = require("../helpers/newestFirst");

// Home Page Route
router.get("/", async (req, res) => {
  // Extract email from Auth0 response
  let email;
  let favoriteArticleIds = [];
  if (req.user) email = req.user.emails[0].value;

  try {
    // Get data from api for weather, currency, oil prices etc.
    const widgetData = await Data.find({});
    // Query DB for user using their email address
    const user = await User.findOne({ email });

    // Get user specific favorite Article Ids
    if (user) favoriteArticleIds = user.favoriteArticles;

    // Query DB for articles data
    const latest = await Archive.aggregate(newestFirst(50));

    // Render homepage template
    res.status(200).render("home", {
      articles: [{ data: latest }],
      data: widgetData[0],
      favoriteArticleIds: favoriteArticleIds,
    });
  } catch (error) {
    console.log(error);
  }
});

module.exports = router;
