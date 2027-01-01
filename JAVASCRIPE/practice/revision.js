// 29 12 2026

// 1. Store your name, age and city in variables, then print them in one sentence.
// Solution:

// let fullName = "FalconH";
// let age = 21;
// let city = "Karachi";

// console.log(`My name is ${fullName}, I live in ${city} city and I am ${age} year old`);

// 2. Take the length and width of a rectangle and print its area and perimeter.
// Solution:

// let length = Number(prompt("Enter length of rectangle: "))
// let width = Number(prompt("Enter width of rectangle: "))

// let area = length * width;
// let perimeter = 2 * (length + width);

// console.log(`area: ${area}\nperimeter: ${perimeter}`);

// 3. Convert a temperature from Celsius to Fahrenheit.
// Solution:

// let tempInCel = Number(prompt("Enter temperature: "));
// let conversionInFahrenhiet = (tempInCel * 9/5) + 32;
// console.log(conversionInFahrenhiet);

// 4. Take marks of three subjects and print the total and average.
// Solution:

// let mark1 = Number(prompt("Enter mark1: "));
// let mark2 = Number(prompt("Enter mark2: "));
// let mark3 = Number(prompt("Enter mark3: "));

// let total = mark1 + mark2 + mark3;
// let average = total/3;

// console.log(`total: ${total}\nAverage: ${average}`);

// 5. Convert 500 minutes into hours and remaining minutes.
// Solution:

// let minute = 500;
// let convertToHour = Math.floor(minute / 60);
// let remainingMin = minute % 60;

// console.log(`${convertToHour}h ${remainingMin}m`);

// 6. Take a price and a discount percentage, then print the final price.
// Solution:

// let price = Number(prompt("Enter price: "));
// let discountPer = 5;

// let Discount = (price * discountPer) / 100;
// console.log(`${price - Discount}`);

// 7. Get the last digit of the number 4827, then get the number without its last digit.
// Solution:

// let Number = 4827
// let lastDigit = Number % 10;
// let getNumberWithOutLastDigit = Number / 10;

// console.log(`Number: ${Number}\nlast Digit: ${lastDigit}\nNumber without last Digit${Math.floor(getNumberWithOutLastDigit)}`);

// 8. Start a variable score at 50. Update it using +=, -=, *= and /=, printing it after each step.
// Solution:

// let variable = 50;
// console.log(variable += 5);
// console.log(variable -= 5);
// console.log(variable *= 5);
// console.log(variable /= 5);

// 9. Find the sum of the digits of a three-digit number such as 472.
// Solution:

// let Number = 472;

// let digit1 = Number % 10; // 2
// let rest = Math.floor(Number / 10); // 47

// let digit2 = rest % 10; // 7
// let digit3 = Math.floor(rest / 10);

// let sum = digit1 + digit2 + digit3;
// console.log(sum);

// 10. Swap the values of two variables using a third variable.
// Solution:""

// let a;
// let b;
// let c;

// a = 5;
// b = 10;
// c = a;
// a = b;
// b = c;

// console.log(a)
// console.log(b);

// ********* 30 12 2026 ************* //

// 1. Calculate the area and circumference of a circle from its radius.
// Solution:

// let radius = Number(prompt("Enter radius: "));
// let circuntances = 2 * Math.PI * radius;
// //string return
// console.log(circuntances.toFixed(2));
// // return numbers
// console.log(Math.round((circuntances * 100) / 100));

// 2. Calculate simple interest from principal, rate and time.
// Solution:

// let principal = 1000000;
// let rate = 10;
// let time = 10;

// let interest = (principal * rate * time) / 100

// let finalValue = principal + interest

// console.log(finalValue);



// 3. Convert 10000 seconds into hours, minutes and seconds.
// Solution:

// let second = 10000;
// let secondToHour = Math.floor(second / 60 / 60);
// let secondToMin = Math.floor((second % 3600) / 60);
// let secondToSecond = second % 60

// console.log(`${secondToHour}h ${secondToMin}m ${secondToSecond}s`)



