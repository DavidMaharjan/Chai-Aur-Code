//signleton 
// Object.create

const mySym = Symbol("key1")

//object literal
const jsUser = {
    name: "Hitesh",
    "full name":"Hitesh Chaudary",
    [mySym] : "mykey1", // how to use sumbol as keys
    age : 18,
    location : "mumbai",
    email : "hitesh@gmail.com",
    isLoggedIn:false,
    lastLoginDays: ["Monday","Saturday"]
}

//tyo ways to acccess the objects // why ? because of key is a string you cannot access using a dot operator.
// console.log(jsUser.email)
// console.log(jsUser["email"])
// console.log(jsUser["full name"])
// console.log(jsUser[mySym])

// Object.freeze(jsUser)
// jsUser.email = "hitesh@kmar.com"//change value 
// console.log(jsUser)

jsUser.greeting = function (){
    console.log("Hello World")
}

console.log(jsUser.greeting())

myArray = ["h","i"]
jsUser.greeting2 = function(){
    console.log(`Hello ${this["full name"]}`)
}

console.log(jsUser.greeting2())
