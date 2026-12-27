// 1. Ask the user for their age
let input = prompt("Please enter your age:");

// 2. Convert the text input to a number
let age = Number(input);

// 3. Check if the person is 18 or older
if (age >= 18) {i
  alert("You can vote!");
} else {
  alert("You are too young to vote.");
}
//  Ask the user for a score
let secondinput = prompt("Please enter your score (0-100):");

//  Convert the text input to a number
let score = Number(input);

//  Use if, else if, and else to determine the grade
if (score >= 90) {
  alert("Grade: A");
} else if (score >= 80) {
  alert("Grade: B");
} else if (score >= 70) {
  alert("Grade: C");
} else if (score >= 60) {
  alert("Grade: D");
} else if(score >=40) {
  alert("Grade: F");
}
let username = prompt("Enter username:");
let password = prompt("Enter password:");

if (username === "admin" && password === "1234") {
  alert("Login successful!");
} else {
  alert("Invalid username or password.");
}
let day = prompt("Enter a day of the week:").toLowerCase();

if (day === "saturday" || day === "sunday") {
  alert("It's the weekend!");
} else {
  alert("It's a weekday.");
}
let isLoggedIn = false;

console.log("Before flip:", isLoggedIn); // false
isLoggedIn = !isLoggedIn;
console.log("After flip:", isLoggedIn);  // true

if (!isLoggedIn) {
  alert("Please sign in.");
} else {
  alert("Welcome back!");
}
