// Use siteID to get siteName and URL - reverse function is found in scrape.js
module.exports = function siteInfo(siteID) {
  let siteInfo = {
    name: "",
    URL: "",
    icon: "",
    count: 12, //UPDATE WHENEVER ADDING A NEW SITE
  };
  switch (siteID) {
    case 0:
      siteInfo.name = "Barbados Today";
      siteInfo.URL = "https://barbadostoday.bb/";
      siteInfo.icon = "newspaper";
      break;
    case 1:
      siteInfo.name = "Nation News";
      siteInfo.URL = "http://www.nationnews.com/";
      siteInfo.icon = "newspaper";
      break;
    case 2:
      siteInfo.name = "Loop News";
      siteInfo.URL = "http://www.loopnewsbarbados.com/";
      siteInfo.icon = "newspaper";
      break;
    case 3:
      siteInfo.name = "Barbados Advocate";
      siteInfo.URL = "https://www.barbadosadvocate.com/";
      siteInfo.icon = "newspaper";
      break;
    case 4:
      siteInfo.name = "Barbados Intl Business Assoc";
      siteInfo.URL = "https://biba.bb/";
      siteInfo.icon = "briefcase";
      break;
    case 5:
      siteInfo.name = "Barbados ICT";
      siteInfo.URL = "#";
      siteInfo.icon = "laptop";
      break;
    case 6:
      siteInfo.name = "Business Barbados";
      siteInfo.URL = "https://businessbarbados.com/";
      siteInfo.icon = "briefcase";
      break;
    case 7:
      siteInfo.name = "Government Info Service";
      siteInfo.URL = "https://gisbarbados.gov.bb/top-stories/";
      siteInfo.icon = "bell";
      break;
    case 8:
      siteInfo.name = "CBC News";
      siteInfo.URL = "https://www.cbc.bb/category/local-news/";
      siteInfo.icon = "newspaper";
      break;
    case 9:
      siteInfo.name = "Barbados Reporter";
      siteInfo.URL = "https://www.bajanreporter.com/category/new/";
      siteInfo.icon = "newspaper";
      break;
    case 10:
      siteInfo.name = "The Broad Street Journal";
      siteInfo.URL = "https://www.broadstjournal.com/";
      siteInfo.icon = "newspaper";
      break;
    case 11:
      siteInfo.name = "Starcom Network News";
      siteInfo.URL = "https://starcomnetwork.net/starcom-network-news/";
      siteInfo.icon = "microphone";
      break;
    case 100:
      siteInfo.name = "Mobaton-a News";
      siteInfo.URL = "https://tranquil-mountain-25146.herokuapp.com/";
      siteInfo.icon = "newspaper";
      break;
  }
  return siteInfo;
};