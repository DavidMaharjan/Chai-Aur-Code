const myNums = [1,2,3,4,5,6,7,8,9]

// let newNums= myNums.map((num)=>(num+10))
// console.log(newNums)

const newNums = myNums.map((num=>(num*10))).map((num=>(num+10))).filter((num)=>(num>40))
console.log(newNums)


//reduce 
const array = [1,2,3,4,5,6];
const myTotal = array.reduce((acc,currval)=>(acc + currval),0)
console.log(myTotal)

const shoppingCart = [
    {
        itemName : "py course",
        price : "999"
    },
    {
        itemName : "JavaScript",
        price : "299"
    },
    {
        itemName : "DataScience",
        price : "122"
    },
]

const totalPrice = shoppingCart.reduce((acc,item)=> acc + Number(item.price),0)
console.log(totalPrice)