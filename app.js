// quest 01
var age = prompt("please enter your age:");

 if ( age >= 18 ){
    alert("You are eligible")
 }else {
    alert("You are not eligible");
}
 
 
//  quest 02
var fullName = "muhammad hasan ashraf";
console.log(fullName.toUpperCase);
var totalChars = fullName.length;
console.log(totalChars);
var hasHasan = fullName.includes("hasan");
console.log(hasHasan); 

//  quest 03
 var num = 50;
 
 if (num === 0) {
    console.log("zero");
 }else {
       if(num  > 0){
        console.log("Positive");
    } else {
        console.log("Negative");
      }
    
      if ("number % 2 === 0") {
        console.log("Even");
      } else {
        console.log("Odd");
      }
 }

// quest 04
 
for(let i= 1; i <= 10; i++){
 if (i % 2 !== 0){
    continue;
}
console.log(i);
 }

// quest 05

let students = ["Ali", "Ahmed", "Sara", "Usman"];
students.push("UMAR");
students.shift();
console.log("Total Length:", students.length);
console.log("Complete Array:", students);

  
//  quest 06
function calculateGrade(marks) {
    if (marks >= 80) {
      return "A Grade";
    } else if (marks >= 70) {
      return "B Grade";
    } else if (marks >= 60) {
      return "C Grade";
    } else if (marks >= 50) {
      return "D Grade";
    } else {
      return "Fail";
    }
  }
  console.log("Marks 85:", calculateGrade(85)); 
  console.log("Marks 74:", calculateGrade(74));
  console.log("Marks 65:", calculateGrade(65)); 
  console.log("Marks 52:", calculateGrade(52)); 
  console.log("Marks 40:", calculateGrade(40)); 
  
// quest 07
let numbers = 2;
let sum = 0;

console.log("30 se greater numbers:");

for (let i = 0; i < numbers.length; i++) {
  
  if (numbers[i] > 30) {
    console.log(numbers[i]);
  }
  sum += numbers[i];
}
let average = sum / numbers.length;

console.log("Total Sum:", sum);
console.log("Average:", average);

// questin 08
// Question 8 – String & For Loop

let language = "javascript";

let vowels = 0;

for (let i = 0; i < language.length; i++) {

    console.log(language[i]);

    if ("aeiou".includes(language[i])) {
        vowels++;
    }
}

console.log("Total Vowels:", vowels);

//  quest 09


// Question 9 – Array & Logic Building

let values = [14, 40, 9, 88, 35, 4, 56];

let largest = values[0];
let smallest = values[0];

for (let i = 1; i < values.length; i++) {

    if (values[i] > largest) {
        largest = values[i];
    }

    if (values[i] < smallest) {
        smallest = values[i];
    }
}

console.log("Largest Number:", largest);
console.log("Smallest Number:", smallest);