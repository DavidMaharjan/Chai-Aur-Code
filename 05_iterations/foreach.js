//foreachloops 

// const coding = ["js","ruby","java","python","c++"]
// coding.forEach(function (item) {
//     console.log(item)
// })

// const coding = ["js","ruby","java","python","c++"]
// coding.forEach((item) => {
//     console.log(item); 
// })


const coding = ["js","ruby","java","python","c++"]
coding.forEach(printMe)

function printMe(item){
    console.log(item)
}

coding.forEach((item, index, arr)=>{
    console.log(item,index,arr);
})

const myCoding = [
    {
        languageName : "javascript",
        languageFileName:"js"
    },
    {
        languageName : "python",
        languageFileName:"py"
    },
    {
        languageName : "C++",
        languageFileName:"cpp"
    }


]

myCoding.forEach((item) => {
    console.log(item.languageFileName)
})


//Foreach doesn't uses any
const values = coding.forEach((item)=>{
    console.log(item);
    return item
})

console.log(values)

// const myNums = [1,2,3,4,5,6,7,8,9,10]
// console.log(myNums.filter((num)=> num>5 ))

// const newNums = []
// newNums.forEach( (num)=> {
//     if (num > 4){
//         newNums.push(num)
//     }
// })
// console.log(newNums)


const books = [
    { title: 'Book One', genre: 'Fiction', publish: 1981, edition: 2004 },
    { title: 'Book Two', genre: 'Non-Fiction', publish: 1992, edition: 2008 },
    { title: 'Book Three', genre: 'History', publish: 1999, edition: 2007 },
    { title: 'Book Four', genre: 'Non-Fiction', publish: 1989, edition: 2010 },
    { title: 'Book Five', genre: 'Science', publish: 2009, edition: 2014 },
    { title: 'Book Six', genre: 'Fiction', publish: 1987, edition: 2010 },
    { title: 'Book Seven', genre: 'History', publish: 1986, edition: 1996 },
    { title: 'Book Eight', genre: 'Science', publish: 2011, edition: 2016 },
    { title: 'Book Nine', genre: 'Non-Fiction', publish: 1981, edition: 1989 },
  ];

  const userBooks = books.filter((bk)=>(bk.genre == "Fiction"))
//   console.log(userBooks)
  const oldBooks = books.filter((bk)=>(bk.publish < 2000 && bk.genre == "History"))
  console.log(oldBooks)

  