// Dates 

// let myDate = new Date() 
// console.log(myDate.toString()); 
// console.log(myDate.getDate())
// console.log(myDate.getDay())
// console.log(myDate.toLocaleString())
// console.log(typeof(myDate))


// let createdDate = new Date(2023, 0, 23 )
// let createdDate = new Date(2023,0,23,5,3)
// let myCreatedDate = new Date("01-14-2023")
// console.log(myCreatedDate.toDateString())

// let myTimeStamp = Date.now()
// console.log(myTimeStamp);
// console.log(myCreatedDate.getTime())

let newDate = new Date()
console.log(newDate)
newDate.toLocaleString('default', {
    weekday: "long",
})
