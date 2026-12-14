const tinderUser = new Object()
console.log(tinderUser);

tinderUser.id = "123abc"
tinderUser.name ="Sammy"
tinderUser.idLoggedIn = false

// console.log(tinderUser);

const regularUser = { 
    email : "some@gmail.com",
    fullName : {
        userfullName : {
        firstname : "hitesh",
        lastname : "choudary"
    }
}
}

// console.log(regularUser.fullName?.userfullName.firstname);

// const obj1 = {1: "a", 2:"b"}
// const obj2 = {3:"c", 4:"d"}

// // const obj3 ={...obj1,...obj2}
// const obj3 = Object.assign({},obj1,obj2)
// console.log(obj3)

console.log(Object.keys(tinderUser))
console.log(Object.values(tinderUser))
console.log(tinderUser.hasOwnProperty("isLoggedIn"))

