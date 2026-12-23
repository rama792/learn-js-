// datatypes of js
//data ko kis tarah se memory me rakha jata hai aur kis tarah se access kiya jata hai usbasis pe two part me ye divided hai 


// js is always dynamic type because declared data ka type nhi define karna padta hai
// strings

// string interpolation kisi string ke andar variables ya expressions ko insert karna iske liye template literals ka use karte hai (`template literals `)
const name = "Ankit";
// const age = 23;

// console.log(`My name is ${name} and my age is ${age}`);
// console.log(name.length)
// console.log(name.toLowerCase())
// console.log(name.charAt(2));//methods
// console.log(name.indexOf("i"))

// const newString = name.substring(0,4) // last index never counted
// console.log(newString)



// const String1 =  name.slice(2,4); //we also give negative index
// console.log(String1)

// const newStr1 = "  Ankit  "
// console.log(newStr1.trim())


const url = "https://google.com";

console.log(url.replace("google.com", "Ankit.com"));
console.log(url.includes("goo"))//true
console.log(url.includes("An"))//false kyuki ki ye main string me search karega

console.log(url.split("//"))