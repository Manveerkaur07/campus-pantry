# Campus Pantry - Code and Explanation

## Project Idea

Campus Pantry is a student food-support website. It helps students find low-cost meals, view nearby campus food-support locations, and calculate a weekly meal budget.

The project uses three main web development files:

- `index.html` creates the structure and content of the page.
- `styles.css` controls the colours, layout, spacing, responsive design, and visual appearance.
- `app.js` adds interactivity, including meal filtering, map location changes, and the budget calculator.

There is also an image asset:

- `assets/pantry-hero.svg` is the hero illustration shown at the top of the page.

## How to Run the Project

Open this file in a browser:

```text
index.html
```

Because this project uses plain HTML, CSS, and JavaScript, it does not need installation or a database.

## Main Features

1. Responsive navigation header
2. Hero section with project introduction
3. Statistics section
4. Meal finder with search, cost filter, and diet filter
5. Interactive support-location map
6. Weekly food budget calculator
7. Mobile-friendly layout

## File 1: index.html

### Explanation

The HTML file is the main page. It contains the header, navigation links, hero section, meal finder, support map, budget planner, and footer. It also connects the CSS file in the `<head>` and the JavaScript file before the closing `</body>` tag.

Important parts:

- `<header>` creates the sticky top navigation.
- `<section class="hero">` creates the first large introduction area.
- `<div id="mealGrid">` is empty at first because JavaScript fills it with meal cards.
- Buttons inside `.campus-map` are used by JavaScript to change the support-location information.
- Inputs inside the planner section are used by JavaScript to calculate the target cost per meal.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Campus Pantry</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <header class="app-header">
      <a class="brand" href="#top" aria-label="Campus Pantry home">
        <span class="brand-mark">CP</span>
        <span>Campus Pantry</span>
      </a>
      <nav class="main-nav" aria-label="Main navigation">
        <a href="#meals">Meals</a>
        <a href="#map">Support</a>
        <a href="#planner">Planner</a>
      </nav>
    </header>

    <main id="top">
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">Student food support made simple</p>
          <h1>Find affordable meals before the next class starts.</h1>
          <p>
            Campus Pantry helps students compare low-cost recipes, nearby
            food-support spots, and weekly spending in one calm dashboard.
          </p>
          <div class="hero-actions">
            <a class="primary-action" href="#meals">Browse meals</a>
            <a class="secondary-action" href="#planner">Plan budget</a>
          </div>
        </div>
        <div class="hero-visual" aria-label="Illustration of a student meal planner">
          <img src="assets/pantry-hero.svg" alt="A bright meal-planning dashboard with groceries and recipes" />
        </div>
      </section>

      <section class="stats" aria-label="Campus Pantry highlights">
        <article>
          <strong>$4.80</strong>
          <span>average recipe cost</span>
        </article>
        <article>
          <strong>18</strong>
          <span>support locations</span>
        </article>
        <article>
          <strong>25 min</strong>
          <span>average cook time</span>
        </article>
      </section>

      <section id="meals" class="section-shell">
        <div class="section-heading">
          <p class="eyebrow">Meal finder</p>
          <h2>Choose recipes by budget, time, and diet.</h2>
        </div>

        <div class="toolbar" aria-label="Meal filters">
          <label>
            Search
            <input id="searchInput" type="search" placeholder="rice, wrap, pasta..." />
          </label>
          <label>
            Max cost
            <select id="costFilter">
              <option value="all">Any cost</option>
              <option value="4">Under $4</option>
              <option value="6">Under $6</option>
              <option value="8">Under $8</option>
            </select>
          </label>
          <label>
            Diet
            <select id="dietFilter">
              <option value="all">All diets</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Vegan">Vegan</option>
              <option value="High protein">High protein</option>
            </select>
          </label>
        </div>

        <div id="mealGrid" class="meal-grid" aria-live="polite"></div>
      </section>

      <section id="map" class="support-band">
        <div class="section-heading">
          <p class="eyebrow">Nearby support</p>
          <h2>Food help without the awkward searching.</h2>
        </div>
        <div class="support-layout">
          <div class="campus-map" aria-label="Campus support map">
            <button class="map-pin active" data-place="Library Pantry" style="left: 54%; top: 28%">1</button>
            <button class="map-pin" data-place="Student Union Meals" style="left: 25%; top: 58%">2</button>
            <button class="map-pin" data-place="Community Fridge" style="left: 72%; top: 66%">3</button>
            <span class="path path-one"></span>
            <span class="path path-two"></span>
          </div>
          <article id="placeCard" class="place-card">
            <p class="eyebrow">Open today</p>
            <h3>Library Pantry</h3>
            <p>Free staples, fruit, cereal, and hygiene packs. Student ID required only for first visit.</p>
            <dl>
              <div><dt>Hours</dt><dd>10:00 AM - 4:00 PM</dd></div>
              <div><dt>Walk</dt><dd>6 minutes</dd></div>
            </dl>
          </article>
        </div>
      </section>

      <section id="planner" class="planner section-shell">
        <div class="section-heading">
          <p class="eyebrow">Weekly planner</p>
          <h2>Build a simple food budget.</h2>
        </div>
        <div class="planner-panel">
          <form class="budget-form">
            <label>
              Weekly food budget
              <input id="budgetInput" type="number" min="10" max="250" value="55" />
            </label>
            <label>
              Meals needed
              <input id="mealsInput" type="number" min="1" max="30" value="12" />
            </label>
          </form>
          <div class="budget-result" aria-live="polite">
            <span>Target per meal</span>
            <strong id="mealBudget">$4.58</strong>
            <p id="budgetMessage">You can build a balanced week using the low-cost recipe list.</p>
          </div>
        </div>
      </section>
    </main>

    <footer>
      <p>Campus Pantry - Web Development Project</p>
      <a href="#top">Back to top</a>
    </footer>

    <script src="app.js"></script>
  </body>
