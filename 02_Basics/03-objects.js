// singleton
// Object.create


// object literals
const mySym = Symbol("key1")


const JsUser = {
    name: "Alzuni",
    "full name": "Alzuni Shaikh",
    [mySym]: "mykey1",
    age: 18,
    location: "Mumbai",
    email: "shaikhalzuni123@.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// console.log(JsUser.email) 1st way to get email accessed

// console.log(JsUser["email"]) another way to accesed email as it's sting need to use "email"

// console.log(JsUser["full name"]) 

// console.log(JsUser[mySym])

JsUser.email = "alzunishaikh@yahoo.com" //this will change the original value

// Object.freeze(JsUser)
JsUser.email = "alzuni@microsoft.com" //this will not change the original value as it's freezed // 

// console.log(JsUser);

JsUser.greeting = function () {
    console.log("Hello JS user");
}
JsUser.greetingTwo = function () {
    console.log(`Hello JS user, ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());