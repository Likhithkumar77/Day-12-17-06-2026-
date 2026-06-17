

const num = 7.8;
const negativeNum = -25;
const numbers = [12, 45, 7, 89, 23];

console.log("Original Number:", num);

// Rounding Methods
console.log("Math.round():", Math.round(num));
console.log("Math.floor():", Math.floor(num));
console.log("Math.ceil():", Math.ceil(num));
console.log("Math.trunc():", Math.trunc(num));

// Absolute Value
console.log("Math.abs():", Math.abs(negativeNum));

// Power and Roots
console.log("Math.pow(2, 4):", Math.pow(2, 4));
console.log("2 ** 4:", 2 ** 4);
console.log("Math.sqrt(64):", Math.sqrt(64));
console.log("Math.cbrt(27):", Math.cbrt(27));

// Maximum and Minimum
console.log("Math.max():", Math.max(...numbers));
console.log("Math.min():", Math.min(...numbers));

// Random Numbers
console.log("Random Number (0-1):", Math.random());

const random1to10 = Math.floor(Math.random() * 10) + 1;
console.log("Random Number (1-10):", random1to10);

// Sign Check
console.log("Math.sign(20):", Math.sign(20));
console.log("Math.sign(-20):", Math.sign(-20));
console.log("Math.sign(0):", Math.sign(0));

// Constants
console.log("Math.PI:", Math.PI);
console.log("Math.E:", Math.E);