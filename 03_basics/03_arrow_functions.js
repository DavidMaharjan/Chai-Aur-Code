// const user = {
//     username : "hitesh",
//     price : 999,

//     welcomeMessage : function (){
//         console.log(`${this.username} welcome to website`);
//         console.log(this)
//     }
    
// }

// // this refers to the current context

// user.welcomeMessage()
// user.username= "David"
// // user.welcomeMessage()

// console.log(this) // empty beacuse current context in global env is empty. 
// this can be used in objects to accessss but in functions it gives empty. 

// function chai(){
//     let userName="David"
//     console.log(this);
// }

// chai()

// const chai = () => {
//     let userName="David"
//     console.log(this.userName);
// }

// chai()


//basic Arrrow Function
// const addTwo = (num1,num2) => {
//     return num1+num2
// }

// console.log(addTwo(2,3))

//IMplicit return - > I agree that you don't need to write return keyword. 

// {} => need to write return keyword () => then no need to write return.

// const addTwo = (num1,num2) => (num1 +num2) 
// console.log(addTwo(3,4))

// const addObject =(num1,num2) => ({username : "hitesh"})
// console.log(addObject(2,3))

// const myArray = [2,5,23,3,3,3]
// // myArray.forEach()

//IFFE - Immediately Invoked Function Expression
//To prevent the Global Scope Pollution 
// include ; to indicate End of IIFE to prevent errors

//named IFFE
(function chai(){
    console.log(`DB connected`);
})(); 

//unnamed IFFE
(()=>{
    console.log('DB connected 2')
} )();

//parameter passing
((name)=>{
    console.log(name)

})("David");