// 4. Reverse a three-digit number such as 583 using only arithmetic operators.
// Solution:

// let num = 583;
// let d1 = num % 10 // 3
// let rest = Math.floor(num/10); // 58

// let d2 = rest % 10;
// let d3 = Math.floor(rest / 10);

// let reversed = d1*100 + d2*10 + d3*1


// 5. Split a bill among friends after adding a 10% tip, and show each person's share to 2 decimal places.
// Solution:

// let bill = Number(prompt("Enter a bill amount"));
// let tipPer = 10;

// let tipAmount = bill * tipPer / 100;

// let finalBill = bill + tipAmount;

// let share = finalBill / 3;

// console.log(Math.round(share));



// 6. Take age and ticket status, then print true or false for whether entry is allowed (18 or older and has a ticket).
// Solution:

// let age = 18;
// let hasTicket = true;

// console.log(age >= 18 && hasTicket === true);



// 7. Print true if a number is divisible by both 3 and 5.
// Solution:

// let num = Number(prompt("Enter number: "));

// console.log(num%3===0 && num%5===0);

// 8. Print true if a number lies between 10 and 50, including both.
// Solution:

// let num = Number(prompt("Enter number: "));
// console.log(num >= 10 && num <= 50);


// 9. Join a first name and last name, then use += to add a title and a city to the same string.
// Solution:

// let firstName = "Falcon";
// let lastName = "H";
// let finalString = firstName + lastName;

// finalString += " Backend Engineer" + " Karachi"

// 10. Guess the output of typeof on 10, "10", true, undefined and null, then run it and note anything surprising.
// Solution:

// let num = 10 // number

// let num1 = "10" // string



// 1. Check whether a number is positive, negative or zero.
// Solution:

// let num = Number(prompt("Enter number: "));
// let result;

// if(num === 0) {
//     result = "Zero";
// } else if(num > 0){
//     result = "Positive";
// } else if (num < 0){
//     result = "Negative";
// } else {
//     result = "Kindly Insert Only Numbers :)";
// }

// console.log(result);

// 2. Check whether a number is even or odd.
// Solution:

// let num = Number(prompt("Enter number: "));

// if(num % 2 === 0) {
//     console.log("Even");
// } else {
//     console.log("odd");
// }


// // ternary 

// console.log(num % 2 === 0? "Even" : "Odd");




// 3. Take a person's age and print whether they can vote (18 or older).
// Solution:

// let age = Number(prompt("Enter your age: "));
// let isVote;
// if(age >= 18) {
//     isVote = true;
// } else {
//     isVote = false;
// }

// also we can using ternary;



// 4. Take two numbers and print the larger one, or say that they are equal.
// Solution:

// let num1 = Number(prompt("Enter number1"));
// let num2 = Number(prompt("Enter number2"));

// if(num1 === num2) {
//     console.log("Num1 is equal to num2");
// } else if(num1 > num2) {
//     console.log("Num1 is Larger than num2");
// } else {
//         console.log("Num1 is smaller than num2");
// }

// 5. Take marks out of 100 and print the grade: A (80+), B (70+), C (60+), D (50+), otherwise Fail.
// Solution:

// let marks = Number(prompt("Enter your marks: "));
// let grade;
// if (marks >= 80) {
//     grade = "A";
// } else if (marks >= 70) {
//     grade = "B"
// } else if (marks >= 60) {
//     grade = "C"
// } else if (marks >= 50) {
//     grade = "D"
// } else {
//     grade = "Fail";
// }

// 6. Check a username and password, and print a different message for a wrong username and a wrong password.
// Solution:

// let username = "falconh";
// let usernames = prompt("Enter usernames");

// if(username === usernames){
//     console.log("Correct Username");
    
//     let password = 12345;
//     let userPassword = Number(prompt("Enter password"));
//     if(password === userPassword){
//         console.log("Password correct");
//         console.log("Dashboard");
//     } else {
//         console.log("Invalid password")
//     }
// } else {
//     console.log("Invalid username")
// }

// 7. Check whether a year is a leap year. Test it with 1900, 2000, 2024 and 2026.
// Solution:

