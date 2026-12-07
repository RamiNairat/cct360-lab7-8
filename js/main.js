// Lab 7 & 8: Campus Cafe page
// AI use: Claude helped draft the JS, I tested and reviewed every line

// Part B

// Set the heading
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "UTM Campus Cafe";

// Show/hide the note
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

noteBtn.addEventListener("click", () => {
  const isHidden = note.classList.toggle("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!isHidden));
});

// Toggle dark mode
const html = document.documentElement;
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
  const isDark = html.getAttribute("data-bs-theme") === "dark";
  const newTheme = isDark ? "light" : "dark";
  html.setAttribute("data-bs-theme", newTheme);
  themeBtn.textContent = newTheme === "dark" ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", String(newTheme === "dark"));
});

// Part C

const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const count = document.querySelector("#count");

// Price text for a card
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  }
  return `$${price}`;
}

// HTML for one card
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

// Draw all cards
function renderCards(list) {
  tourList.innerHTML = list.map(cardHTML).join("");
  count.textContent = `Showing ${list.length} items.`;
}

// Update saved count
function updateSavedCount() {
  const total = tourList.querySelectorAll(".save-btn.is-saved").length;
  savedCount.textContent = total;
}

// Save buttons (one listener)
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
