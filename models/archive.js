const mongoose = require("mongoose");

//Environment variable setup
require("dotenv").config();

//Database config
var archiveSchema = new mongoose.Schema(
  {
    link: { type: String, trim: true },
    headline: { type: String, unique: true },
    date: { type: String, trim: true },
    summary: { type: String, trim: true },
    siteID: Number,
    // Set when a story comes from a feed for one topic, such as sports
    category: String,
    utcDate: Date,
    publishedAt: Date,
    imgURL: { type: String, trim: true },
  },
  { timestamps: { createdAt: "created_at" } }
);

archiveSchema.index({
  headline: "text",
});

module.exports = mongoose.model("Archive", archiveSchema);