// let year = Number(prompt("Enter year: "));
// let isLeapYear;
// if(year % 400 === 0 && year % 100 !== 0) {
//     isLeapYear = true;
// } else if (year % 4 === 0 && year % 100 !== 0) {
//     isLeapYear = true;
// } else {
//     isLeapYear = false;
// }

// console.log(isLeapYear);

// 8. Find the largest of three numbers without using Math.max.
// Solution:

// let num1 = Number(prompt("Enter num1: "));
// let num2 = Number(prompt("Enter num2: "));
// let num3 = Number(prompt("Enter num3: "));

// let check = -Infinity;

// if(num1 > check) {
//     check = num1;
// } else if (num2 > num1) {
//     check = num2;
// } else {
//     check = num3;
// } 

// console.log(check);


// 9. Take three sides and check whether they can form a triangle. If they can, say whether it is equilateral, isosceles or scalene.
// Solution:

// let s1 = Number(prompt("Enter first side: "));
// let s2 = Number(prompt("Enter second side: "));
// let s3 = Number(prompt("Enter third side: "));

// let triangle;

// if(s1 === s2 && s2 === s3){
//     triangle = "Equilateral";
// } else if (s1 === s2 || s2 === s3 || s1 ===s3){
//     triangle = "isosceles";
// } else {
//     triangle = "scalene";
// }

// console.log(triangle);




// 10. Calculate an electricity bill: the first 100 units cost 10 rupees each, the next 100 cost 15 each, and any units above 200 cost 20 each.
// Solution:

// let n = Number(prompt("Enter your numberL: "));
// let sum = 0;

// for(let i = 0; i <= n; i++){
//     sum += i;
// }

// console.log(sum);

// let n = Number(prompt("Enter a number: "));
// let i = 0;
// while(i <= 10) {
//     console.log(`${n} * ${i} = ${n*i}`);
//     i++;
// };

// let str = "JavaScript";
// let count = 0;
// for(let val of str){
//     console.log(val);
//     count++;
// }

// console.log(count);


let name = "Abdul Haseeb";

// String ka har character alag line par print karo. "code" → c o d e
// Bina .length ke characters count karo. "karachi" → 7
// Count karo ke "a" kitni baar aaya hai. "banana" → 3


// let str = "code";
// for(let val of str){
//     console.log(str);
// }

// let str1 = "karachi";
// let count = 0;
// for(let val of str1){
//     console.log(str1);
//     count++;
// }

// console.log(count);

// let str2 = "banana";
// let count = 0;
// for(let val of str2){
//     if(val === "a"){
//         count++;
//     }
// }

// console.log(count);


// Medium

// Vowels count karo. "javascript" → 3
// Spaces hata kar nayi string banao. "i love js" → "ilovejs"
// String ko reverse karo, .reverse() ke baghair. "node" → "edon"
// Uppercase letters count karo. "HeLLo" → 3

// let str = "javascript";
// str.toLowerCase();
// let count = 0;
// for(let val of str){
//     if(val === "a" || val === "e" || val === "i" || val === "o" || val === "u"){
//         count++;
//     }
// }

// console.log(count);


// let str = "i love js";
// let newStr = ""
// for(let val of str){
//     if(val === " "){
//         continue;
//     }
// newStr += val;

// }

// console.log(newStr);


// let str = "FalconH";

// for(let i = 1;)


// let str = "banana bread";
// str.toLowerCase();
// let count = 0;
// for(let val of str){
//     if(val === "b"){
//         count++;
//     }
// }

// console.log(count);


// let str = "banana bread";
// str.toLowerCase();
// let count = 0;

// for(let i = 0; i <= str.length; i++){
//     if(str[i] === "b"){
//         count++;
//     }
// }

// console.log(count);


const sisters = ["Sister 1", "Sister 2"]; // add their names

for (const sister of sisters) {
  console.log(`Happy New Year 2027, ${sister}! 🎉`);
  console.log("May this year bring you lots of happiness 💖\n");
}

console.log("P.S. I love you both equally... don't fight 😄");