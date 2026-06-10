const defaultMeals = [
  {
    id: "meal-1",
    name: "Lentil Rice Bowl",
    cost: 3.2,
    time: 22,
    diet: "Vegan",
    summary: "Warm rice, lentils, spinach, lemon, and a quick yoghurt-free tahini dressing.",
    icon: "🥗",
    bg: "#dff4e7"
  },
  {
    id: "meal-2",
    name: "Egg Fried Noodles",
    cost: 4.4,
    time: 16,
    diet: "High protein",
    summary: "Fast noodles with egg, frozen vegetables, soy sauce, and sesame.",
    icon: "🍜",
    bg: "#f8dfb0"
  },
  {
    id: "meal-3",
    name: "Bean Quesadilla",
    cost: 3.85,
    time: 14,
    diet: "Vegetarian",
    summary: "Toasted wrap with beans, cheese, corn, salsa, and crisp lettuce.",
    icon: "🌯",
    bg: "#ffd8cf"
  },
  {
    id: "meal-4",
    name: "Tuna Potato Plate",
    cost: 5.65,
    time: 18,
    diet: "High protein",
    summary: "Microwave potato with tuna, peas, yoghurt, herbs, and pepper.",
    icon: "🥔",
    bg: "#d9ecff"
  },
  {
    id: "meal-5",
    name: "Tomato Pasta Pot",
    cost: 4.95,
    time: 24,
    diet: "Vegetarian",
    summary: "One-pot pasta with tomato, garlic, chickpeas, and baby spinach.",
    icon: "🍝",
    bg: "#f6c65b"
  },
  {
    id: "meal-6",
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

const storageKeys = {
  meals: "campusPantryMeals",
  users: "campusPantryUsers",
  currentUser: "campusPantryCurrentUser"
};

let meals = loadMeals();
let users = loadUsers();
let currentUser = loadCurrentUser();
let isLoggedIn = Boolean(currentUser);

const mealGrid = document.querySelector("#mealGrid");
const searchInput = document.querySelector("#searchInput");
const costFilter = document.querySelector("#costFilter");
const dietFilter = document.querySelector("#dietFilter");
const placeCard = document.querySelector("#placeCard");
const budgetInput = document.querySelector("#budgetInput");
const mealsInput = document.querySelector("#mealsInput");
const mealBudget = document.querySelector("#mealBudget");
const budgetMessage = document.querySelector("#budgetMessage");
const loginForm = document.querySelector("#loginForm");
const nameInput = document.querySelector("#nameInput");
const emailInput = document.querySelector("#emailInput");
const passwordInput = document.querySelector("#passwordInput");
const loginMessage = document.querySelector("#loginMessage");
const userPanel = document.querySelector("#userPanel");
const userName = document.querySelector("#userName");
const logoutButton = document.querySelector("#logoutButton");
const crudPanel = document.querySelector("#crudPanel");
const mealForm = document.querySelector("#mealForm");
const mealIdInput = document.querySelector("#mealIdInput");
const mealNameInput = document.querySelector("#mealNameInput");
const mealCostInput = document.querySelector("#mealCostInput");
const mealTimeInput = document.querySelector("#mealTimeInput");
const mealDietInput = document.querySelector("#mealDietInput");
const mealSummaryInput = document.querySelector("#mealSummaryInput");
const mealIconInput = document.querySelector("#mealIconInput");
const mealColorInput = document.querySelector("#mealColorInput");
const saveMealButton = document.querySelector("#saveMealButton");
const cancelEditButton = document.querySelector("#cancelEditButton");
const resetMealsButton = document.querySelector("#resetMealsButton");
const crudMessage = document.querySelector("#crudMessage");

function loadMeals() {
  const savedMeals = localStorage.getItem(storageKeys.meals);

  if (!savedMeals) {
    return [...defaultMeals];
  }

  try {
    const parsedMeals = JSON.parse(savedMeals);
    return Array.isArray(parsedMeals) ? parsedMeals : [...defaultMeals];
  } catch {
    return [...defaultMeals];
  }
}

function saveMeals() {
  localStorage.setItem(storageKeys.meals, JSON.stringify(meals));
}

function loadUsers() {
  const savedUsers = localStorage.getItem(storageKeys.users);

  if (!savedUsers) {
    return [];
  }

  try {
    const parsedUsers = JSON.parse(savedUsers);
    return Array.isArray(parsedUsers) ? parsedUsers : [];
  } catch {
    return [];
  }
}

function saveUsers() {
  localStorage.setItem(storageKeys.users, JSON.stringify(users));
}

function loadCurrentUser() {
  const savedUser = localStorage.getItem(storageKeys.currentUser);

  if (!savedUser) {
    return null;
  }

  try {
    return JSON.parse(savedUser);
  } catch {
    return null;
  }
}

function saveCurrentUser(user) {
  currentUser = user;
  localStorage.setItem(storageKeys.currentUser, JSON.stringify(user));
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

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
  const adminActions = isLoggedIn
    ? `
      <div class="meal-card-actions">
        <button class="small-action" type="button" data-action="edit" data-id="${meal.id}">Edit</button>
        <button class="small-action danger-action" type="button" data-action="delete" data-id="${meal.id}">Delete</button>
      </div>
    `
    : "";

  return `
    <article class="meal-card">
      <div class="meal-art" style="--card-bg: ${escapeHTML(meal.bg)}">
        <span aria-hidden="true">${escapeHTML(meal.icon)}</span>
      </div>
      <div class="meal-body">
        <h3>${escapeHTML(meal.name)}</h3>
        <p>${escapeHTML(meal.summary)}</p>
        <div class="meal-meta" aria-label="Meal details">
          <span>$${Number(meal.cost).toFixed(2)}</span>
          <span>${Number(meal.time)} min</span>
          <span>${escapeHTML(meal.diet)}</span>
        </div>
        ${adminActions}
      </div>
    </article>
  `;
}

function updateAuthView() {
  loginForm.hidden = isLoggedIn;
  userPanel.hidden = !isLoggedIn;
  crudPanel.hidden = !isLoggedIn;

  if (isLoggedIn) {
    userName.textContent = currentUser?.name || currentUser?.email || "Student user";
    crudMessage.textContent = "You can create, edit, and delete meal records.";
  } else {
    loginMessage.textContent = "Create an account with your own student ID, then log in.";
    clearMealForm();
  }

  renderMeals();
}

function handleLogin(event) {
  event.preventDefault();

  const authAction = event.submitter?.value || "login";
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || password.length < 4) {
    loginMessage.textContent = "Enter your student ID and a password with at least 4 characters.";
    return;
  }

  if (authAction === "register") {
    registerUser(name, email, password);
    return;
  }

  loginUser(email, password);
}

function registerUser(name, email, password) {
  const existingUser = users.find((user) => user.email.toLowerCase() === email.toLowerCase());

  if (existingUser) {
    loginMessage.textContent = "This ID already has an account. Please log in instead.";
    return;
  }

  const newUser = {
    id: `user-${Date.now()}`,
    name: name || email,
    email,
    password
  };

  users = [...users, newUser];
  saveUsers();
  saveCurrentUser({ id: newUser.id, name: newUser.name, email: newUser.email });
  isLoggedIn = true;
  loginMessage.textContent = "Account created successfully.";
  passwordInput.value = "";
  updateAuthView();
}

function loginUser(email, password) {
  const user = users.find(
    (item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password
  );

  if (!user) {
    loginMessage.textContent = "Login failed. Check your student ID and password, or create an account first.";
    return;
  }

  saveCurrentUser({ id: user.id, name: user.name, email: user.email });
  isLoggedIn = true;
  loginMessage.textContent = "Login successful.";
  passwordInput.value = "";
  updateAuthView();
}

function handleLogout() {
  isLoggedIn = false;
  currentUser = null;
  localStorage.removeItem(storageKeys.currentUser);
  updateAuthView();
}

function handleMealSubmit(event) {
  event.preventDefault();

  const mealData = {
    id: mealIdInput.value || `meal-${Date.now()}`,
    name: mealNameInput.value.trim(),
    cost: Number(mealCostInput.value),
    time: Number(mealTimeInput.value),
    diet: mealDietInput.value,
    summary: mealSummaryInput.value.trim(),
    icon: mealIconInput.value.trim() || "🍽️",
    bg: mealColorInput.value
  };

  if (!mealData.name || !mealData.summary || mealData.cost <= 0 || mealData.time <= 0) {
    crudMessage.textContent = "Please complete all meal fields with valid values.";
    return;
  }

  const existingMealIndex = meals.findIndex((meal) => meal.id === mealData.id);

  if (existingMealIndex >= 0) {
    meals[existingMealIndex] = mealData;
    crudMessage.textContent = "Meal updated successfully.";
  } else {
    meals = [mealData, ...meals];
    crudMessage.textContent = "New meal added successfully.";
  }

  saveMeals();
  clearMealForm();
  renderMeals();
}

function editMeal(mealId) {
  const meal = meals.find((item) => item.id === mealId);

  if (!meal) {
    return;
  }

  mealIdInput.value = meal.id;
  mealNameInput.value = meal.name;
  mealCostInput.value = meal.cost;
  mealTimeInput.value = meal.time;
  mealDietInput.value = meal.diet;
  mealSummaryInput.value = meal.summary;
  mealIconInput.value = meal.icon;
  mealColorInput.value = meal.bg;
  saveMealButton.textContent = "Update meal";
  cancelEditButton.hidden = false;
  crudMessage.textContent = `Editing ${meal.name}.`;
  mealForm.scrollIntoView({ behavior: "smooth", block: "center" });
}

function deleteMeal(mealId) {
  meals = meals.filter((item) => item.id !== mealId);
  saveMeals();
  clearMealForm();
  renderMeals();
  crudMessage.textContent = "Meal deleted successfully.";
}

function clearMealForm() {
  mealForm.reset();
  mealIdInput.value = "";
  mealIconInput.value = "🥪";
  mealColorInput.value = "#dff4e7";
  saveMealButton.textContent = "Add meal";
  cancelEditButton.hidden = true;
}

function resetMeals() {
  meals = [...defaultMeals];
  saveMeals();
  clearMealForm();
  renderMeals();
  crudMessage.textContent = "Meals have been reset to the original list.";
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

loginForm.addEventListener("submit", handleLogin);
logoutButton.addEventListener("click", handleLogout);
mealForm.addEventListener("submit", handleMealSubmit);
cancelEditButton.addEventListener("click", clearMealForm);
resetMealsButton.addEventListener("click", resetMeals);

mealGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");

  if (!button || !isLoggedIn) {
    return;
  }

  if (button.dataset.action === "edit") {
    editMeal(button.dataset.id);
  }

  if (button.dataset.action === "delete") {
    deleteMeal(button.dataset.id);
  }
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

updateAuthView();
updateBudget();
