// PART A: warm-up page (practice.html). Five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables. const for name and city, let for visits, then a template string.
const myName = "Rami";
const myCity = "Mississauga";
let visits = 0;
visits = visits + 1;
show(`Hello, ${myName} from ${myCity}. Visits: ${visits}`);

// Task 2: Function and if. ticketLabel returns Child, Adult or Senior for an age.
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  }
  return "Senior";
}
show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Array. Count the places, show the last one, then list each with for...of.
const places = ["Toronto", "Mississauga", "Montreal", "Vancouver", "Ottawa"];
show(`There are ${places.length} places.`);
show(`The last place is ${places[places.length - 1]}.`);
for (const place of places) {
  show(`Place: ${place}`);
}

// Task 4: Objects. An array of 4 menu objects, shown as "Title: $price".
const menu = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Muffin", category: "Snacks", price: 3 },
  { title: "Wrap", category: "Meals", price: 9 },
  { title: "Tea", category: "Drinks", price: 2 },
];
for (const item of menu) {
  show(`${item.title}: $${item.price}`);
}

// Task 5: Function with a loop. totalPrice adds up the price of every object.
function totalPrice(list) {
  let total = 0;
  for (const item of list) {
    total = total + item.price;
  }
  return total;
}
show(`Total of the four items: $${totalPrice(menu)}`);
