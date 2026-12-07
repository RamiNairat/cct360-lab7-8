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

// PART C: CARDS FROM THE ARRAY

const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const count = document.querySelector("#count");

// Returns a price label: "Free" for 0, "Under $5" below 5, otherwise "$" and the price.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  }
  return `$${price}`;
}

// Returns the HTML for one menu card.
function cardHTML(item) {
  return `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="h5 card-title">${item.title}</h2>
          <p class="card-text mb-1">${item.category}</p>
          <p class="card-text">${priceLabel(item.price)}</p>
          <button type="button" class="btn-subtle theme-secondary save-btn" data-id="${item.id}" aria-pressed="false">Save</button>
        </div>
      </div>
    </div>
  `;
}

// Draws every item as a card into #tourList with map and join.
function renderCards(list) {
  tourList.innerHTML = list.map(cardHTML).join("");
  count.textContent = `Showing ${list.length} items.`;
}

// Counts the saved buttons and shows the number in #savedCount.
function updateSavedCount() {
  const total = tourList.querySelectorAll(".save-btn.is-saved").length;
  savedCount.textContent = total;
}

// One listener on #tourList handles every Save button.
tourList.addEventListener("click", (event) => {
  const button = event.target.closest(".save-btn");
  if (!button) {
    return;
  }
  const isSaved = button.classList.toggle("is-saved");
  button.textContent = isSaved ? "Saved" : "Save";
  button.setAttribute("aria-pressed", String(isSaved));
  updateSavedCount();
});

renderCards(items);
