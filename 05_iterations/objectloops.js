const myObject = {
    js : "javaScript",
    cpp :"C++",
    rb : "ruby",
    swift:"swift by apple"
}

for (const key in myObject) {
    
    const element = myObject[key];
    console.log(`Full form of ${key} is ${element}`)

    
    
}

const programming = ["js","rb","py","cpp"]

for (const key in programming) {    
    const element = programming[key];
    console.log(element)
}