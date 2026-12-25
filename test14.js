// Functions and parameters in js
//function ka sidha matlab hota hai jo bhi humne 10,20,...lines code likha hai usko ek copy me pack kar deta hai aur usko hum kahi bhi use kar sakte hai
// function sayMyName (){ // this is called function defination
//     console.log("A");
// console.log("N");
// console.log("K");
// console.log("I");
// console.log("T");


// }
//sayMyName () // refrence & execution

// function addTwoNumbers(num1, num2){ // num1 & num2 in parameters
//     console.log(num1+num2);
// }
// addTwoNumbers (3,4) // 3,4 are arguments


// function addTwoNumbers  (num1,num2){
//     let result = num1+num2
//     return result

//     console.log("Ankit")// ye console kabhi execute nhi hoga kyuki resturn ke baad baad ka usi scope me kuch execute nhi hota

// }
// const result = addTwoNumbers (3,5)
// console.log("Result", result)


// function addTwoNumbers  (num1,num2){
//    return num1 + num2 // another way 
// }
// const result = addTwoNumbers (3,5)
// //console.log("Result", result)

// function loginUserMessage (username){
//     return `${username} just logged in `
// }

// console.log(loginUserMessage("Ankit"))



// function loginUserMessage(username){
//     if (!username){
//         console.log("please enter a username");
//         return 
//     }
//     return `${username} just logged in ` // in this case ye wala return kabhi execute nhi hoga 
//     // kyuki pahli condition pass hogyi
// }

// console.log(loginUserMessage())



function loginUserMessage(username = "Ankit"){
    if (!username){
        console.log("please enter a username");
        return 
    }
    return `${username} just logged in `

    // is case me ye second wala return pass hoga kyuki humne pahle hi user pass kr diya aur if condition false hogyi hai

}

//console.log (loginUserMessage())
console.log (loginUserMessage("Dev")) //username overwrite