</html>
```

## File 2: styles.css

### Explanation

The CSS file controls how the page looks. It uses CSS variables in `:root` so colours and shadows can be reused across the whole project.

Important parts:

- `.app-header` makes the navigation stay at the top while scrolling.
- `.hero` uses CSS Grid to place text and image side by side on large screens.
- `.meal-grid` displays meal cards in columns.
- `.campus-map` creates the visual map design using CSS backgrounds and positioned buttons.
- `@media` queries make the website responsive on tablets and phones.

```css
:root {
  --ink: #202124;
  --muted: #667085;
  --line: #dde5df;
  --paper: #fbfcf7;
  --mint: #dff4e7;
  --green: #2f7d4f;
  --green-dark: #215c3d;
  --coral: #ee735b;
  --sun: #f6c65b;
  --sky: #d9ecff;
  --white: #ffffff;
  --shadow: 0 18px 45px rgba(34, 51, 44, 0.12);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  line-height: 1.5;
}

a {
  color: inherit;
  text-decoration: none;
}

img {
  display: block;
  max-width: 100%;
}

.app-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 16px clamp(18px, 5vw, 64px);
  background: rgba(251, 252, 247, 0.92);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(16px);
}

.brand,
.main-nav {
  display: flex;
  align-items: center;
}

.brand {
  gap: 10px;
  font-weight: 800;
}

.brand-mark {
  display: grid;
  width: 38px;
  height: 38px;
  place-items: center;
  border-radius: 8px;
  background: var(--green);
  color: var(--white);
  font-size: 0.8rem;
}

.main-nav {
  gap: clamp(12px, 3vw, 30px);
  color: var(--muted);
  font-weight: 700;
}

.main-nav a:hover {
  color: var(--green-dark);
}

.hero {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(320px, 1.05fr);
  align-items: center;
  gap: clamp(26px, 5vw, 68px);
  min-height: calc(100vh - 74px);
  padding: clamp(40px, 7vw, 84px) clamp(18px, 5vw, 64px) 36px;
}

.hero-copy {
  max-width: 680px;
}

.eyebrow {
  margin: 0 0 10px;
  color: var(--green);
  font-size: 0.78rem;
  font-weight: 850;
  letter-spacing: 0;
  text-transform: uppercase;
}

h1,
h2,
h3,
p {
  overflow-wrap: break-word;
}

h1 {
  margin: 0;
  max-width: 720px;
  font-size: clamp(2.5rem, 8vw, 5.6rem);
  line-height: 0.96;
  letter-spacing: 0;
}

.hero-copy > p:not(.eyebrow) {
  max-width: 610px;
  margin: 22px 0 0;
  color: #46564d;
  font-size: clamp(1rem, 2vw, 1.25rem);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
}

.primary-action,
.secondary-action {
  display: inline-flex;
  min-height: 48px;
  align-items: center;
  justify-content: center;
  padding: 12px 18px;
  border-radius: 8px;
  font-weight: 800;
}

.primary-action {
  background: var(--green-dark);
  color: var(--white);
}

.secondary-action {
  border: 1px solid var(--line);
  background: var(--white);
}

