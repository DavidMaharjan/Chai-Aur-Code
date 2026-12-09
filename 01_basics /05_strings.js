// const name = "hitesh"
// const repoCount = 50 

// console.log(name +repoCount + " Value")

//modern way is using backticks and ${} to insert variables in string

// console.log(`Hello ${name} you have ${repoCount} repo`)

// const gameName = "Clash Of Clans"
// console.log(gameName[0])
// console.log(gameName.__proto__) //prototype of the string object

//string methods
// console.log(gameName.length);
// console.log(gameName.toUpperCase());
// console.log(gameName.charAt(4));
// console.log(gameName.indexOf("C"));

//string substring

// const newGameName = gameName.substring(0,3) //cannot give negative index in substring method
// console.log(newGameName)

// const anotherGameName = gameName.slice(-14,4) //can give negative index in slice method
// console.log(anotherGameName)

//trim method removes the white spaces from the start and end of the string
// const stringWithSpace = "   Hello World   "
// console.log(stringWithSpace)
// console.log(stringWithSpace.trim());

//replace method replaces the first occurrence of the string with the new string
// const url = "https://AshokITHub%20.com"
// console.log(url.replace("%20", ""))
 //replace method replaces the first occurrence of the string with the new string

 //split method splits the string into an array of strings based on the separator provided

//  let primeMinisterName = "Balendra Shah"
//  console.log (primeMinisterName.split())
//  let firstName, lastName =  primeMinisterName.split()
// console.log(`FirstName: ${firstName}\nLastName: ${lastName}`)

// Mini-task

// You get this messy test-result string from a log:

// javascript
// const raw = "   TC-007 | login with valid user | PASS   ";

// Using string methods, print:

// The test ID only: "TC-007"
// The title in uppercase: "LOGIN WITH VALID USER"
// true or false for whether the result is "PASS"
// The ID number padded to 5 digits: "00007"

// Hint: trim() then split(" | ") gets you most of the way.


// const raw = "   TC-007 | login with valid user | PASS   ";
// const start = raw.charAt("T")
// const end = raw.indexOf("7")
// console.log(raw.slice(start,end+1))

// const parts= raw.trim().split("|")
// console.log(parts[1].trim().toUpperCase())


/* 
//Practice Questions
Level 1: Warm-up

0. Finish the mini-task first. Using const [id, title, result] = raw.trim().split(" | ");, print the four required outputs (ID, uppercase title, true/false for PASS, "00007").

1. Initials. "david tester" → "DT"
Hint: split(" "), then take the first character of each part.

2. Capitalize the first letter. "policy" → "Policy"
Hint: first character uppercased + the rest of the string (slice(1)).

3. Count characters without spaces. "Risk Register" → 12
Hint: remove all the spaces first, then check .length.

4. Mask an email. "david@example.com" → "d****@example.com"
Hint: find where @ is with indexOf. Keep the first letter, repeat a * for the rest of the name, then add everything from @ onward.

*/

//1
// let name  = "david tester"
// const parts = name.split(" ")
// console.log(`${parts[0][0].toUpperCase()}${parts[1][0].toUpperCase()}`)

// //2
// let module = "policy"
// console.log(`${module[0].toUpperCase() + module.slice(1)}`) 

// //3
// let secondModule = "Risk Register"
// let withOutSpaces = secondModule.split(" ").join("") // can use .replaceAll(" ","")
// console.log(withOutSpaces)
// console.log(withOutSpaces.length)

// //4
// let email = "david@example.com"
// let pos = email.indexOf("@")
// console.log(email[0].padEnd(pos,"*")+ email.slice(pos))

