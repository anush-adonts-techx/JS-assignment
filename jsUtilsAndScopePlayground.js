// Part A: JavaScript Utilities Library (Functions)
//     Build a mini utility library with reusable JavaScript functions.    Requirements:
// Create at least 6 utility functions:
// Use one function declaration, one function expression, and one arrow function.
// Each function should solve a clear problem (e.g., math, string manipulation, array processing).
// Write test calls with real data and log the results.Group and label each function block clearly in your code.Use meaningful parameter names and clear return values.

//1) the maximum of the numbers with function declaration
function getmax(a, b) {
  return a > b ? a : b;
}
console.log(getmax(10, 20));

//2) reverse string with function declaration
function reverseString(text) {
  let result = "";
  for (let i = text.length - 1; i >= 0; i--) {
    result += text[i];
  }
  return result;
}
console.log(reverseString("Anush"));

//3) check if the number is even with function expression
const isEven = function (num) {
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
};
console.log(isEven(565));

//4) sum of an array with function expression
const sumArray = function (arr) {
  let total = 0;
  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
  }
  return total;
};
console.log(sumArray([1, 2, 3, 4, 5]));

//5) minimum of two numbers with arrow function
const minNum = (a, b) => {
  if (a < b) {
    return a;
  } else {
    return b;
  }
};
console.log(minNum(9, 25));

// 6) last element of an array with arrow function
const lastElement = (arr) => {
  return arr[arr.length - 1];
};
console.log(lastElement([7, 8, 56, 5, 99]));

// Part B: Scope Simulation & Analysis
//     Demonstrate understanding of how JavaScript scope works by creating a simulation that uses:    Requirements:
// A global variable that is used inside and outside functions.
// A function that declares:
// A var variable at function level.
// A let and const inside a block (if, for, etc.).
// A nested function that tries to access all declared variables.
// Add comments explaining:
// Which variables are accessible where.
// Why some access attempts succeed or fail.
//     You should clearly show and explain the difference between function scope and block scope.

//1) A global variable that is used inside and outside functions.
let myName = "Anush"; // A global variable is declared outside any function or block, it is accessible from anywhere in the code

console.log("Hi, " + myName); // Output: "Hi, Anush" because it's a global variable so it is available everywhere after its declaration

function kitchen() {
  console.log("Hi, " + myName); // Output: "Hi, Anush" because it's a global variable so it is available everywhere after its declaration

  var message = "Welcome";

  console.log(message); // Output: "Welcome", because it's a function scope variable and I can print it inside the function

  if (true) {
    //  A let and const inside a block (if, for, etc.).
    let coffeeMug = "My favorite mug";
    const food = "The best food during summer is any fruit ";

    console.log(coffeeMug); //Output: "My favorite mug" because it's inside the block
    console.log(food); // Output: "The best food during summer is any fruit " because it's inside the block
    console.log(myName); // Output: "Anush" because it's global variable and I can use it anywhere I want
    console.log(message); //Output: "Welcomr" because it's inside the same function
  }

  // A nested function that tries to access all declared variables.
  function cooking() {
    console.log("myName", myName); // Output: Anush, because it's a global variable
    console.log("message", message); // Output: Welcome, because it's inside an outer function
    // console.log('coffeeMug', coffeeMug); // Output: ReferenceError as coffeemug is assigned inside the if block so I can't call it out of the block
    // console.log('food', food); //Output: ReferenceError as food is assigned inside the if block so I can't call it out of the block
  }

  cooking();
}
kitchen();

// Part C: Hoisting & TDZ Debugger
//     Simulate and explain how hoisting and temporal dead zone affect variable access.    Requirements:
// Use var, let, and const:
// Access each variable before it's declared to show how hoisting behaves differently.
// Include both variable and function hoisting examples.Log and label each case:
// Which one logs undefined
// Which one throws a ReferenceError
// Write a short explanation as comments beside each log about what happened and why.

console.log(nameVar); //This will give Undefined, because var is hoisted with undefined
// console.log(nameLet); // This will give a ReferenceError, it's hoisted but it's in Temporal dead zone
// console.log(nameConst); // This will give a ReferenceError, it's hoisted but it's in Temporal dead zone

var nameVar = "Var";
let nameLet = "Let";
const nameConst = "Const";

console.log(fnDeclaration()); // Function declaration is hoisted and initialized
function fnDeclaration() {
  return "Function declaration";
}

// console.log(fnVar()); // TypeError because variable is hoisted but function is assigned later
// console.log(fnLet()); // it'll give a RefferenceError, it's hoisted but it's in Temporal dead zone
// console.log(fnConst()); // It'll give a RefferenceError, it's hoisted but it's in Temporal dead zone
var fnVar = function () {
  return "Function expression with var";
};
let fnLet = function () {
  return "Function expression with let";
};
const fnConst = function () {
  return "Function expression with const";
};

// console.log(fnArrowVar()); // TypeError because variable is hoisted but function is assigned later
// console.log(fnArrowLet()); // it'll give a RefferenceError, it's hoisted but it's in Temporal dead zone
// console.log(fnArrowConst()); // It'll give a RefferenceError, it's hoisted but it's in Temporal dead zone
var fnArrowVar = () => {
  return "Arrow function with var";
};
let fnArrowLet = () => {
  return "Arrow function with let";
};
const fnArrowConst = () => {
  return "Arrow function with const";
};
