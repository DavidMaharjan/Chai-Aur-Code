// if statement 

// if (condition){
//     execute
// }

// const isUserloggedIn = true 
// if (isUserloggedIn){
//     console.log("User is logged in ")
// }

/* 
Expressions
<, >, <=, >=, ==, != 
=== : checks the type as well 
!== 

*/

// if (2== "2"){
//     console.log(`Value matched`)
// }


// const temperature = 41 
// if(temperature < 50 ){
//     console.log(`less than 50`)
// }

// else 

// let age = 20 ;
// if (age>18){
//     console.log("Can Drink")
// }
// else {
//     console.log("cannot Drink")
// }

// block scope

//shorthand notaion 

// let balance = 1000

// if (balance > 500) console.log("Sufficient balance");

// nesting : if else if else

// if (balance < 500){
//     console.log("less than");
// } else if (balance < 750){
//     console.log("less than 750");
// }
// else {
//     console.log("less than 1200")
// }


// const userLoggedIn = true  
// const debitCard = true 
// const loggedInFromEmail = false
// const loggedInFromGoogle = false



// if (userLoggedIn && debitCard){
//     console.log("User can withdraw");
// }

// if(loggedInFromEmail || loggedInFromGoogle) {
//     console.log('Account Exists')
// }


// Switch - > break is imp beacuse it executes all the code after case if match if no break statement if found
const month = 3 
switch (month) {
    case 1:
        console.log("january")
        break;
    
    case 2:
        console.log("Feb")
        break;

    default:
        break;
}





