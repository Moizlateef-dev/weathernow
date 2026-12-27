// ==========================================================
// WeatherNow — script.js
// Week 1: sample data only, no live API yet.
// In Week 2 the sampleData object below will be replaced
// with real data from a weather API fetch() call.
// ==========================================================

// ---------- Sample data for 3 cities ----------
// Temperatures are stored in Celsius. The °C/°F toggle
// converts them when showing them on the page.
const sampleData = {
  lahore: {
    name: "Lahore",
    condition: "sunny",        // also used as the CSS animation class
    conditionLabel: "Sunny",
    icon: "☀️",
    temp: 21,
    wind: 8,                   // km/h
    humidity: 45,              // percent
    forecast: [
      { day: "Mon", icon: "☀️", max: 22, min: 9 },
      { day: "Tue", icon: "☀️", max: 23, min: 10 },
      { day: "Wed", icon: "⛅", max: 21, min: 9 },
      { day: "Thu", icon: "☀️", max: 22, min: 8 },
      { day: "Fri", icon: "☀️", max: 20, min: 8 },
      { day: "Sat", icon: "⛅", max: 19, min: 7 },
      { day: "Sun", icon: "☀️", max: 21, min: 8 }
    ]
  },
  islamabad: {
    name: "Islamabad",
    condition: "cloudy",
    conditionLabel: "Cloudy",
    icon: "☁️",
    temp: 16,
    wind: 11,
    humidity: 58,
    forecast: [
      { day: "Mon", icon: "☁️", max: 17, min: 6 },
      { day: "Tue", icon: "⛅", max: 18, min: 7 },
      { day: "Wed", icon: "☁️", max: 16, min: 6 },
      { day: "Thu", icon: "🌧️", max: 14, min: 5 },
      { day: "Fri", icon: "⛅", max: 17, min: 6 },
      { day: "Sat", icon: "☀️", max: 19, min: 7 },
      { day: "Sun", icon: "⛅", max: 18, min: 7 }
    ]
  },
  murree: {
    name: "Murree",
    condition: "rain",
    conditionLabel: "Rain",
    icon: "🌧️",
    temp: 7,
    wind: 18,
    humidity: 86,
    forecast: [
      { day: "Mon", icon: "🌧️", max: 8, min: 2 },
      { day: "Tue", icon: "🌧️", max: 7, min: 1 },
      { day: "Wed", icon: "☁️", max: 9, min: 3 },
      { day: "Thu", icon: "🌧️", max: 8, min: 2 },
      { day: "Fri", icon: "🌨️", max: 6, min: 0 },
      { day: "Sat", icon: "⛅", max: 10, min: 3 },
      { day: "Sun", icon: "☁️", max: 9, min: 2 }
    ]
  }
};

// ---------- Page state ----------
let currentCity = "lahore"; // which city is on screen
let unit = "C";             // "C" for Celsius, "F" for Fahrenheit

// ---------- Grab the page elements we need ----------
const currentCard = document.getElementById("current-card");
const cityName = document.getElementById("current-city");
const currentIcon = document.getElementById("current-icon");
const currentTemp = document.getElementById("current-temp");
const currentCondition = document.getElementById("current-condition");
const currentWind = document.getElementById("current-wind");
const currentHumidity = document.getElementById("current-humidity");
const forecastRow = document.getElementById("forecast-row");
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchMessage = document.getElementById("search-message");
const themeToggle = document.getElementById("theme-toggle");
const unitToggle = document.getElementById("unit-toggle");

// ---------- Helper: format a Celsius temperature in the chosen unit ----------
function formatTemp(celsius) {
  if (unit === "F") {
    return Math.round(celsius * 9 / 5 + 32) + "°F";
  }
  return celsius + "°C";
}

// ---------- Show one city on the page ----------
function showCity(cityKey) {
  const city = sampleData[cityKey];
  currentCity = cityKey;

  // Fill the current-weather card
  cityName.textContent = city.name;
  currentIcon.textContent = city.icon;
  currentTemp.textContent = formatTemp(city.temp);
  currentCondition.textContent = city.conditionLabel;
  currentWind.textContent = city.wind + " km/h";
  currentHumidity.textContent = city.humidity + "%";

  // Switch the CSS animation to match the condition
  currentCard.className = "current-card " + city.condition;

  // Build the 7 forecast cards
  forecastRow.innerHTML = "";
  city.forecast.forEach(function (day) {
    const card = document.createElement("article");
    card.className = "forecast-card";
    card.innerHTML =
      '<p class="forecast-day">' + day.day + "</p>" +
      '<p class="forecast-icon" aria-hidden="true">' + day.icon + "</p>" +
      '<p class="forecast-temps">' +
        '<span class="forecast-max">' + formatTemp(day.max) + "</span> " +
        '<span class="forecast-min">' + formatTemp(day.min) + "</span>" +
      "</p>";
    forecastRow.appendChild(card);
  });
}

// ---------- Search: switch between the 3 sample cities ----------
searchForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const typed = cityInput.value.trim().toLowerCase();

  if (sampleData[typed]) {
    showCity(typed);
    searchMessage.textContent = "";
  } else if (typed === "") {
    searchMessage.textContent = "Type a city name first — try Lahore, Islamabad or Murree.";
  } else {
    searchMessage.textContent =
      "Sorry, sample data only has Lahore, Islamabad and Murree for now.";
  }
});

// ---------- Extra 1: day / night theme toggle ----------
themeToggle.addEventListener("click", function () {
  const isNight = document.body.classList.toggle("night");

  // Update the button so it always says what happens next
  themeToggle.textContent = isNight ? "☀️ Day" : "🌙 Night";
  themeToggle.setAttribute(
    "aria-label",
    isNight ? "Switch to day theme" : "Switch to night theme"
  );
});

// ---------- Extra 2: °C / °F toggle ----------
unitToggle.addEventListener("click", function () {
  unit = unit === "C" ? "F" : "C";

  unitToggle.textContent = unit === "C" ? "°F" : "°C";
  unitToggle.setAttribute(
    "aria-label",
    unit === "C"
      ? "Show temperatures in Fahrenheit"
      : "Show temperatures in Celsius"
  );

  // Re-draw the same city so every temperature converts
  showCity(currentCity);
});

// ---------- First load: show Lahore ----------
showCity(currentCity);
