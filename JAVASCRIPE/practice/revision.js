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