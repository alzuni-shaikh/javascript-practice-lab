// Dates

let myDate = new Date()
// console.log(myDate.toString());  this will give the output with  day dd-mm-yyyy and with universal time 
// console.log(myDate.toDateString()); this will give only day dd-mm-yyyy wed 
// console.log(myDate.toLocaleString()); 3/02/2026 and time
// console.log(typeof myDate);  type of mydate is always an object

// let myCreatedDate = new Date(2023, 0, 23) this will give mon JAN 23 2023

// let myCreatedDate = new Date(2023, 0, 23, 5, 3) 01/23/2023 05:03:00

// let myCreatedDate = new Date("2023-01-14") yyyy-mm-dd

let myCreatedDate = new Date("01-14-2023") //mm-dd-yyyy

// console.log(myCreatedDate.toLocaleString());

let myTimeStamp = Date.now() //gives the time in mili-seconds

// console.log(myTimeStamp); 
// console.log(myCreatedDate.getTime());
// console.log(Math.floor(Date.now()/1000)); mili-seconds to seconds

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth() + 1);
console.log(newDate.getDay());

// `${newDate.getDay()} and the time `
//in this you can do your own custimization how you want your data to be printed

newDate.toLocaleString('default', {
    weekday: "long",

})