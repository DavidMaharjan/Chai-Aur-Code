//tyo types of Datatypes in Js based on the value they hold and 
// the way they are stored in memory

//Primmitive Datatypes : Strings, NUmber , Boolean, BigInt, Symbol, Null, Undefined;
//They are accessed by value . i.e the value is copied to the variable and stored in the memory. If we change the value of one variable it will not affect the other variable.

const score =100 
const scoreValue =100.3 
const isLoggedIn = false
const outsideTemp = null
const id= Symbol("123") //unique and immutable value
const anotherid = Symbol("123") //unique and immutable value
console.log(id, anotherid)
console.log(typeof score);

//Reference Datatypes / Non-Primitive Datatypes : Objects, Arrays, Functions
//They are accessed by reference. i.e the value is stored in the memory and the variable holds the address of that value. If we change the value of one variable it will affect
// //  the other variable as they both point to the same address in memory.

// const heros = ["shaktiman", "naagraj", "doga"]
// const myObj = {
//     name : "David",
//     age : 22, 
//     isLoggedIn : false
// }
// let myFunction = function(){
//     console.log("Hello World")
// }

// console.log(typeof heros, typeof myObj, typeof myFunction);

//js is dynamically typed. 



///////////////////////////////////

//Stack and Heap Memory
//Primitive Datatypes stored in Stack memory, Heap(Non-primitive/Reference) Datatypes are stored in Heap memory. Stack memory is faster than Heap memory.

let myName = "David"
let anotherName = myName
console.log(myName, anotherName)
myName = "John"
console.log(myName, anotherName)

let myObj1 = {
    name : "David",
    age : 22, 
    isLoggedIn : false
}

let anotherObj = myObj1
console.log(myObj1, anotherObj)
myObj1.name = "John"
console.log(myObj1, anotherObj)