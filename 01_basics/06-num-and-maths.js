const score = 400
// console.log(score); basic way to write number

const balance = new Number(100)
// console.log(balance);

// console.log(balance.toString().length); gives length of the number
// console.log(balance.toFixed(1)); give value with decimal point

const otherNumber = 123.8966

// console.log(otherNumber.toPrecision(4)); gives precise value

const hundreds = 1000000
// console.log(hundreds.toLocaleString('en-IN'));   convert the numbers into readable form (like 1000 into 1,000) 
// en-IN means give it according to indian values


// / +++++++++++++ Maths +++++++++++++++++++++++++++++

// console.log(Math); basic normal va;ues
// console.log(Math.abs(-4)); 
// console.log(Math.round(4.6)); gives round figure value
// console.log(Math.ceil(4.2)); consider the upper vale
// console.log(Math.floor(4.9)); consider the lower value
// console.log(Math.min(4, 3, 6, 8)); finds minimum value
// console.log(Math.max(4, 3, 6, 8)); finds maximum value

console.log(Math.random()); //gives value between 0 to 1
console.log((Math.random() * 10) + 1);
console.log(Math.floor(Math.random() * 10) + 1);

const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)) + min)