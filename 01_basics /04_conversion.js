console.log("2" > 1 );
console.log("02" < 1);

//avoid these types of comparision. It can lead to bugs in the code.
console.log(null  == 0);
console.log(null >=0);
console.log(null <=0);

console.log(undefined == 0);
console.log(undefined >=0);
console.log(undefined <=0);

// comparision and equality operator work differently. Comparision converts into the number
//strict check === checks the value and type both

console.log(2 == "2");
console.log(2 === "2");