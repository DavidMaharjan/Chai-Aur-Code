"use strict"; //treat all JS code as newer version

//alert(3+3) doesnt run in node.js but works in browser

// console.log(3+3) ; console.log("Hello, David!");

// let name= "David"
// let age = 18 
// let isLoggedIn = false

//number => 2 to power 53 
//BigInt 
//string => "" or '' or ``
//bolean => true or false
//null => standalone value
//undefined => value is not assigned

//symbol => unique identifiers for objects
//object => key value pairs
console.log(typeof undefined);
console.log(typeof null);

//small excercise
const results = [
  { test: "Login", status: "pass" },
  { test: "Upload policy", status: "fail" },
  { test: "Export report", status: "pass" }
];

console.log(results);
console.table(results);
console.error("1 test failed");

const platformName = "Chai Aur Code";
let bugFound = 0;
let modules =3 ;

bugFound += 2 ;
modules += 1 ; 

console.table([platformName, `bugfound=${bugFound}, modules=${modules}`]);

const bug = {
    id : "1",
    title : "Page crash Due to Null operator",
    severity : 2,
    isFixed : false,
    assignee : null,
    tags : ["UI", "Crash", "Null Operator"]
}

console.log(bug);
console.log(typeof bug.id, typeof bug.title, typeof bug.severity, typeof bug.isFixed, typeof bug.assignee, typeof bug.tags);
console.log("Assignee:", bug.assignee ?? "Unassigned");


