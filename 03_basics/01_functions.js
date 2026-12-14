// console.log("H")
// console.log("I")
// console.log("T")
// console.log("E")
// console.log("S")
// console.log("H")

// function sayMyname() {
// console.log("H")
// console.log("I")
// console.log("T")
// console.log("E")
// console.log("S")
// console.log("H")
// }

// sayMyname()

// function addTwoNumbers(num1,num2){
//      console.log(num1+num2);
// }

// function addTwoNumbers(num1,num2){
//      let result=num1+num2
//      return result
// }
// const result = addTwoNumbers(3,4)
// // console.log("Result :", result);


// //default values in funtions
// function loginUserMessage(username = "sam"){
//     if (!username){
//         console.log("Please Enter a User Name")
//         return
//     }
//     return `${username} just logged in`
// }

// console.log(loginUserMessage("David"))
// console.log(loginUserMessage())


// function calculateCartprice(val1,val2,...num1){
//     return num1
// }

// console.log(calculateCartprice(200,400,500,2000))


const user = { 
    username : "hitesh",
    price :199
}

function handleObject(anyobject){
    console.log(`User name is ${anyobject.username} and price is ${anyobject.price}`);
}

handleObject(user) // passing an object into fuciotn

//objects can be passed to funtions directly. 
handleObject({
    username : 'David',
    price : 200
})


const newArray = [10,20,30,40,50]
function returnSecondValue(getArray){
    return getArray[1]
}

console.log(returnSecondValue(newArray))