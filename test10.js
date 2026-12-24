// Array in js with functions
// const marvelHeros = ["thor","ironman","spiderman"]
// const dc = ["superman", "flash","batman"]

// marvelHeros.push(dc)
// console.log(marvelHeros)// concat arrys but the problem is An array can contain another array inside it.(like nested)
// // isme problem kya hai jo third element aayega wo humara pura ka pura dc array print hoga 
// //aur maan lo jab hume dc se batman access karna hai to 
// console.log(marvelHeros[3][1])//return flash
// //this is not good 

//concat

// const allHeros = marvelHeros.concat(dc);//return new array

// console.log(allHeros);//this is good way concat two arrays
// //console.log(marvelHeros)

//spread operator(...)
// const allHeros = [...marvelHeros,...dc]
// console.log(allHeros)//this is always good way to concatination of arrays

// // 
// const anotherArray = [1,2,3,[4,5,6],7,[6,7,[8,9]]];
// const realArray = anotherArray.flat(Infinity)
// console.log(realArray)
// //this gives us all nested arrays in single array
// //humen isme depth paramter dena hota hai poora neated array ko single array me change karna hai to paramter me infinity de dete hai




// console.log(Array.isArray("Ankit"))//false
// console.log(Array.from("Ankit"))//change str to array
// console.log(Array.from({name:"Ankit"}))// ye humen empty array return karega is case me humein define karna padega keys se array banana hai ya values se



//converting multiple variables values into arrays
let a = 100;
let b = 200;
let c = 300;
console.log(Array.of(a,b,c))//returns a new set of elements



