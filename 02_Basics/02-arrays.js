const marvel_heros = ["thor", "Ironman", "spiderman"]
const dc_heros = ["superman", "flash", "batman"]

// marvel_heros.push(dc_heros) this will add the dc_heros as the 4th element in the marvel_heros

// console.log(marvel_heros);
// console.log(marvel_heros[3][1]);

// const allHeros = marvel_heros.concat(dc_heros) concat is also used for adding 2 arrays in a one array
// console.log(allHeros);

const all_new_heros = [...marvel_heros, ...dc_hero] //spreaad operator is used for adding 2 arrays in a one arrays

// console.log(all_new_heros);

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]

const real_another_array = another_array.flat(Infinity)
console.log(real_another_array);



console.log(Array.isArray("Hitesh")) // this will print sting in array form

console.log(Array.from("Hitesh")) //eg ['H','i' , 't', 'e', 's', 'h' ]

console.log(Array.from({ name: "hitesh" })) // interesting this will print [] empty array 
//we need to define it first 

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1, score2, score3)); // this will give an array containing all the 3 scores eg [100, 200, 300]