// array

const myArr = [0, 1, 2, 3, 4, 5] //array with integers

const myHeors = ["shaktiman", "naagraj"] //array with strings

const myArr2 = new Array(1, 2, 3, 4)
// console.log(myArr[1]);

// Array methods

// myArr.push(6) this will push number 6 to (1, 2, 3, 4, 5, 6)
// myArr.push(7) same as above

// myArr.pop() this will remove the last element from the array

// myArr.unshift(9) this will add 9 to the begining to the array 

// myArr.shift() this will remove the first element from the array

// console.log(myArr.includes(9));  gives true or false as ans is 9 is included or not -> false

// console.log(myArr.indexOf(3)); gives index of 3rd element

// const newArr = myArr.join() gives the answer in a sting format

// console.log(myArr);
// console.log( newArr);


// slice, splice

console.log("A ", myArr); //this will gives the origianl value

const myn1 = myArr.slice(1, 3)

console.log(myn1); //this will change the range 
console.log("B ", myArr);


const myn2 = myArr.splice(1, 3) //this will omit the number included in the slice and splice
console.log("C ", myArr);
console.log(myn2);