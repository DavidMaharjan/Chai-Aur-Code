//SNB BUNS = [Symbol, Number , Boolean, Bigint, Undefined, Null, String]

let score ="33" 
let score2 ="33abd"
let score3 = null
let score4 = undefined

console.log(score)
console.log(typeof score)

let valueInNumber = Number(score)
console.log(valueInNumber, typeof valueInNumber)

let valueInNumber2 = Number(score2)
console.log(valueInNumber2, typeof valueInNumber2)
console.log(score3, typeof Number(score3))
console.log(score4, typeof Number(score4))


// "33" => 33 
// "33abc" => NaN 
// true => 1 false=> 0
// null => 0 ""=>0/False "dsf" => NaN/True
// undefined => NaN

let isloggedIn = 1 

let booleanIsloggedIn = Boolean(isloggedIn)
console.log(booleanIsloggedIn, typeof(booleanIsloggedIn))