.hero-visual {
  border-radius: 8px;
  background: linear-gradient(135deg, var(--mint), var(--sky));
  box-shadow: var(--shadow);
  overflow: hidden;
}

.stats,
.section-shell,
.support-band,
footer {
  padding-right: clamp(18px, 5vw, 64px);
  padding-left: clamp(18px, 5vw, 64px);
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background: var(--line);
  border-block: 1px solid var(--line);
}

.stats article {
  padding: clamp(18px, 4vw, 34px);
  background: var(--white);
}

.stats strong {
  display: block;
  color: var(--green-dark);
  font-size: clamp(1.8rem, 4vw, 3.2rem);
  line-height: 1;
}

.stats span {
  color: var(--muted);
  font-weight: 700;
}

.section-shell,
.support-band {
  padding-top: clamp(52px, 8vw, 96px);
  padding-bottom: clamp(52px, 8vw, 96px);
}

.section-heading {
  max-width: 760px;
  margin-bottom: 24px;
}

h2 {
  margin: 0;
  font-size: clamp(2rem, 5vw, 3.6rem);
  line-height: 1;
  letter-spacing: 0;
}

.toolbar {
  display: grid;
  grid-template-columns: minmax(220px, 1fr) repeat(2, minmax(160px, 220px));
  gap: 12px;
  margin-bottom: 20px;
}

label {
  display: grid;
  gap: 7px;
  color: #334238;
  font-size: 0.85rem;
  font-weight: 800;
}

input,
select {
  min-height: 46px;
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--white);
  color: var(--ink);
  font: inherit;
  font-weight: 650;
  padding: 10px 12px;
}

.meal-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.empty-state {
  grid-column: 1 / -1;
  margin: 0;
  padding: 24px;
  border: 1px dashed #b8c9be;
  border-radius: 8px;
  background: var(--white);
  color: var(--muted);
  font-weight: 750;
}

.meal-card {
  display: grid;
  min-height: 330px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--white);
  overflow: hidden;
}

.meal-art {
  display: grid;
  min-height: 138px;
  place-items: end start;
  padding: 14px;
  background: var(--card-bg);
}

.meal-art span {
  display: inline-grid;
  width: 68px;
  height: 68px;
  place-items: center;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.8);
  font-size: 2rem;
}

.meal-body {
  display: grid;
  gap: 12px;
  padding: 18px;
}

.meal-body h3 {
  margin: 0;
  font-size: 1.35rem;
  line-height: 1.12;
}

.meal-body p {
  margin: 0;
  color: var(--muted);
}

.meal-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.meal-meta span {
  padding: 6px 9px;
  border-radius: 999px;
  background: #f2f6f3;
  color: #445149;
  font-size: 0.8rem;
  font-weight: 800;
}

.support-band {
  background: #eef7f1;
}

.support-layout {
  display: grid;
  grid-template-columns: minmax(280px, 1fr) minmax(260px, 420px);
  gap: 18px;
  align-items: stretch;
}

.campus-map {
  position: relative;
  min-height: 390px;
  border: 1px solid #cfe2d5;
  border-radius: 8px;
  background:
    linear-gradient(90deg, rgba(255, 255, 255, 0.52) 1px, transparent 1px),
    linear-gradient(rgba(255, 255, 255, 0.52) 1px, transparent 1px),
    linear-gradient(135deg, #cfead9, #d9ecff);
  background-size: 42px 42px, 42px 42px, cover;
  overflow: hidden;
}

.campus-map::before,
.campus-map::after {
  content: "";
  position: absolute;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.55);
}

.campus-map::before {
  inset: 16% 60% 18% 10%;
}

.campus-map::after {
  inset: 18% 13% 48% 62%;
}

.map-pin {
  position: absolute;
  z-index: 2;
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: var(--white);
  box-shadow: 0 8px 20px rgba(29, 55, 40, 0.18);
  color: var(--green-dark);
  cursor: pointer;
  font-weight: 900;
  transform: translate(-50%, -50%);
}

.map-pin.active {
  background: var(--coral);
  color: var(--white);
}

.path {
  position: absolute;
  z-index: 1;
  display: block;
  height: 8px;
  border-radius: 999px;
  background: rgba(47, 125, 79, 0.32);
}

.path-one {
  left: 28%;
  top: 43%;
  width: 29%;
  transform: rotate(-27deg);
}

.path-two {
  left: 49%;
  top: 55%;
  width: 27%;
  transform: rotate(24deg);
}

