// Database steps that order stories by when they were published, not by when
// they were collected: adding a feed must not push its stories above newer news.
// Stories saved before publishedAt existed fall back to their publication day.
module.exports = function newestFirst(limit) {
  return [
    {
      $addFields: {
        sortTime: {
          $ifNull: ["$publishedAt", { $ifNull: ["$utcDate", "$created_at"] }],
        },
      },
    },
    { $sort: { sortTime: -1 } },
    { $limit: limit },
  ];
};
