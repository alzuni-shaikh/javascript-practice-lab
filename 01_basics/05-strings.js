const name = "hitesh"
const repoCount = 50

// console.log(name + repoCount + " Value"); <- this is not the right and good way to add two values in a single sentance 


console.log(`Hello my name is ${name} and my repo count is ${repoCount}`) //<- this is the right and good way to add two values in a single sentance ;  //

const gameName = new String('hitesh-hc-com') // this is to update the string with new values

// console.log(gameName[0]);
// console.log(gameName.__proto__); this gan empty object which can be used further to update the string with new valuesives 


// console.log(gameName.length); this gives length of the string

// console.log(gameName.toUpperCase());  this prints the outupt in the cuppercase

console.log(gameName.char); //At(2 this gives the value at the 2nd posi) 


// gives only starting 2 characters 
console.log(gameName.indexOf('t'));

const newString = gameName.substring(0, 4) // in this the atarting letters will be print from 0th till 3rd position
console.log(newString);

const anotherString = gameName.slice(-8)// in this the atarting letters will be print from negative 8th position till 4th position, 4 
console.log(anotherString);

const newStringOne = "   hitesh  " // if we put spaces in between the string it will print them as well  


console.log(newStringOne);


console.log(newStringOne.t) // this will remove the spaces from the string rim());

const url = "https://hitesh.com/hitesh%20choudhary"

console.log(url.replace('%20', '-')) //this will replace the %20 with -

console.log(url.includes('sundar')) //this will add sundar to the url

console.log(gameName.split('-')); //this will spilt the string into an array

