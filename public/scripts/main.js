/********************************************************
Page Title and Highlighted Filter Depending on Page
*********************************************************/
const activeFilter = document.querySelector(
  `.filter-link[href="${window.location.pathname}"]`
);

if (activeFilter) {
  activeFilter.classList.add("active");
  document.querySelector("#page-name").innerHTML =
    `<h2>${activeFilter.dataset.title}</h2>`;
}

/*********************************************************
Dark Mode Toggle -- https://flaviocopes.com/dark-mode/
***********************************************************/
const darkModeButton = document.querySelector("#dark-mode-button");

// The button shows the theme you would switch to
function showThemeIcon() {
  const isLight = document.body.classList.contains("light-mode");
  darkModeButton.firstElementChild.className = `fas fa-${isLight ? "moon" : "sun"}`;
}

darkModeButton.addEventListener("click", function () {
  const mode = document.body.classList.contains("light-mode")
    ? "dark-mode"
    : "light-mode";
  document.body.className = mode;
  localStorage.setItem("mode", mode);
  showThemeIcon();
});

showThemeIcon();

/**********************************************************
Forms - Set Max Date of End Date Form Field to Current Date
*********************************************************/

// Select End Date Element
let endDate = document.getElementById("endDate");

// Generate current date in UTC format -- https://stackoverflow.com/a/35922073
let today = new Date().toISOString().slice(0, 10);

// Only when date is on element is on page
if (endDate) {
  // Set Max date Attr.
  endDate.setAttribute("max", today);

  // Ensures that endDate does not come before startDate
  document.querySelector("#startDate").addEventListener("input", function () {
    endDate.setAttribute("min", this.value);
  });
}

// When the user clicks on the button, scroll to the top of the document
function topFunction() {
  document.body.scrollTop = 0; // For Safari
  document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
}

// Alert for sites that have inaccurate dates
function dateInfo() {
  alert("Date search results may be inaccurate for this site");
}

// Show or hide the longer part of a day's search results
document.querySelectorAll(".articles-toggler").forEach((toggler) => {
  toggler.addEventListener("click", () => {
    const extras = toggler.parentElement.querySelectorAll(".extra-result");
    const show = extras[0].classList.contains("hidden");
    extras.forEach((item) => item.classList.toggle("hidden", !show));
    toggler.textContent = show ? "Show less" : "Show more";
  });
});
