# Login and CRUD Changes

## What Was Added

The website now includes a simple login system and CRUD meal management.

CRUD means:

- Create: add a new meal.
- Read: view the meal cards on the page.
- Update: edit an existing meal.
- Delete: remove a meal.

## Login

Users can create their own account on the website by entering:

- name
- student email or ID
- password

After creating an account, the same student email or ID and password can be used to log in. After login, the CRUD manager appears in the meal finder section.

## Files Changed

- `index.html`: added the login area and CRUD form.
- `styles.css`: added styles for the login panel, user panel, CRUD form, and edit/delete buttons.
- `app.js`: added login, logout, saved meal data, add meal, edit meal, delete meal, and reset meal features.

## How the Login Works

This is a front-end account demo. The JavaScript stores created users in the browser using `localStorage`. When a user logs in, the JavaScript checks the saved account list for a matching student email or ID and password. This allows different users to create and use their own IDs.

## How CRUD Works

Meal records are stored in the browser using `localStorage`. When a user adds, edits, or deletes a meal, the JavaScript updates the meal array and saves the new version.

The important JavaScript functions are:

- `handleLogin()` checks the login details.
- `registerUser()` creates a new user account.
- `loginUser()` signs in a saved user account.
- `handleLogout()` logs the user out.
- `renderMeals()` displays all matching meal cards.
- `handleMealSubmit()` adds a new meal or updates an existing one.
- `editMeal()` fills the form with an existing meal.
- `deleteMeal()` removes a meal.
- `resetMeals()` restores the original meal list.

## Important Note

This login is suitable for a web development assignment demo. A real production website would need a backend server, database, encrypted passwords, and stronger security.
