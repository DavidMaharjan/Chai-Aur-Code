// const userEmail = "david@gmail.com"
// if (userEmail) {
//     console.log("Got user Email")
// }
// else {
//     console.log("Don't have user email")
// }


//falsy values -> false, 0, -0, BigInt On, "", null, undefined, NaN. 
//truthy values -> "0", "false", "" -> strings,objects , funtions values are all truthy

//how to detect if objets are empty are not.
// const emptyObj = {} 
// if (Object.keys(emptyObj).legth === 0){
//     console.log("Object is empty")
// };

// Nullish Coalesing Operator (??)

let val1 ; 
// val1 = 5 ?? 10 
// val1 = null ?? 10 
val1 = null ?? 10 ??20 
console.log(val1) 

//ternery operator

// condition ? true -> value 1: value 

const iceTeaPrice = 100 
iceTeaPrice >80 ? console.log("Greater") : console.log("Lesser")

