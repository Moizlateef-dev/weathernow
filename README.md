# WeatherNow 🌤️

A simple weather dashboard built with HTML, CSS and vanilla JavaScript.
Week 1 project for the SkillMe Full Stack Engineer internship.

## What it does

- Search form with a visible label, text input and Search button
- Large current-weather card: city, temperature, condition, emoji icon, wind speed and humidity
- 7 forecast cards (day, icon, max/min temperature) sharing one `.forecast-card` class
- Flexbox, `gap` and CSS variables; semantic HTML; no inline styles
- On small screens the forecast row scrolls horizontally

### Extras

1. **Day/night theme toggle** — CSS variables swap between a calm day theme and a dark night theme
2. **°C/°F toggle** — converts the current temperature and every forecast max/min
3. **Light CSS-only animations** on the current card: pulsing sun (sunny), drifting clouds (cloudy), falling drops (rain)

Search switches between 3 sample cities — **Lahore** (sunny), **Islamabad** (cloudy) and **Murree** (rain) — and shows a friendly message for any other name. Controls are keyboard-friendly and `prefers-reduced-motion` is respected.

## How to run

Open `index.html` in any browser. No build step, no libraries, no internet needed.

## Week 2 plan

Sample data lives in one `sampleData` object at the top of `script.js`. In Week 2 it will be replaced with live data from a weather API `fetch()` call — the layout and rendering code stay the same.
