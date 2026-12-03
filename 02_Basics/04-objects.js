// const tinderUser = new Object() //singleton object
const tinderUser = {}  //non singleton object

tinderUser.id = "123abc"
tinderUser.name = "ibrahim"
tinderUser.isLoggedIn = false

// console.log(tinderUser);

const regularUser = { //object started
    email: "ibrahim.icra@gmail.com",
    fullname: {   //sub-object created
        userfullname: {
            firstname: "Ibrahim",
            lastname: "Haji"
        }
    }
}
// console.log(regularUser.fullname.userfullname.firstname);

const obj1 = { 1: "a", 2: "b" }
const obj2 = { 3: "a", 4: "b" }
const obj4 = { 5: "a", 6: "b" }
// const obj3 = { obj1, obj2 } object 3 will combines obj 1 and obj 2 #1

// const obj3 = Object.assign({}, obj1, obj2, obj4)  this will also print both combined onje1 and 2 #2

const obj3 = { ...obj1, ...obj2 } //most easy and modernt syntax to use
// console.log(obj3);


const users = [
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 1,
        email: "h@gmail.com"
    },
]

users[1].email
// console.log(tinderUser);

// console.log(Object.keys(tinderUser)); give answer in array key is a method
// console.log(Object.values(tinderUser)); give answer in array value is a method
// console.log(Object.entries(tinderUser)); this gives answer in array with key and value

// console.log(tinderUser.hasOwnProperty('isLoggedIn')); checks the property of the object in true or false

//objects de-structure
const course = {
    coursename: "javascript",
    price: "999",
    courseInstructor: "alzuni"
}

// course.courseInstructor

const { courseInstructor: instructor } = course

// console.log(courseInstructor);
console.log(instructor); //break word of courseInstructor

// { //variable is also string and the value is also the string
//     "name": "alzuni",
//     "coursename": "javascript",
//     "price": "free"
// }

[
    {},
    {},
    {}
]