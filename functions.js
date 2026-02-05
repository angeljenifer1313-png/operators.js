// 1. Variables
let name = "Angel";      // string
let age = 23;            // number
let Student = true;    // boolean
let value = null;        // null
let data;                // undefined

// 2. Operators
let a = 10;
let b = 3;

console.log(a + b);   // +
console.log(a - b);   // -
console.log(a * b);   // *
console.log(a / b);   // /
console.log(a % b);   // %

console.log(a == "10");   // true
console.log(a === "10");  // false

console.log(a > 5 && b < 5); // &&
console.log(a > 20 || b < 5); // ||

// 3. Check positive or negative
let num = -7;

if (num > 0) {
  console.log("Positive number");
} else if (num < 0) {
  console.log("Negative number");
} else {
  console.log("Zero");
for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    continue;
  }
  if (i === 8) {
    break;
  }
  console.log(i);
}