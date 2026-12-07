// Lab 7 & 8: Campus Cafe page (index.html).
// AI use: I used Claude to draft this code and the other JS files, then read
// through every line, tested each feature in the browser and the Console,
// and can explain how each part works.

// PART B: CHANGE THE PAGE

// Set the page heading with textContent.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "UTM Campus Cafe";

// Hide note button: toggles d-none on #note, its own text, and aria-expanded.
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

noteBtn.addEventListener("click", () => {
  const isHidden = note.classList.toggle("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!isHidden));
});

// Dark mode button: switches data-bs-theme on <html>, its text, and aria-pressed.
const html = document.documentElement;
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
  const isDark = html.getAttribute("data-bs-theme") === "dark";
  const newTheme = isDark ? "light" : "dark";
  html.setAttribute("data-bs-theme", newTheme);
  themeBtn.textContent = newTheme === "dark" ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", String(newTheme === "dark"));
});
