const express = require("express");
const router = express.Router();
const Archive = require("../models/archive");
const Data = require("../models/dataFeed");
const moment = require("moment");
const User = require("../models/user");
const { categories, inCategory } = require("../helpers/categories");
const newestFirst = require("../helpers/newestFirst");

// How far back to look for stories in a category
const CATEGORY_SEARCH_LIMIT = 1000;

router.get("/:filterValue", async (req, res) => {
  // Extract email from Auth0 response
  let email;
  if (req.user) email = req.user.emails[0].value;
  let filterValue = req.params.filterValue;
  let queryFilter;

  let favoriteArticleIds = [];
  const user = await User.findOne({ email });
  // If user has account, retrieve favorited articles
  if (user) {
    favoriteArticleIds = user.favoriteArticles;
  }

  if (filterValue === "daily") {
    queryFilter = {
      $match: {
        utcDate: {
          $gte: new Date(
            moment().utc().subtract(4, "hours").startOf("day").format()
          ),
          $lte: new Date(
            moment().utc().subtract(4, "hours").endOf("day").format()
          ),
        },
      },
    };
  } else if (filterValue === "yesterday") {
    queryFilter = {
      $match: {
        utcDate: {
          $gte: new Date(
            moment()
              .utc()
              .subtract(4, "hours")
              .subtract(1, "day")
              .startOf("day")
              .format()
          ),
          $lte: new Date(
            moment()
              .utc()
              .subtract(4, "hours")
              .subtract(1, "day")
              .endOf("day")
              .format()
          ),
        },
      },
    };
  }

  const category = categories.find(({ slug }) => slug === filterValue);
  if (!queryFilter && !category) {
    return res.status(404).render("404");
  }

  try {
    // Get data from api for weather, currency, oil prices etc.
    const widgetData = await Data.find({});
    let matches;
    if (category) {
      const recent = await Archive.aggregate(
        newestFirst(CATEGORY_SEARCH_LIMIT)
      );
      matches = recent.filter((item) => inCategory(item, category)).slice(0, 50);
    } else {
      // Filter articles according to page clicked
      matches = await Archive.aggregate([queryFilter, ...newestFirst(50)]);
    }
    const articles = [{ data: matches }];
    // Render homepage template
    res.status(200).render("home", {
      // Object property shorthand for articles:articles
      articles,
      data: widgetData[0],
      favoriteArticleIds,
    });
  } catch (error) {
    console.log(error);
    res.status(404).render("404");
  }
});

module.exports = router;