.place-card,
.planner-panel {
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--white);
  box-shadow: var(--shadow);
}

.place-card {
  padding: clamp(22px, 4vw, 34px);
}

.place-card h3 {
  margin: 0;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  line-height: 1;
}

.place-card p:not(.eyebrow) {
  color: var(--muted);
}

dl {
  display: grid;
  gap: 12px;
  margin: 24px 0 0;
}

dl div {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  padding-top: 12px;
  border-top: 1px solid var(--line);
}

dt {
  color: var(--muted);
  font-weight: 800;
}

dd {
  margin: 0;
  text-align: right;
  font-weight: 900;
}

.planner-panel {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  padding: clamp(18px, 3vw, 28px);
}

.budget-form {
  display: grid;
  gap: 14px;
}

.budget-result {
  display: grid;
  align-content: center;
  min-height: 200px;
  padding: 24px;
  border-radius: 8px;
  background: var(--green-dark);
  color: var(--white);
}

.budget-result span {
  font-weight: 850;
}

.budget-result strong {
  display: block;
  font-size: clamp(2.6rem, 7vw, 5rem);
  line-height: 1;
}

.budget-result p {
  margin: 12px 0 0;
  color: rgba(255, 255, 255, 0.82);
}

footer {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  padding-top: 24px;
  padding-bottom: 24px;
  border-top: 1px solid var(--line);
  color: var(--muted);
  font-weight: 700;
}

footer p {
  margin: 0;
}

@media (max-width: 900px) {
  .hero,
  .support-layout,
  .planner-panel {
    grid-template-columns: 1fr;
  }

  .hero {
    min-height: auto;
  }

  .toolbar,
  .meal-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 640px) {
  .app-header,
  footer {
    align-items: flex-start;
    flex-direction: column;
  }

  .main-nav {
    width: 100%;
    justify-content: space-between;
  }

  .stats,
  .toolbar,
  .meal-grid {
    grid-template-columns: 1fr;
  }

  h1 {
    font-size: clamp(2.35rem, 15vw, 4rem);
  }

  .hero-actions a {
    width: 100%;
  }
}
```

## File 3: app.js

### Explanation

The JavaScript file makes the website interactive.

Important parts:

- `meals` is an array of recipe objects. Each object stores the meal name, cost, time, diet type, summary, icon, and card colour.
- `places` is an object that stores information for each support location on the map.
- `renderMeals()` reads the filter inputs and displays only the matching meals.
- `createMealCard()` creates the HTML for each meal card.
- `updatePlace()` changes the support-location card when a map button is clicked.
- `updateBudget()` calculates the target amount per meal by dividing the weekly budget by the number of meals.
- Event listeners run these functions when the user types, changes filters, clicks map buttons, or edits the budget fields.

```javascript
const meals = [
  {
    name: "Lentil Rice Bowl",
    cost: 3.2,
    time: 22,
    diet: "Vegan",
    summary: "Warm rice, lentils, spinach, lemon, and a quick yoghurt-free tahini dressing.",
    icon: "🥗",
    bg: "#dff4e7"
  },
  {
    name: "Egg Fried Noodles",
    cost: 4.4,
    time: 16,
    diet: "High protein",
    summary: "Fast noodles with egg, frozen vegetables, soy sauce, and sesame.",
    icon: "🍜",
    bg: "#f8dfb0"
  },
  {
    name: "Bean Quesadilla",
    cost: 3.85,
    time: 14,
    diet: "Vegetarian",
    summary: "Toasted wrap with beans, cheese, corn, salsa, and crisp lettuce.",
    icon: "🌯",
    bg: "#ffd8cf"
  },
  {
    name: "Tuna Potato Plate",
    cost: 5.65,
    time: 18,
    diet: "High protein",
    summary: "Microwave potato with tuna, peas, yoghurt, herbs, and pepper.",
    icon: "🥔",
    bg: "#d9ecff"
  },
  {
    name: "Tomato Pasta Pot",
    cost: 4.95,
    time: 24,
    diet: "Vegetarian",
    summary: "One-pot pasta with tomato, garlic, chickpeas, and baby spinach.",
    icon: "🍝",
    bg: "#f6c65b"
  },
  {
    name: "Peanut Tofu Stir Fry",
    cost: 6.75,
    time: 26,
    diet: "Vegan",
    summary: "Tofu, cabbage, carrots, rice, and a pantry peanut sauce.",
    icon: "🍛",
    bg: "#cbe5da"
  }
];

