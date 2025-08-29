//  Part 1: Mastering JavaScript Basics
// --------------------------------------

// Variable declarations
let userName = "Alex";
let userAge = 25;

// Using conditionals
if (userAge >= 18) {
  console.log(`${userName} is an adult.`);
} else {
  console.log(`${userName} is a minor.`);
}

// Prompt for user input (if needed)
// let nameInput = prompt("What's your name?");
// console.log("Hello, " + nameInput + "!");


//  Part 2: JavaScript Functions — The Heart of Reusability
// -----------------------------------------------------------

// Function to calculate total with tax
function calculateTotal(price, taxRate) {
  const total = price + price * taxRate;
  return total.toFixed(2);
}

// Function to format a greeting
function greetUser(name) {
  return `Hello, ${name}! Welcome to JavaScript.`;
}

// Display total on the page
const totalAmount = calculateTotal(100, 0.07);
document.getElementById("totalDisplay").textContent = `Total with tax: $${totalAmount}`;


//  Part 3: JavaScript Loops — Embrace the Power of Repetition!
// ---------------------------------------------------------------

// Example 1: Loop through an array and display items
const shoppingList = ["Apples", "Bread", "Milk", "Eggs"];
const itemList = document.getElementById("itemList");

for (let i = 0; i < shoppingList.length; i++) {
  const li = document.createElement("li");
  li.textContent = shoppingList[i];
  itemList.appendChild(li);
}

// Example 2: Countdown using while loop
let count = 5;
while (count > 0) {
  console.log(`Countdown: ${count}`);
  count--;
}


//  Part 4: Mastering the DOM with JavaScript
// --------------------------------------------

// Interaction 1: Button click event
const greetBtn = document.getElementById("greetBtn");
greetBtn.addEventListener("click", function () {
  document.getElementById("greeting").textContent = greetUser(userName);
});

// Interaction 2: Dynamically adding a new item to the list
const newItem = document.createElement("li");
newItem.textContent = "Coffee";
newItem.style.fontWeight = "bold";
itemList.appendChild(newItem);

// Interaction 3: Toggle class (optional style)
greetBtn.addEventListener("mouseenter", function () {
  greetBtn.classList.toggle("hovered");
});
