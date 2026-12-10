const marvel_heros = ["thor", "ironman", "spiderman"]
const dc_heros = ["superman","flash","batman"]

// marvel_heros.push(dc_heros) // merging like this is not recommended

// console.log(marvel_heros)
// console.log(marvel_heros[2][1])

// const allHeros = marvel_heros.concat(dc_heros)
// console.log(allHeros);


const all_new_heros =[...marvel_heros,...dc_heros] //spread operator is more prefered than concat
console.log(all_new_heros)

const newArr = [1,2,3,[4,5,6],7,[6,7,[8,9]],10]

const realArr = newArr.flat(Infinity)
console.log(realArr)

console.log(Array.isArray("DAvid"))
console.log(Array.from("David"))
console.log(Array.from({name : "David"}))