const places = {
  "Library Pantry": {
    label: "Open today",
    title: "Library Pantry",
    text: "Free staples, fruit, cereal, and hygiene packs. Student ID required only for first visit.",
    hours: "10:00 AM - 4:00 PM",
    walk: "6 minutes"
  },
  "Student Union Meals": {
    label: "Low-cost lunch",
    title: "Student Union Meals",
    text: "Fresh vegetarian and halal-friendly lunches for students who need a reliable midday option.",
    hours: "11:30 AM - 2:30 PM",
    walk: "4 minutes"
  },
  "Community Fridge": {
    label: "Take what you need",
    title: "Community Fridge",
    text: "Donated groceries, ready-to-heat meals, bakery items, and fresh produce restocked daily.",
    hours: "8:00 AM - 7:00 PM",
    walk: "9 minutes"
  }
};

const mealGrid = document.querySelector("#mealGrid");
const searchInput = document.querySelector("#searchInput");
const costFilter = document.querySelector("#costFilter");
const dietFilter = document.querySelector("#dietFilter");
const placeCard = document.querySelector("#placeCard");
const budgetInput = document.querySelector("#budgetInput");
const mealsInput = document.querySelector("#mealsInput");
const mealBudget = document.querySelector("#mealBudget");
const budgetMessage = document.querySelector("#budgetMessage");

function renderMeals() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const maxCost = costFilter.value === "all" ? Infinity : Number(costFilter.value);
  const selectedDiet = dietFilter.value;

  const filteredMeals = meals.filter((meal) => {
    const matchesSearch =
      meal.name.toLowerCase().includes(searchTerm) ||
      meal.summary.toLowerCase().includes(searchTerm);
    const matchesCost = meal.cost <= maxCost;
    const matchesDiet = selectedDiet === "all" || meal.diet === selectedDiet;
    return matchesSearch && matchesCost && matchesDiet;
  });

  mealGrid.innerHTML = filteredMeals.length
    ? filteredMeals.map(createMealCard).join("")
    : `<p class="empty-state">No meals match those filters yet. Try a higher budget or another diet option.</p>`;
}

function createMealCard(meal) {
  return `
    <article class="meal-card">
      <div class="meal-art" style="--card-bg: ${meal.bg}">
        <span aria-hidden="true">${meal.icon}</span>
      </div>
      <div class="meal-body">
        <h3>${meal.name}</h3>
        <p>${meal.summary}</p>
        <div class="meal-meta" aria-label="Meal details">
          <span>$${meal.cost.toFixed(2)}</span>
          <span>${meal.time} min</span>
          <span>${meal.diet}</span>
        </div>
      </div>
    </article>
  `;
}

function updatePlace(placeName) {
  const place = places[placeName];
  placeCard.innerHTML = `
    <p class="eyebrow">${place.label}</p>
    <h3>${place.title}</h3>
    <p>${place.text}</p>
    <dl>
      <div><dt>Hours</dt><dd>${place.hours}</dd></div>
      <div><dt>Walk</dt><dd>${place.walk}</dd></div>
    </dl>
  `;
}

function updateBudget() {
  const budget = Number(budgetInput.value);
  const mealCount = Number(mealsInput.value);
  const target = budget / mealCount;

  mealBudget.textContent = `$${target.toFixed(2)}`;

  if (target < 4) {
    budgetMessage.textContent = "Use pantry staples first and choose the under-$4 recipe filter.";
  } else if (target < 7) {
    budgetMessage.textContent = "You can build a balanced week using the low-cost recipe list.";
  } else {
    budgetMessage.textContent = "You have room for fresh produce, protein, and a few convenience meals.";
  }
}

[searchInput, costFilter, dietFilter].forEach((control) => {
  control.addEventListener("input", renderMeals);
});

document.querySelectorAll(".map-pin").forEach((pin) => {
  pin.addEventListener("click", () => {
    document.querySelectorAll(".map-pin").forEach((item) => item.classList.remove("active"));
    pin.classList.add("active");
    updatePlace(pin.dataset.place);
  });
});

[budgetInput, mealsInput].forEach((control) => {
  control.addEventListener("input", updateBudget);
});

renderMeals();
updateBudget();
```

## Short Project Summary for Submission

Campus Pantry is a responsive web application designed for students who need quick access to affordable food options. The website includes a meal finder, support-location map, and weekly budget calculator. HTML is used for structure, CSS is used for layout and responsive styling, and JavaScript is used to make the page interactive.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Responsive design with CSS Grid and media queries
- SVG image asset
