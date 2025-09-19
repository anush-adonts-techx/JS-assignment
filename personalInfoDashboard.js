// 1) Declare the following variables using appropriate keywords (let or const):
// firstName: string — your first name
// lastName: string — your last name
// birthYear: number — your birth year
// currentYear: number — this year (2025)
// isStudent: boolean — true or false
// hobbies: array of at least 3 strings
// contact: object with keys email, phone, city



const firstName = "Anush";
const lastName = "Adonts";
const birthYear = 2002;
const currentYear = 2025;
let isStudent = true;
const hobbies = ["coding", "swimming", "cooking"];
const contact = {
  email: "anush.adonts.techx@gmail.com",
  phone: "+374-1234567",
  city: "Yerevan"
};

// 2) Log the following sentences
// “Hi, my name is {firstName} {lastName}. I live in {city}.”
// “I am {currentYear - birthYear} years old and currently {isStudent ? "a student" : "not a student"}.”

console.log(`Hi, my name is ${firstName} ${lastName}. I live in ${city}.`)
console.log(`I am ${currentYear - birthYear} years old and currently ${isStudent ? "a student" : "not a student"
  }.`);

// 3)Type Coercion & Comparison
//        Add two variables:
//  ageString = "25" (string)
// ageNumber = 25 (number)
//        Use both == and === to compare them and log the results
//        Log the data types of both variables.

const ageString = "25";
const ageNumber = 25;
console.log("Using == :", ageString == ageNumber);   
console.log("Using === :", ageString === ageNumber); 
console.log("Type of ageString:", typeof ageString);
console.log("Type of ageNumber:", typeof ageNumber);


// 4) Create a variable score (number between 0 and 100).
//    Write an if...else if...else block to print:
// A: 90-100
// B: 80-89
// C: 70-79
// D: 60-69
// F: below 6
// Use a switch statement to print a message based on the grade:
// A → “Excellent work!”
// B → “Good job!”
// C → “Keep improving.”
// D → “Try harder.”
// F → “Needs serious effort.”
//    Use a ternary operator to print:
// “You passed.” if grade is C or above
// Otherwise, “You failed.”
let score = 11;
let grade="";
if (score >= 90 && score <= 100) {
  grade = "A";
} else if (score >= 80 && score <= 89) {
  grade = "B";
} else if (score >= 70 && score <= 79) {
  grade = "C";
} else if (score >= 60 && score <= 69) {
  grade = "D";
} else {
  grade = "F";
}
switch(grade){
  case "A":
    console.log("Excellent work!");
   break;
  case "B":
    console.log("Good job!");
   break;
  case "C":
    console.log("Keep improving.");
   break;
  case "D":
    console.log("Try harder.");
   break;
  default:
    console.log("Needs serious effort.");
}
console.log(grade === "A" || grade === "B" || grade === "C" ? "You passed." : "You failed.");
